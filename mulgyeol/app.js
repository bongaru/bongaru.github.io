(()=>{var va=i=>String(i).padStart(2,"0"),ln=i=>va(Math.floor(i/60)%24)+":"+va(Math.floor(i%60));function Gn(){let i=new Date(Date.now()+324e5);return[i.toISOString().slice(0,10),i.getUTCHours()*60+i.getUTCMinutes(),i.getUTCSeconds()]}function Ma(i,[e,t]){let n=Number(i.slice(0,4)),r=Date.UTC(n,0,1),s=Math.PI/180,a=2*Math.PI*(Date.parse(i)-r)/(Date.UTC(n+1,0,1)-r),{sin:o,cos:c,tan:l,acos:u}=Math,f=229.18*(75e-6+.001868*c(a)-.032077*o(a)-.014615*c(2*a)-.040849*o(2*a)),d=.006918-.399912*c(a)+.070257*o(a)-.006758*c(2*a)+907e-6*o(2*a)-.002697*c(3*a)+.00148*o(3*a),h=4*u(c(90.833*s)/(c(e*s)*c(d))-l(e*s)*l(d))/s,x=1260-4*t-f;return{rise:Math.round(x-h),set:Math.round(x+h)}}function cu(i,e,t){let n=i.points[e]+(i.points[e+1]-i.points[e])*t/60;return{h:n,p:Math.max(0,Math.min(1,(n-(i.glow??i.low))/(((i.ghigh??i.high)-(i.glow??i.low))||1)))}}var yi=(i,e)=>new Date(Date.parse(i)+864e5*e).toISOString().slice(0,10);function fu(i,e){let[t,n]=i[e],r=[-1,0,1].flatMap(f=>(i[yi(e,f)]?.[0]||[]).map(([d,h,x])=>[d+1440*f,h,x])),s=new Map;n&&n.forEach((f,d)=>s.set(d*10,f));for(let[f,d]of r)s.set(f,d);let a=[...s.entries()].sort((f,d)=>f[0]-d[0]),o=[],c=0;for(let f=0;f<=1440;f++){for(;c<a.length-2&&f>a[c+1][0];)c++;let[d,h]=a[c],[x,g]=a[c+1],m=Math.max(0,Math.min(1,(f-d)/(x-d)));o.push(h+(g-h)*(n?m:.5-.5*Math.cos(m*Math.PI)))}let l=Math.min(...o),u=Math.max(...o),gl=1/0,gh=-1/0;for(let k in i)for(let ev of i[k]?.[0]||[]){if(ev[1]<gl)gl=ev[1];if(ev[1]>gh)gh=ev[1]}return{points:o,events:t,list:r,low:l,high:u,glow:gl,ghigh:gh,ten:!!n,percent:f=>(o[f]-l)/(u-l||1)}}function uu(i,e,t){let n="";for(let r=0;r<7;r++){let s=yi(t,r),a=i[s]?.[0];if(!a||!i[yi(s,-1)]||!i[yi(s,1)])continue;let o=Ma(s,e),c=l=>a.filter(u=>u[2]===l).map(([u,f])=>'<button data-date="'+s+'" data-minute="'+u+'">'+ln(u)+" <small>"+f+"cm</small></button>").join("")||"\u2014";n+='<tr><th scope="row">'+s.slice(5).replace("-","/")+" <small>"+"\uC77C\uC6D4\uD654\uC218\uBAA9\uAE08\uD1A0"[new Date(s).getUTCDay()]+"</small></th><td>"+c(0)+"</td><td>"+c(1)+"</td><td>"+ln(o.rise)+"<br>"+ln(o.set)+"</td></tr>"}return n||'<tr><td colspan="4">\uD574\uB2F9 \uAE30\uAC04\uC758 \uC608\uBCF4\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4.</td></tr>'}var du={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};var hu=([i,e,t])=>{let n=document.createElementNS("http://www.w3.org/2000/svg",i);return Object.keys(e).forEach(r=>{n.setAttribute(r,String(e[r]))}),t?.length&&t.forEach(r=>{let s=hu(r);n.appendChild(s)}),n},Yl=(i,e={})=>{let n={...du,...e};return hu(["svg",n,i])};var Zl=[["path",{d:"M10 10h4"}],["path",{d:"M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3"}],["path",{d:"M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z"}],["path",{d:"M22 16H2"}],["path",{d:"M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z"}],["path",{d:"M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3"}]];var Jl=[["path",{d:"M20 6 9 17l-5-5"}]];var Kl=[["path",{d:"m6 9 6 6 6-6"}]];var $l=[["path",{d:"m15 18-6-6 6-6"}]];var jl=[["path",{d:"m9 18 6-6-6-6"}]];var Ql=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 17H7"}],["path",{d:"M17 21H9"}]];var ec=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];var tc=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];var nc=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"}]];var ic=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];var rc=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];var sc=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];var ac=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];var oc=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];var lc=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];var cc=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];var fc=[["path",{d:"M5 12h14"}]];var uc=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];var dc=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var hc=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var pc=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var mc=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];var xc=[["path",{d:"M16 17h6v-6"}],["path",{d:"m22 17-8.5-8.5-5 5L2 7"}]];var gc=[["path",{d:"M16 7h6v6"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17"}]];var Sa=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];var _c=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var ba={incheon:[37.473,126.596],masian:[37.428,126.417],sihwa:[37.31,126.61],daebudo:[37.24,126.58],jebudo:[37.17,126.62],anmyeondo:[36.50,126.32],ganghwa:[37.60,126.46],busan:[35.153,129.119],haeundae:[35.159,129.162],sokcho:[38.19,128.604],yeosu:[34.73,127.745],mokpo:[34.78,126.38],jeju:[33.522,126.538]},pu=new Map,yc=6e4;function Jh(i,e){let t=i?.weather_code,n=i?.snowfall>0||[71,73,75,77,85,86].includes(t),r=!n&&(i?.precipitation>0||t>=51&&t<=67||t>=80&&t<=82||t>=95),s=t===45||t===48||Number.isFinite(i?.visibility)&&i.visibility<1500,a=Math.min(1,Math.max(0,((e?.pm10??0)-45)/100,((e?.pm2_5??0)-24)/54)),o=(i?.cloud_cover??0)/100,c=n?"\uB208":t>=95?"\uB1CC\uC6B0":r?"\uBE44":s?"\uC548\uAC1C":t===3?"\uD750\uB9BC":t===2?"\uAD6C\uB984 \uB9CE\uC74C":t===1?"\uAD6C\uB984 \uC870\uAE08":t===0?"\uB9D1\uC74C":"\uAE30\uC0C1 \uBBF8\uC218\uC2E0",l=n?"CloudSnow":r?"CloudRain":s||a>.5?"CloudFog":o>.35?"Cloud":"Sun";return{name:c,glyph:l,rain:r,snow:n,fog:s,dust:a,cloud:o,precip:i?.precipitation??0,wind:i?.wind_speed_10m??0,dir:i?.wind_direction_10m??0}}function Kh(i){let e=i.data.instant.details,t=i.data.next_1_hours,n=t?.summary.symbol_code||"",r=e.cloud_area_fraction,s=new Date(Date.parse(i.time)+324e5).toISOString().slice(0,16),a=/snow|sleet/.test(n);return{time:s,temperature_2m:e.air_temperature,cloud_cover:r,wind_speed_10m:e.wind_speed*3.6,wind_direction_10m:e.wind_from_direction,precipitation:t?.details.precipitation_amount,weather_code:a?71:/thunder/.test(n)?95:/rain/.test(n)?61:/fog/.test(n)?45:r>85?3:r>45?2:r>10?1:0}}function $h(i,e,t,n){let r=n?new Date(Date.now()+324e5).toISOString().slice(0,13):e+"T"+String(Math.floor(t/60)).padStart(2,"0");return i?.find(s=>s.time.startsWith(r))||null}function mu(i){let e,t,n,r="",s=!1;function a(){if(!n)return;let[c,l,u]=n,f=[e,c,Math.floor(l/60),u].join("/");if(r===f)return;r=f;let d=$h(t?.w,c,l,u),h=null;i({w:d,a:h,live:u,loading:s,model:Jh(d,h),time:d?.time||h?.time})}async function o(force){if(!e||s||(!force&&document.hidden))return;let c=e,l=pu.get(e);if(!force&&l&&Date.now()<l.expires){t=l,r="",a();return}s=!0,r="",a();let[u,f]=ba[e],d=l;try{let h=null;try{let g=await fetch("/mulgyeol/weather.json"+(force?"?t="+Date.now():""),{cache:"no-store",signal:AbortSignal.timeout(1e4)});if(g.ok){let j=await g.json();if(j&&Date.now()-j.updated<120*yc&&j.regions&&j.regions[c]&&j.regions[c].length)h={w:j.regions[c],expires:Date.now()+30*yc}}}catch{}if(h)d=h;else{let k=await fetch("https://api.met.no/weatherapi/locationforecast/2.0/compact?lat="+u+"&lon="+f,{credentials:"omit",signal:AbortSignal.timeout(1e4)});if(!k.ok)throw Error("Forecast unavailable");d={w:(await k.json()).properties.timeseries.map(Kh),expires:Math.max(Date.now()+10*yc,Date.parse(k.headers.get("Expires"))||0)}}pu.set(c,d)}catch{(!l||Date.now()>l.expires+60*yc)&&(d=null)}c===e&&(t=d,r="",s=!1,a())}return setInterval(o,10*yc),document.addEventListener("visibilitychange",()=>{document.hidden||o()}),window.__wxRetry=()=>o(!0),(c,l,u,f)=>{n=[l,u,f],e!==c.id&&(e=c.id,t=null,s=!1,o()),a()}}var Ui={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Zu=0,lf=1,Ju=2;var cf=1,Co=2,Kn=3,li=0,Xt=1,An=2,ui=0,$i=1,ff=2,uf=3,df=4,Ku=5,Ri=100,$u=101,ju=102,Qu=103,ed=104,td=200,nd=201,id=202,rd=203,$a=204,ja=205,sd=206,ad=207,od=208,ld=209,cd=210,fd=211,ud=212,dd=213,hd=214,Ro=0,Po=1,Io=2,ji=3,Lo=4,Do=5,Uo=6,qo=7,Fo=0,pd=1,md=2,di=0,xd=1,gd=2,_d=3,yd=4,vd=5,Md=6,Sd=7;var hf=300,ar=301,or=302,No=303,Oo=304,ia=306,Qa=1e3,Ei=1001,eo=1002,fn=1003,bd=1004;var ra=1005;var Fn=1006,Bo=1007;var Fi=1008;var Bn=1009,pf=1010,mf=1011,Xr=1012,ko=1013,Ni=1014,kn=1015,Yr=1016,zo=1017,Ho=1018,Zr=1020,xf=35902,gf=35899,_f=1021,yf=1022,En=1023,Lr=1026,Jr=1027,Vo=1028,Go=1029,vf=1030,Wo=1031;var Xo=1033,sa=33776,aa=33777,oa=33778,la=33779,Yo=35840,Zo=35841,Jo=35842,Ko=35843,$o=36196,jo=37492,Qo=37496,el=37808,tl=37809,nl=37810,il=37811,rl=37812,sl=37813,al=37814,ol=37815,ll=37816,cl=37817,fl=37818,ul=37819,dl=37820,hl=37821,pl=36492,ml=36494,xl=36495,gl=36283,_l=36284,yl=36285,vl=36286;var Ms=2300,to=2301,Ka=2302,Xc=2400,Yc=2401,Zc=2402;var wd=3200,Td=3201;var Ml=0,Ad=1,hi="",tn="srgb",Qi="srgb-linear",Ss="linear",ut="srgb";var Ki=7680;var Jc=519,Ed=512,Cd=513,Rd=514,Mf=515,Pd=516,Id=517,Ld=518,Dd=519,Kc=35044,pi=35048;var Sf="300 es",qn=2e3,bs=2001;var Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=1234567,gs=Math.PI/180,Dr=180/Math.PI;function lr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function bf(i,e){return(i%e+e)%e}function jh(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Qh(i,e,t){return i!==e?(t-i)/(e-i):0}function _s(i,e,t){return(1-t)*i+t*e}function ep(i,e,t,n){return _s(i,e,1-Math.exp(-t*n))}function tp(i,e=1){return e-Math.abs(bf(i,e*2)-e)}function np(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ip(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function sp(i,e){return i+Math.random()*(e-i)}function ap(i){return i*(.5-Math.random())}function op(i){i!==void 0&&(xu=i);let e=xu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lp(i){return i*gs}function cp(i){return i*Dr}function fp(i){return(i&i-1)===0&&i!==0}function up(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function dp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hp(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+n)/2),u=a((e+n)/2),f=s((e-n)/2),d=a((e-n)/2),h=s((n-e)/2),x=a((n-e)/2);switch(r){case"XYX":i.set(o*u,c*f,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*f,o*l);break;case"ZXZ":i.set(c*f,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*x,c*h,o*l);break;case"YXY":i.set(c*h,o*u,c*x,o*l);break;case"ZYZ":i.set(c*x,c*h,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Pr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var un={DEG2RAD:gs,RAD2DEG:Dr,generateUUID:lr,clamp:Ke,euclideanModulo:bf,mapLinear:jh,inverseLerp:Qh,lerp:_s,damp:ep,pingpong:tp,smoothstep:np,smootherstep:ip,randInt:rp,randFloat:sp,randFloatSpread:ap,seededRandom:op,degToRad:lp,radToDeg:cp,isPowerOfTwo:fp,ceilPowerOfTwo:up,floorPowerOfTwo:dp,setQuaternionFromProperEuler:hp,normalize:en,denormalize:Pr},ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],d=s[a+0],h=s[a+1],x=s[a+2],g=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=h,e[t+2]=x,e[t+3]=g;return}if(f!==g||c!==d||l!==h||u!==x){let m=1-o,p=c*d+l*h+u*x+f*g,S=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let T=Math.sqrt(_),A=Math.atan2(T,p*S);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}let y=o*S;if(c=c*m+d*y,l=l*m+h*y,u=u*m+x*y,f=f*m+g*y,m===1-o){let T=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=T,l*=T,u*=T,f*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[a],d=s[a+1],h=s[a+2],x=s[a+3];return e[t]=o*x+u*f+c*h-l*d,e[t+1]=c*x+u*d+l*f-o*h,e[t+2]=l*x+u*h+o*d-c*f,e[t+3]=u*x-o*f-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),f=o(s/2),d=c(n/2),h=c(r/2),x=c(s/2);switch(a){case"XYZ":this._x=d*u*f+l*h*x,this._y=l*h*f-d*u*x,this._z=l*u*x+d*h*f,this._w=l*u*f-d*h*x;break;case"YXZ":this._x=d*u*f+l*h*x,this._y=l*h*f-d*u*x,this._z=l*u*x-d*h*f,this._w=l*u*f+d*h*x;break;case"ZXY":this._x=d*u*f-l*h*x,this._y=l*h*f+d*u*x,this._z=l*u*x+d*h*f,this._w=l*u*f-d*h*x;break;case"ZYX":this._x=d*u*f-l*h*x,this._y=l*h*f+d*u*x,this._z=l*u*x-d*h*f,this._w=l*u*f+d*h*x;break;case"YZX":this._x=d*u*f+l*h*x,this._y=l*h*f+d*u*x,this._z=l*u*x-d*h*f,this._w=l*u*f-d*h*x;break;case"XZY":this._x=d*u*f-l*h*x,this._y=l*h*f-d*u*x,this._z=l*u*x+d*h*f,this._w=l*u*f+d*h*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=n+o+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(s-l)*h,this._z=(a-r)*h}else if(n>o&&n>f){let h=2*Math.sqrt(1+n-o-f);this._w=(u-c)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+l)/h}else if(o>f){let h=2*Math.sqrt(1+o-n-f);this._w=(s-l)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-n-o);this._w=(a-r)/h,this._x=(s+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let h=1-t;return this._w=h*a+t*this._w,this._x=h*n+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*n),u=2*(o*t-s*r),f=2*(s*n-a*t);return this.x=t+c*l+a*f-o*u,this.y=n+c*u+o*l-s*f,this.z=r+c*f+s*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vc=new L,gu=new Ht,Ze=class i{constructor(e,t,n,r,s,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l)}set(e,t,n,r,s,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],d=n[2],h=n[5],x=n[8],g=r[0],m=r[3],p=r[6],S=r[1],_=r[4],y=r[7],T=r[2],A=r[5],E=r[8];return s[0]=a*g+o*S+c*T,s[3]=a*m+o*_+c*A,s[6]=a*p+o*y+c*E,s[1]=l*g+u*S+f*T,s[4]=l*m+u*_+f*A,s[7]=l*p+u*y+f*E,s[2]=d*g+h*S+x*T,s[5]=d*m+h*_+x*A,s[8]=d*p+h*y+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,d=o*c-u*s,h=l*s-a*c,x=t*f+n*d+r*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return e[0]=f*g,e[1]=(r*l-u*n)*g,e[2]=(o*n-r*a)*g,e[3]=d*g,e[4]=(u*t-r*c)*g,e[5]=(r*s-o*t)*g,e[6]=h*g,e[7]=(n*c-l*t)*g,e[8]=(a*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Mc.makeScale(e,t)),this}rotate(e){return this.premultiply(Mc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mc=new Ze;function wf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ud(){let i=ws("canvas");return i.style.display="block",i}var _u={};function Ur(i){i in _u||(_u[i]=!0,console.warn(i))}function qd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var yu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vu=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pp(){let i={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ut&&(r.r=oi(r.r),r.g=oi(r.g),r.b=oi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(r.r=Ir(r.r),r.g=Ir(r.g),r.b=Ir(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===hi?Ss:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ur("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ur("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qi]:{primaries:e,whitePoint:n,transfer:Ss,toXYZ:yu,fromXYZ:vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:yu,fromXYZ:vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}var nt=pp();function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,no=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=ws("canvas")),gr.width=e.width,gr.height=e.height;let r=gr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=oi(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mp=0,qr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=lr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Sc(r[a].image)):s.push(Sc(r[a]))}else s=Sc(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?no.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xp=0,bc=new L,nn=class i extends Xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ei,r=Ei,s=Fn,a=Fi,o=En,c=Bn,l=i.DEFAULT_ANISOTROPY,u=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=lr(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bc).x}get height(){return this.source.getSize(bc).y}get depth(){return this.source.getSize(bc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qa:e.x=e.x-Math.floor(e.x);break;case Ei:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qa:e.y=e.y-Math.floor(e.y);break;case Ei:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=hf;nn.DEFAULT_ANISOTROPY=1;var bt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],x=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(x+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(h+1)/2,T=(p+1)/2,A=(u+d)/4,E=(f+g)/4,R=(x+m)/4;return _>y&&_>T?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=A/n,s=E/n):y>T?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=A/r,s=R/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=E/s,r=R/s),this.set(n,r,s,t),this}let S=Math.sqrt((m-x)*(m-x)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(f-g)/S,this.z=(d-u)/S,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},io=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new nn(r);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends io{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ts=class extends nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ro=class extends nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(s,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wa.copy(n.boundingBox)),wa.applyMatrix4(e.matrixWorld),this.union(wa)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cs),Ta.subVectors(this.max,cs),_r.subVectors(e.a,cs),yr.subVectors(e.b,cs),vr.subVectors(e.c,cs),vi.subVectors(yr,_r),Mi.subVectors(vr,yr),Xi.subVectors(_r,vr);let t=[0,-vi.z,vi.y,0,-Mi.z,Mi.y,0,-Xi.z,Xi.y,vi.z,0,-vi.x,Mi.z,0,-Mi.x,Xi.z,0,-Xi.x,-vi.y,vi.x,0,-Mi.y,Mi.x,0,-Xi.y,Xi.x,0];return!wc(t,_r,yr,vr,Ta)||(t=[1,0,0,0,1,0,0,0,1],!wc(t,_r,yr,vr,Ta))?!1:(Aa.crossVectors(vi,Mi),t=[Aa.x,Aa.y,Aa.z],wc(t,_r,yr,vr,Ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ti=[new L,new L,new L,new L,new L,new L,new L,new L],Ln=new L,wa=new Yn,_r=new L,yr=new L,vr=new L,vi=new L,Mi=new L,Xi=new L,cs=new L,Ta=new L,Aa=new L,Yi=new L;function wc(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Yi.fromArray(i,s);let o=r.x*Math.abs(Yi.x)+r.y*Math.abs(Yi.y)+r.z*Math.abs(Yi.z),c=e.dot(Yi),l=t.dot(Yi),u=n.dot(Yi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var gp=new Yn,fs=new L,Tc=new L,Tn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fs.subVectors(e,this.center);let t=fs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(fs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fs.copy(e.center).add(Tc)),this.expandByPoint(fs.copy(e.center).sub(Tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ni=new L,Ac=new L,Ea=new L,Si=new L,Ec=new L,Ca=new L,Cc=new L,Pi=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ni.copy(this.origin).addScaledVector(this.direction,t),ni.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ac.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),Si.copy(this.origin).sub(Ac);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Ea),o=Si.dot(this.direction),c=-Si.dot(Ea),l=Si.lengthSq(),u=Math.abs(1-a*a),f,d,h,x;if(u>0)if(f=a*c-o,d=a*o-c,x=s*u,f>=0)if(d>=-x)if(d<=x){let g=1/u;f*=g,d*=g,h=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*c)+l;else d<=-x?(f=Math.max(0,-(-a*s+o)),d=f>0?-s:Math.min(Math.max(-s,-c),s),h=-f*f+d*(d+2*c)+l):d<=x?(f=0,d=Math.min(Math.max(-s,-c),s),h=d*(d+2*c)+l):(f=Math.max(0,-(a*s+o)),d=f>0?s:Math.min(Math.max(-s,-c),s),h=-f*f+d*(d+2*c)+l);else d=a>0?-s:s,f=Math.max(0,-(a*d+o)),h=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ac).addScaledVector(Ea,d),h}intersectSphere(e,t){ni.subVectors(e.center,this.origin);let n=ni.dot(this.direction),r=ni.dot(ni)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ni)!==null}intersectTriangle(e,t,n,r,s){Ec.subVectors(t,e),Ca.subVectors(n,e),Cc.crossVectors(Ec,Ca);let a=this.direction.dot(Cc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Si.subVectors(this.origin,e);let c=o*this.direction.dot(Ca.crossVectors(Si,Ca));if(c<0)return null;let l=o*this.direction.dot(Ec.cross(Si));if(l<0||c+l>a)return null;let u=-o*Si.dot(Cc);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class i{constructor(e,t,n,r,s,a,o,c,l,u,f,d,h,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,c,l,u,f,d,h,x,g,m)}set(e,t,n,r,s,a,o,c,l,u,f,d,h,x,g,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Mr.setFromMatrixColumn(e,0).length(),s=1/Mr.setFromMatrixColumn(e,1).length(),a=1/Mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=a*u,h=a*f,x=o*u,g=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+x*l,t[5]=d-g*l,t[9]=-o*c,t[2]=g-d*l,t[6]=x+h*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,h=c*f,x=l*u,g=l*f;t[0]=d+g*o,t[4]=x*o-h,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=h*o-x,t[6]=g+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,h=c*f,x=l*u,g=l*f;t[0]=d-g*o,t[4]=-a*f,t[8]=x+h*o,t[1]=h+x*o,t[5]=a*u,t[9]=g-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,h=a*f,x=o*u,g=o*f;t[0]=c*u,t[4]=x*l-h,t[8]=d*l+g,t[1]=c*f,t[5]=g*l+d,t[9]=h*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,h=a*l,x=o*c,g=o*l;t[0]=c*u,t[4]=g-d*f,t[8]=x*f+h,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=h*f+x,t[10]=d-g*f}else if(e.order==="XZY"){let d=a*c,h=a*l,x=o*c,g=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+g,t[5]=a*u,t[9]=h*f-x,t[2]=x*f-h,t[6]=o*u,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_p,e,yp)}lookAt(e,t,n){let r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),bi.crossVectors(n,mn),bi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),bi.crossVectors(n,mn)),bi.normalize(),Ra.crossVectors(mn,bi),r[0]=bi.x,r[4]=Ra.x,r[8]=mn.x,r[1]=bi.y,r[5]=Ra.y,r[9]=mn.y,r[2]=bi.z,r[6]=Ra.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],d=n[9],h=n[13],x=n[2],g=n[6],m=n[10],p=n[14],S=n[3],_=n[7],y=n[11],T=n[15],A=r[0],E=r[4],R=r[8],b=r[12],v=r[1],P=r[5],U=r[9],O=r[13],B=r[2],X=r[6],k=r[10],ne=r[14],G=r[3],he=r[7],Me=r[11],Ae=r[15];return s[0]=a*A+o*v+c*B+l*G,s[4]=a*E+o*P+c*X+l*he,s[8]=a*R+o*U+c*k+l*Me,s[12]=a*b+o*O+c*ne+l*Ae,s[1]=u*A+f*v+d*B+h*G,s[5]=u*E+f*P+d*X+h*he,s[9]=u*R+f*U+d*k+h*Me,s[13]=u*b+f*O+d*ne+h*Ae,s[2]=x*A+g*v+m*B+p*G,s[6]=x*E+g*P+m*X+p*he,s[10]=x*R+g*U+m*k+p*Me,s[14]=x*b+g*O+m*ne+p*Ae,s[3]=S*A+_*v+y*B+T*G,s[7]=S*E+_*P+y*X+T*he,s[11]=S*R+_*U+y*k+T*Me,s[15]=S*b+_*O+y*ne+T*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],h=e[14],x=e[3],g=e[7],m=e[11],p=e[15];return x*(+s*c*f-r*l*f-s*o*d+n*l*d+r*o*h-n*c*h)+g*(+t*c*h-t*l*d+s*a*d-r*a*h+r*l*u-s*c*u)+m*(+t*l*f-t*o*h-s*a*f+n*a*h+s*o*u-n*l*u)+p*(-r*o*u-t*c*f+t*o*d+r*a*f-n*a*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],h=e[11],x=e[12],g=e[13],m=e[14],p=e[15],S=f*m*l-g*d*l+g*c*h-o*m*h-f*c*p+o*d*p,_=x*d*l-u*m*l-x*c*h+a*m*h+u*c*p-a*d*p,y=u*g*l-x*f*l+x*o*h-a*g*h-u*o*p+a*f*p,T=x*f*c-u*g*c-x*o*d+a*g*d+u*o*m-a*f*m,A=t*S+n*_+r*y+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return e[0]=S*E,e[1]=(g*d*s-f*m*s-g*r*h+n*m*h+f*r*p-n*d*p)*E,e[2]=(o*m*s-g*c*s+g*r*l-n*m*l-o*r*p+n*c*p)*E,e[3]=(f*c*s-o*d*s-f*r*l+n*d*l+o*r*h-n*c*h)*E,e[4]=_*E,e[5]=(u*m*s-x*d*s+x*r*h-t*m*h-u*r*p+t*d*p)*E,e[6]=(x*c*s-a*m*s-x*r*l+t*m*l+a*r*p-t*c*p)*E,e[7]=(a*d*s-u*c*s+u*r*l-t*d*l-a*r*h+t*c*h)*E,e[8]=y*E,e[9]=(x*f*s-u*g*s-x*n*h+t*g*h+u*n*p-t*f*p)*E,e[10]=(a*g*s-x*o*s+x*n*l-t*g*l-a*n*p+t*o*p)*E,e[11]=(u*o*s-a*f*s-u*n*l+t*f*l+a*n*h-t*o*h)*E,e[12]=T*E,e[13]=(u*g*r-x*f*r+x*n*d-t*g*d-u*n*m+t*f*m)*E,e[14]=(x*o*r-a*g*r-x*n*c+t*g*c+a*n*m-t*o*m)*E,e[15]=(a*f*r-u*o*r+u*n*c-t*f*c-a*n*d+t*o*d)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,c=e.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,u=a+a,f=o+o,d=s*l,h=s*u,x=s*f,g=a*u,m=a*f,p=o*f,S=c*l,_=c*u,y=c*f,T=n.x,A=n.y,E=n.z;return r[0]=(1-(g+p))*T,r[1]=(h+y)*T,r[2]=(x-_)*T,r[3]=0,r[4]=(h-y)*A,r[5]=(1-(d+p))*A,r[6]=(m+S)*A,r[7]=0,r[8]=(x+_)*E,r[9]=(m-S)*E,r[10]=(1-(d+g))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Mr.set(r[0],r[1],r[2]).length(),a=Mr.set(r[4],r[5],r[6]).length(),o=Mr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Dn.copy(this);let l=1/s,u=1/a,f=1/o;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=u,Dn.elements[5]*=u,Dn.elements[6]*=u,Dn.elements[8]*=f,Dn.elements[9]*=f,Dn.elements[10]*=f,t.setFromRotationMatrix(Dn),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=qn,c=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),h=(n+r)/(n-r),x,g;if(c)x=s/(a-s),g=a*s/(a-s);else if(o===qn)x=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===bs)x=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=qn,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),h=-(n+r)/(n-r),x,g;if(c)x=1/(a-s),g=a/(a-s);else if(o===qn)x=-2/(a-s),g=-(a+s)/(a-s);else if(o===bs)x=-1/(a-s),g=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=x,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Mr=new L,Dn=new et,_p=new L(0,0,0),yp=new L(1,1,1),bi=new L,Ra=new L,mn=new L,Mu=new et,Su=new Ht,rn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Su.setFromEuler(this),this.setFromQuaternion(Su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var As=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vp=0,bu=new L,Sr=new Ht,ii=new et,Pa=new L,us=new L,Mp=new L,Sp=new Ht,wu=new L(1,0,0),Tu=new L(0,1,0),Au=new L(0,0,1),Eu={type:"added"},bp={type:"removed"},br={type:"childadded",child:null},Rc={type:"childremoved",child:null},Vt=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new rn,n=new Ht,r=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new et},normalMatrix:{value:new Ze}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new As,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(wu,e)}rotateY(e){return this.rotateOnAxis(Tu,e)}rotateZ(e){return this.rotateOnAxis(Au,e)}translateOnAxis(e,t){return bu.copy(e).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wu,e)}translateY(e){return this.translateOnAxis(Tu,e)}translateZ(e){return this.translateOnAxis(Au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pa.copy(e):Pa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(us,Pa,this.up):ii.lookAt(Pa,us,this.up),this.quaternion.setFromRotationMatrix(ii),r&&(ii.extractRotation(r.matrixWorld),Sr.setFromRotationMatrix(ii),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eu),br.child=e,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bp),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eu),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,e,Mp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,Sp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),h=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),h.length>0&&(n.animations=h),x.length>0&&(n.nodes=x)}return n.object=r,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Vt.DEFAULT_UP=new L(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new L,ri=new L,Pc=new L,si=new L,wr=new L,Tr=new L,Cu=new L,Ic=new L,Lc=new L,Dc=new L,Uc=new bt,qc=new bt,Fc=new bt,Ai=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Un.subVectors(e,t),r.cross(Un);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Un.subVectors(r,t),ri.subVectors(n,t),Pc.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(ri),c=Un.dot(Pc),l=ri.dot(ri),u=ri.dot(Pc),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;let d=1/f,h=(l*c-o*u)*d,x=(a*u-o*c)*d;return s.set(1-h-x,x,h)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(e,t,n,r,s,a,o,c){return this.getBarycoord(e,t,n,r,si)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,si.x),c.addScaledVector(a,si.y),c.addScaledVector(o,si.z),c)}static getInterpolatedAttribute(e,t,n,r,s,a){return Uc.setScalar(0),qc.setScalar(0),Fc.setScalar(0),Uc.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,n),Fc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Uc,s.x),a.addScaledVector(qc,s.y),a.addScaledVector(Fc,s.z),a}static isFrontFacing(e,t,n,r){return Un.subVectors(n,t),ri.subVectors(e,t),Un.cross(ri).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Un.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;wr.subVectors(r,n),Tr.subVectors(s,n),Ic.subVectors(e,n);let c=wr.dot(Ic),l=Tr.dot(Ic);if(c<=0&&l<=0)return t.copy(n);Lc.subVectors(e,r);let u=wr.dot(Lc),f=Tr.dot(Lc);if(u>=0&&f<=u)return t.copy(r);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(wr,a);Dc.subVectors(e,s);let h=wr.dot(Dc),x=Tr.dot(Dc);if(x>=0&&h<=x)return t.copy(s);let g=h*l-c*x;if(g<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(Tr,o);let m=u*x-h*f;if(m<=0&&f-u>=0&&h-x>=0)return Cu.subVectors(s,r),o=(f-u)/(f-u+(h-x)),t.copy(r).addScaledVector(Cu,o);let p=1/(m+g+d);return a=g*p,o=d*p,t.copy(n).addScaledVector(wr,a).addScaledVector(Tr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Nc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=nt.workingColorSpace){if(e=bf(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Nc(a,s,e+1/3),this.g=Nc(a,s,e),this.b=Nc(a,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=Fd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return nt.workingToColorSpace(Kt.copy(this),e),Math.round(Ke(Kt.r*255,0,255))*65536+Math.round(Ke(Kt.g*255,0,255))*256+Math.round(Ke(Kt.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(Kt.copy(this),t);let n=Kt.r,r=Kt.g,s=Kt.b,a=Math.max(n,r,s),o=Math.min(n,r,s),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=tn){nt.workingToColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,r=Kt.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Ia);let n=_s(wi.h,Ia.h,t),r=_s(wi.s,Ia.s,t),s=_s(wi.l,Ia.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new ze;ze.NAMES=Fd;var wp=0,Nn=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=lr(),this.name="",this.type="Material",this.blending=$i,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=ja,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==li&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$a&&(n.blendSrc=this.blendSrc),this.blendDst!==ja&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zn=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new L,La=new ue,Tp=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=en(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pr(t,this.array)),t}setX(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pr(t,this.array)),t}setY(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pr(t,this.array)),t}setW(e,t){return this.normalized&&(t=en(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=en(t,this.array),n=en(n,this.array),r=en(r,this.array),s=en(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kc&&(e.usage=this.usage),e}};var Es=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Cs=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dt=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ap=0,bn=new et,Oc=new Vt,Ar=new L,xn=new Yn,ds=new Yn,kt=new L,Pt=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wf(e)?Cs:Es)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,n){return bn.makeTranslation(e,t,n),this.applyMatrix4(bn),this}scale(e,t,n){return bn.makeScale(e,t,n),this.applyMatrix4(bn),this}lookAt(e){return Oc.lookAt(e),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];ds.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(xn.min,ds.min),xn.expandByPoint(kt),kt.addVectors(xn.max,ds.max),xn.expandByPoint(kt)):(xn.expandByPoint(ds.min),xn.expandByPoint(ds.max))}xn.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)kt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(kt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)kt.fromBufferAttribute(o,l),c&&(Ar.fromBufferAttribute(e,l),kt.add(Ar)),r=Math.max(r,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<n.count;R++)o[R]=new L,c[R]=new L;let l=new L,u=new L,f=new L,d=new ue,h=new ue,x=new ue,g=new L,m=new L;function p(R,b,v){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,v),d.fromBufferAttribute(s,R),h.fromBufferAttribute(s,b),x.fromBufferAttribute(s,v),u.sub(l),f.sub(l),h.sub(d),x.sub(d);let P=1/(h.x*x.y-x.x*h.y);isFinite(P)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-h.y).multiplyScalar(P),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-x.x).multiplyScalar(P),o[R].add(g),o[b].add(g),o[v].add(g),c[R].add(m),c[b].add(m),c[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,b=S.length;R<b;++R){let v=S[R],P=v.start,U=v.count;for(let O=P,B=P+U;O<B;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let _=new L,y=new L,T=new L,A=new L;function E(R){T.fromBufferAttribute(r,R),A.copy(T);let b=o[R];_.copy(b),_.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(A,b);let P=y.dot(c[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,P)}for(let R=0,b=S.length;R<b;++R){let v=S[R],P=v.start,U=v.count;for(let O=P,B=P+U;O<B;O+=3)E(e.getX(O+0)),E(e.getX(O+1)),E(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,h=n.count;d<h;d++)n.setXYZ(d,0,0,0);let r=new L,s=new L,a=new L,o=new L,c=new L,l=new L,u=new L,f=new L;if(e)for(let d=0,h=e.count;d<h;d+=3){let x=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,d=new l.constructor(c.length*u),h=0,x=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?h=c[g]*o.data.stride+o.offset:h=c[g]*u;for(let p=0;p<u;p++)d[x++]=l[h++]}return new Dt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let c=r[o],l=e(c,n);t.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=e(d,n);c.push(h)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ru=new et,Zi=new Pi,Da=new Tn,Pu=new L,Ua=new L,qa=new L,Fa=new L,Bc=new L,Na=new L,Iu=new L,Oa=new L,Et=class extends Vt{constructor(e=new Pt,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){Na.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=o[c],f=s[c];u!==0&&(Bc.fromBufferAttribute(f,e),a?Na.addScaledVector(Bc,u):Na.addScaledVector(Bc.sub(t),u))}t.add(Na)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Da.copy(n.boundingSphere),Da.applyMatrix4(s),Zi.copy(e.ray).recast(e.near),!(Da.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Da,Pu)===null||Zi.origin.distanceToSquared(Pu)>(e.far-e.near)**2))&&(Ru.copy(s).invert(),Zi.copy(e.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],S=Math.max(m.start,h.start),_=Math.min(o.count,Math.min(m.start+m.count,h.start+h.count));for(let y=S,T=_;y<T;y+=3){let A=o.getX(y),E=o.getX(y+1),R=o.getX(y+2);r=Ba(this,p,e,n,l,u,f,A,E,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,h.start),g=Math.min(o.count,h.start+h.count);for(let m=x,p=g;m<p;m+=3){let S=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);r=Ba(this,a,e,n,l,u,f,S,_,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,g=d.length;x<g;x++){let m=d[x],p=a[m.materialIndex],S=Math.max(m.start,h.start),_=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let y=S,T=_;y<T;y+=3){let A=y,E=y+1,R=y+2;r=Ba(this,p,e,n,l,u,f,A,E,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,h.start),g=Math.min(c.count,h.start+h.count);for(let m=x,p=g;m<p;m+=3){let S=m,_=m+1,y=m+2;r=Ba(this,a,e,n,l,u,f,S,_,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Ep(i,e,t,n,r,s,a,o){let c;if(e.side===Xt?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,e.side===li,o),c===null)return null;Oa.copy(o),Oa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Oa);return l<t.near||l>t.far?null:{distance:l,point:Oa.clone(),object:i}}function Ba(i,e,t,n,r,s,a,o,c,l){i.getVertexPosition(o,Ua),i.getVertexPosition(c,qa),i.getVertexPosition(l,Fa);let u=Ep(i,e,t,n,Ua,qa,Fa,Iu);if(u){let f=new L;Ai.getBarycoord(Iu,Ua,qa,Fa,f),r&&(u.uv=Ai.getInterpolatedAttribute(r,o,c,l,f,new ue)),s&&(u.uv1=Ai.getInterpolatedAttribute(s,o,c,l,f,new ue)),a&&(u.normal=Ai.getInterpolatedAttribute(a,o,c,l,f,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new L,materialIndex:0};Ai.getNormal(Ua,qa,Fa,d.normal),u.face=d,u.barycoord=f}return u}var Jn=class i extends Pt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],u=[],f=[],d=0,h=0;x("z","y","x",-1,-1,n,t,e,a,s,0),x("z","y","x",1,-1,n,t,-e,a,s,1),x("x","z","y",1,1,e,n,t,r,a,2),x("x","z","y",1,-1,e,n,-t,r,a,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(u,3)),this.setAttribute("uv",new dt(f,2));function x(g,m,p,S,_,y,T,A,E,R,b){let v=y/E,P=T/R,U=y/2,O=T/2,B=A/2,X=E+1,k=R+1,ne=0,G=0,he=new L;for(let Me=0;Me<k;Me++){let Ae=Me*P-O;for(let Be=0;Be<X;Be++){let je=Be*v-U;he[g]=je*S,he[m]=Ae*_,he[p]=B,l.push(he.x,he.y,he.z),he[g]=0,he[m]=0,he[p]=A>0?1:-1,u.push(he.x,he.y,he.z),f.push(Be/E),f.push(1-Me/R),ne+=1}}for(let Me=0;Me<R;Me++)for(let Ae=0;Ae<E;Ae++){let Be=d+Ae+X*Me,je=d+Ae+X*(Me+1),at=d+(Ae+1)+X*(Me+1),tt=d+(Ae+1)+X*Me;c.push(Be,je,tt),c.push(je,at,tt),G+=6}o.addGroup(h,G,b),h+=G,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function $t(i){let e={};for(let t=0;t<i.length;t++){let n=cr(i[t]);for(let r in n)e[r]=n[r]}return e}function Cp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Nd={clone:cr,merge:$t},Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Pp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=Cp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Rs=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ti=new L,Lu=new ue,Du=new ue,zt=class extends Rs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Lu,Du),t.subVectors(Du,Lu)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Er=-90,Cr=1,so=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new zt(Er,Cr,e,t);r.layers=this.layers,this.add(r);let s=new zt(Er,Cr,e,t);s.layers=this.layers,this.add(s);let a=new zt(Er,Cr,e,t);a.layers=this.layers,this.add(a);let o=new zt(Er,Cr,e,t);o.layers=this.layers,this.add(o);let c=new zt(Er,Cr,e,t);c.layers=this.layers,this.add(c);let l=new zt(Er,Cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,c]=t;for(let l of t)this.remove(l);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ps=class extends nn{constructor(e=[],t=ar,n,r,s,a,o,c,l,u){super(e,t,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ao=class extends wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ps(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Jn(5,5,5),s=new gn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xt,blending:ui});s.uniforms.tEquirect.value=t;let a=new Et(r,s),o=t.minFilter;return t.minFilter===Fi&&(t.minFilter=Fn),new so(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},ft=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,x=.005;l.inputState.pinching&&d>h+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Is=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ls=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var oo=class extends nn{constructor(e=null,t=1,n=1,r,s,a,o,c,l=fn,u=fn,f,d){super(null,a,o,c,l,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends Dt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new et,Uu=new et,ka=[],qu=new Yn,Lp=new et,hs=new Et,ps=new Tn,er=class extends Et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Lp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),qu.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(qu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),ps.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=e*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),e.ray.intersectsSphere(ps)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Rr),Uu.multiplyMatrices(n,Rr),hs.matrixWorld=Uu,hs.raycast(e,ka);for(let a=0,o=ka.length;a<o;a++){let c=ka[a];c.instanceId=s,c.object=this,t.push(c)}ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new oo(new Float32Array(r*this.count),r,this.count,Vo,kn));let s=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},kc=new L,Dp=new L,Up=new Ze,cn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=kc.subVectors(n,t).cross(Dp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(kc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Up.getNormalMatrix(e),r=this.coplanarPoint(kc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new Tn,qp=new ue(.5,.5),za=new L,Nr=class{constructor(e=new cn,t=new cn,n=new cn,r=new cn,s=new cn,a=new cn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],u=s[4],f=s[5],d=s[6],h=s[7],x=s[8],g=s[9],m=s[10],p=s[11],S=s[12],_=s[13],y=s[14],T=s[15];if(r[0].setComponents(l-a,h-u,p-x,T-S).normalize(),r[1].setComponents(l+a,h+u,p+x,T+S).normalize(),r[2].setComponents(l+o,h+f,p+g,T+_).normalize(),r[3].setComponents(l-o,h-f,p-g,T-_).normalize(),n)r[4].setComponents(c,d,m,y).normalize(),r[5].setComponents(l-c,h-d,p-m,T-y).normalize();else if(r[4].setComponents(l-c,h-d,p-m,T-y).normalize(),t===qn)r[5].setComponents(l+c,h+d,p+m,T+y).normalize();else if(t===bs)r[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=qp.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(za.x=r.normal.x>0?e.max.x:e.min.x,za.y=r.normal.y>0?e.max.y:e.min.y,za.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Or=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lo=new L,co=new L,Fu=new et,ms=new Pi,Ha=new Tn,zc=new L,Nu=new L,fo=class extends Vt{constructor(e=new Pt,t=new Or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)lo.fromBufferAttribute(t,r-1),co.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=lo.distanceTo(co);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ha.copy(n.boundingSphere),Ha.applyMatrix4(r),Ha.radius+=s,e.ray.intersectsSphere(Ha)===!1)return;Fu.copy(r).invert(),ms.copy(e.ray).applyMatrix4(Fu);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let h=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let g=h,m=x-1;g<m;g+=l){let p=u.getX(g),S=u.getX(g+1),_=Va(this,e,ms,c,p,S,g);_&&t.push(_)}if(this.isLineLoop){let g=u.getX(x-1),m=u.getX(h),p=Va(this,e,ms,c,g,m,x-1);p&&t.push(p)}}else{let h=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let g=h,m=x-1;g<m;g+=l){let p=Va(this,e,ms,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){let g=Va(this,e,ms,c,x-1,h,x-1);g&&t.push(g)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function Va(i,e,t,n,r,s,a){let o=i.geometry.attributes.position;if(lo.fromBufferAttribute(o,r),co.fromBufferAttribute(o,s),t.distanceSqToSegment(lo,co,zc,Nu)>n)return;zc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(zc);if(!(l<e.near||l>e.far))return{distance:l,point:Nu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ou=new L,Bu=new L,Us=class extends fo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Ou.fromBufferAttribute(t,r),Bu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ou.distanceTo(Bu);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Br=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ku=new et,$c=new Pi,Ga=new Tn,Wa=new L,qs=class extends Vt{constructor(e=new Pt,t=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),Ga.radius+=s,e.ray.intersectsSphere(Ga)===!1)return;ku.copy(r).invert(),$c.copy(e.ray).applyMatrix4(ku);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),h=Math.min(l.count,a.start+a.count);for(let x=d,g=h;x<g;x++){let m=l.getX(x);Wa.fromBufferAttribute(f,m),zu(Wa,m,c,r,e,t,this)}}else{let d=Math.max(0,a.start),h=Math.min(f.count,a.start+a.count);for(let x=d,g=h;x<g;x++)Wa.fromBufferAttribute(f,x),zu(Wa,x,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function zu(i,e,t,n,r,s,a){let o=$c.distanceSqToPoint(i);if(o<t){let c=new L;$c.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var kr=class extends nn{constructor(e,t,n,r,s,a,o,c,l){super(e,t,n,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fs=class extends nn{constructor(e,t,n=Ni,r,s,a,o=fn,c=fn,l,u=Lr,f=1){if(u!==Lr&&u!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ns=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ci=class i extends Pt{constructor(e=1,t=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],h=[],x=0,g=[],m=n/2,p=0;S(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new dt(f,3)),this.setAttribute("normal",new dt(d,3)),this.setAttribute("uv",new dt(h,2));function S(){let y=new L,T=new L,A=0,E=(t-e)/n;for(let R=0;R<=s;R++){let b=[],v=R/s,P=v*(t-e)+e;for(let U=0;U<=r;U++){let O=U/r,B=O*c+o,X=Math.sin(B),k=Math.cos(B);T.x=P*X,T.y=-v*n+m,T.z=P*k,f.push(T.x,T.y,T.z),y.set(X,E,k).normalize(),d.push(y.x,y.y,y.z),h.push(O,1-v),b.push(x++)}g.push(b)}for(let R=0;R<r;R++)for(let b=0;b<s;b++){let v=g[b][R],P=g[b+1][R],U=g[b+1][R+1],O=g[b][R+1];(e>0||b!==0)&&(u.push(v,P,O),A+=3),(t>0||b!==s-1)&&(u.push(P,U,O),A+=3)}l.addGroup(p,A,0),p+=A}function _(y){let T=x,A=new ue,E=new L,R=0,b=y===!0?e:t,v=y===!0?1:-1;for(let U=1;U<=r;U++)f.push(0,m*v,0),d.push(0,v,0),h.push(.5,.5),x++;let P=x;for(let U=0;U<=r;U++){let B=U/r*c+o,X=Math.cos(B),k=Math.sin(B);E.x=b*k,E.y=m*v,E.z=b*X,f.push(E.x,E.y,E.z),d.push(0,v,0),A.x=X*.5+.5,A.y=k*.5*v+.5,h.push(A.x,A.y),x++}for(let U=0;U<r;U++){let O=T+U,B=P+U;y===!0?u.push(B,B+1,O):u.push(B+1,B,O),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Os=class i extends Pt{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],a=[];o(r),l(n),u(),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(s.slice(),3)),this.setAttribute("uv",new dt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let _=new L,y=new L,T=new L;for(let A=0;A<t.length;A+=3)h(t[A+0],_),h(t[A+1],y),h(t[A+2],T),c(_,y,T,S)}function c(S,_,y,T){let A=T+1,E=[];for(let R=0;R<=A;R++){E[R]=[];let b=S.clone().lerp(y,R/A),v=_.clone().lerp(y,R/A),P=A-R;for(let U=0;U<=P;U++)U===0&&R===A?E[R][U]=b:E[R][U]=b.clone().lerp(v,U/P)}for(let R=0;R<A;R++)for(let b=0;b<2*(A-R)-1;b++){let v=Math.floor(b/2);b%2===0?(d(E[R][v+1]),d(E[R+1][v]),d(E[R][v])):(d(E[R][v+1]),d(E[R+1][v+1]),d(E[R+1][v]))}}function l(S){let _=new L;for(let y=0;y<s.length;y+=3)_.x=s[y+0],_.y=s[y+1],_.z=s[y+2],_.normalize().multiplyScalar(S),s[y+0]=_.x,s[y+1]=_.y,s[y+2]=_.z}function u(){let S=new L;for(let _=0;_<s.length;_+=3){S.x=s[_+0],S.y=s[_+1],S.z=s[_+2];let y=m(S)/2/Math.PI+.5,T=p(S)/Math.PI+.5;a.push(y,1-T)}x(),f()}function f(){for(let S=0;S<a.length;S+=6){let _=a[S+0],y=a[S+2],T=a[S+4],A=Math.max(_,y,T),E=Math.min(_,y,T);A>.9&&E<.1&&(_<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),T<.2&&(a[S+4]+=1))}}function d(S){s.push(S.x,S.y,S.z)}function h(S,_){let y=S*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function x(){let S=new L,_=new L,y=new L,T=new L,A=new ue,E=new ue,R=new ue;for(let b=0,v=0;b<s.length;b+=9,v+=6){S.set(s[b+0],s[b+1],s[b+2]),_.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),A.set(a[v+0],a[v+1]),E.set(a[v+2],a[v+3]),R.set(a[v+4],a[v+5]),T.copy(S).add(_).add(y).divideScalar(3);let P=m(T);g(A,v+0,S,P),g(E,v+2,_,P),g(R,v+4,y,P)}}function g(S,_,y,T){T<0&&S.x===1&&(a[_]=S.x-1),y.x===0&&y.z===0&&(a[_]=T/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Bs=class i extends Os{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=n[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===a)return r/(s-1);let u=n[r],d=n[r+1]-u,h=(a-u)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new ue:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],s=[],a=[],o=new L,c=new et;for(let h=0;h<=e;h++){let x=h/e;r[h]=this.getTangentAt(x,new L)}s[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Ke(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(o,x))}a[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(Ke(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(h=-h);for(let x=1;x<=e;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],h*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zr=class extends _n{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},uo=class extends zr{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Af(){let i=0,e=0,t=0,n=0;function r(s,a,o,c){i=s,e=o,t=-3*s+3*a-2*o-c,n=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,u,f){let d=(a-s)/l-(o-s)/(l+u)+(o-a)/u,h=(o-a)/u-(c-a)/(u+f)+(c-o)/f;d*=u,h*=u,r(a,o,d,h)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var Xa=new L,Hc=new Af,Vc=new Af,Gc=new Af,Hr=class extends _n{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,u;this.closed||o>0?l=r[(o-1)%s]:(Xa.subVectors(r[0],r[1]).add(r[0]),l=Xa);let f=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Xa.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Xa),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);g<1e-4&&(g=1),x<1e-4&&(x=g),m<1e-4&&(m=g),Hc.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,x,g,m),Vc.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,x,g,m),Gc.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,x,g,m)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),Vc.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),Gc.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return n.set(Hc.calc(c),Vc.calc(c),Gc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hu(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,c=i*o;return(2*t-2*n+s+a)*c+(-3*t+3*n-2*s-a)*o+s*i+t}function Fp(i,e){let t=1-i;return t*t*e}function Np(i,e){return 2*(1-i)*i*e}function Op(i,e){return i*i*e}function ys(i,e,t,n){return Fp(i,e)+Np(i,t)+Op(i,n)}function Bp(i,e){let t=1-i;return t*t*t*e}function kp(i,e){let t=1-i;return 3*t*t*i*e}function zp(i,e){return 3*(1-i)*i*i*e}function Hp(i,e){return i*i*i*e}function vs(i,e,t,n,r){return Bp(i,e)+kp(i,t)+zp(i,n)+Hp(i,r)}var ks=class extends _n{constructor(e=new ue,t=new ue,n=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ue){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(vs(e,r.x,s.x,a.x,o.x),vs(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends _n{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(vs(e,r.x,s.x,a.x,o.x),vs(e,r.y,s.y,a.y,o.y),vs(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zs=class extends _n{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends _n{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hs=class extends _n{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ys(e,r.x,s.x,a.x),ys(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends _n{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(ys(e,r.x,s.x,a.x),ys(e,r.y,s.y,a.y),ys(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],l=r[a],u=r[a>r.length-2?r.length-1:a+1],f=r[a>r.length-3?r.length-1:a+2];return n.set(Hu(o,c.x,l.x,u.x,f.x),Hu(o,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ue().fromArray(r))}return this}},jc=Object.freeze({__proto__:null,ArcCurve:uo,CatmullRomCurve3:Hr,CubicBezierCurve:ks,CubicBezierCurve3:ho,EllipseCurve:zr,LineCurve:zs,LineCurve3:po,QuadraticBezierCurve:Hs,QuadraticBezierCurve3:mo,SplineCurve:Vs}),xo=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new jc[r.type]().fromJSON(r))}return this}},Vr=class extends xo{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new zs(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Hs(this.currentPoint.clone(),new ue(e,t),new ue(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new ks(this.currentPoint.clone(),new ue(e,t),new ue(n,r),new ue(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Vs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,a,o,c),this}absellipse(e,t,n,r,s,a,o,c){let l=new zr(e,t,n,r,s,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wn=class extends Vr{constructor(e){super(e),this.uuid=lr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Vr().fromJSON(r))}return this}};function Vp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Od(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,c,l;if(n&&(s=Zp(i,e,s,t)),i.length>80*t){o=1/0,c=1/0;let u=-1/0,f=-1/0;for(let d=t;d<r;d+=t){let h=i[d],x=i[d+1];h<o&&(o=h),x<c&&(c=x),h>u&&(u=h),x>f&&(f=x)}l=Math.max(u-o,f-c),l=l!==0?32767/l:0}return Gs(s,a,t,o,c,l,0),a}function Od(i,e,t,n,r){let s;if(r===sm(i,e,t,n)>0)for(let a=e;a<t;a+=n)s=Vu(a/n|0,i[a],i[a+1],s);else for(let a=t-n;a>=e;a-=n)s=Vu(a/n|0,i[a],i[a+1],s);return s&&Gr(s,s.next)&&(Xs(s),s=s.next),s}function tr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gr(t,t.next)||At(t.prev,t,t.next)===0)){if(Xs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Gs(i,e,t,n,r,s,a){if(!i)return;!a&&s&&Qp(i,n,r,s);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Wp(i,n,r,s):Gp(i)){e.push(c.i,i.i,l.i),Xs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Xp(tr(i),e),Gs(i,e,t,n,r,s,2)):a===2&&Yp(i,e,t,n,r,s):Gs(tr(i),e,t,n,r,s,1);break}}}function Gp(i){let e=i.prev,t=i,n=i.next;if(At(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(r,s,a),f=Math.min(o,c,l),d=Math.max(r,s,a),h=Math.max(o,c,l),x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=d&&x.y>=f&&x.y<=h&&xs(r,o,s,c,a,l,x.x,x.y)&&At(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Wp(i,e,t,n){let r=i.prev,s=i,a=i.next;if(At(r,s,a)>=0)return!1;let o=r.x,c=s.x,l=a.x,u=r.y,f=s.y,d=a.y,h=Math.min(o,c,l),x=Math.min(u,f,d),g=Math.max(o,c,l),m=Math.max(u,f,d),p=Qc(h,x,e,t,n),S=Qc(g,m,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=p&&y&&y.z<=S;){if(_.x>=h&&_.x<=g&&_.y>=x&&_.y<=m&&_!==r&&_!==a&&xs(o,u,c,f,l,d,_.x,_.y)&&At(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=h&&y.x<=g&&y.y>=x&&y.y<=m&&y!==r&&y!==a&&xs(o,u,c,f,l,d,y.x,y.y)&&At(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=h&&_.x<=g&&_.y>=x&&_.y<=m&&_!==r&&_!==a&&xs(o,u,c,f,l,d,_.x,_.y)&&At(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=S;){if(y.x>=h&&y.x<=g&&y.y>=x&&y.y<=m&&y!==r&&y!==a&&xs(o,u,c,f,l,d,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Xp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Gr(n,r)&&kd(n,t,t.next,r)&&Ws(n,r)&&Ws(r,n)&&(e.push(n.i,t.i,r.i),Xs(t),Xs(t.next),t=i=r),t=t.next}while(t!==i);return tr(t)}function Yp(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&nm(a,o)){let c=zd(a,o);a=tr(a,a.next),c=tr(c,c.next),Gs(a,e,t,n,r,s,0),Gs(c,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function Zp(i,e,t,n){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*n,c=s<a-1?e[s+1]*n:i.length,l=Od(i,o,c,n,!1);l===l.next&&(l.steiner=!0),r.push(tm(l))}r.sort(Jp);for(let s=0;s<r.length;s++)t=Kp(r[s],t);return t}function Jp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Kp(i,e){let t=$p(i,e);if(!t)return e;let n=zd(t,i);return tr(n,n.next),tr(t,t.next)}function $p(i,e){let t=e,n=i.x,r=i.y,s=-1/0,a;if(Gr(i,t))return t;do{if(Gr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Bd(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);Ws(t,i)&&(f<u||f===u&&(t.x>a.x||t.x===a.x&&jp(a,t)))&&(a=t,u=f)}t=t.next}while(t!==o);return a}function jp(i,e){return At(i.prev,i,e.prev)<0&&At(e.next,i,i.next)<0}function Qp(i,e,t,n){let r=i;do r.z===0&&(r.z=Qc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,em(r)}function em(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(r=n,n=n.nextZ,o--):(r=a,a=a.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=a}s.nextZ=null,t*=2}while(e>1);return i}function Qc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Bd(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function xs(i,e,t,n,r,s,a,o){return!(i===a&&e===o)&&Bd(i,e,t,n,r,s,a,o)}function nm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!im(i,e)&&(Ws(i,e)&&Ws(e,i)&&rm(i,e)&&(At(i.prev,i,e.prev)||At(i,e.prev,e))||Gr(i,e)&&At(i.prev,i,i.next)>0&&At(e.prev,e,e.next)>0)}function At(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gr(i,e){return i.x===e.x&&i.y===e.y}function kd(i,e,t,n){let r=Za(At(i,e,t)),s=Za(At(i,e,n)),a=Za(At(t,n,i)),o=Za(At(t,n,e));return!!(r!==s&&a!==o||r===0&&Ya(i,t,e)||s===0&&Ya(i,n,e)||a===0&&Ya(t,i,n)||o===0&&Ya(t,e,n))}function Ya(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Za(i){return i>0?1:i<0?-1:0}function im(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&kd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ws(i,e){return At(i.prev,i,i.next)<0?At(i,e,i.next)>=0&&At(i,i.prev,e)>=0:At(i,e,i.prev)<0||At(i,i.next,e)<0}function rm(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function zd(i,e){let t=ef(i.i,i.x,i.y),n=ef(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Vu(i,e,t,n){let r=ef(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ef(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sm(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var tf=class{static triangulate(e,t,n=2){return Vp(e,t,n)}},Ci=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Gu(e),Wu(n,e);let a=e.length;t.forEach(Gu);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,Wu(n,t[c]);let o=tf.triangulate(n,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}};function Gu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Wu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ii=class i extends Pt{constructor(e=new Wn([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new dt(r,3)),this.setAttribute("uv",new dt(s,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:h-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:am,_,y=!1,T,A,E,R;p&&(_=p.getSpacedPoints(u),y=!0,d=!1,T=p.computeFrenetFrames(u,!1),A=new L,E=new L,R=new L),d||(m=0,h=0,x=0,g=0);let b=o.extractPoints(l),v=b.shape,P=b.holes;if(!Ci.isClockWise(v)){v=v.reverse();for(let te=0,Q=P.length;te<Q;te++){let $=P[te];Ci.isClockWise($)&&(P[te]=$.reverse())}}function O(te){let $=10000000000000001e-36,j=te[0];for(let xe=1;xe<=te.length;xe++){let oe=xe%te.length,ge=te[oe],Xe=ge.x-j.x,Ge=ge.y-j.y,C=Xe*Xe+Ge*Ge,M=Math.max(Math.abs(ge.x),Math.abs(ge.y),Math.abs(j.x),Math.abs(j.y)),N=$*M*M;if(C<=N){te.splice(oe,1),xe--;continue}j=ge}}O(v),P.forEach(O);let B=P.length,X=v;for(let te=0;te<B;te++){let Q=P[te];v=v.concat(Q)}function k(te,Q,$){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(Q,$)}let ne=v.length;function G(te,Q,$){let j,xe,oe,ge=te.x-Q.x,Xe=te.y-Q.y,Ge=$.x-te.x,C=$.y-te.y,M=ge*ge+Xe*Xe,N=ge*C-Xe*Ge;if(Math.abs(N)>Number.EPSILON){let Y=Math.sqrt(M),re=Math.sqrt(Ge*Ge+C*C),Z=Q.x-Xe/Y,Ue=Q.y+ge/Y,pe=$.x-C/re,Pe=$.y+Ge/re,Ie=((pe-Z)*C-(Pe-Ue)*Ge)/(ge*C-Xe*Ge);j=Z+ge*Ie-te.x,xe=Ue+Xe*Ie-te.y;let le=j*j+xe*xe;if(le<=2)return new ue(j,xe);oe=Math.sqrt(le/2)}else{let Y=!1;ge>Number.EPSILON?Ge>Number.EPSILON&&(Y=!0):ge<-Number.EPSILON?Ge<-Number.EPSILON&&(Y=!0):Math.sign(Xe)===Math.sign(C)&&(Y=!0),Y?(j=-Xe,xe=ge,oe=Math.sqrt(M)):(j=ge,xe=Xe,oe=Math.sqrt(M/2))}return new ue(j/oe,xe/oe)}let he=[];for(let te=0,Q=X.length,$=Q-1,j=te+1;te<Q;te++,$++,j++)$===Q&&($=0),j===Q&&(j=0),he[te]=G(X[te],X[$],X[j]);let Me=[],Ae,Be=he.concat();for(let te=0,Q=B;te<Q;te++){let $=P[te];Ae=[];for(let j=0,xe=$.length,oe=xe-1,ge=j+1;j<xe;j++,oe++,ge++)oe===xe&&(oe=0),ge===xe&&(ge=0),Ae[j]=G($[j],$[oe],$[ge]);Me.push(Ae),Be=Be.concat(Ae)}let je;if(m===0)je=Ci.triangulateShape(X,P);else{let te=[],Q=[];for(let $=0;$<m;$++){let j=$/m,xe=h*Math.cos(j*Math.PI/2),oe=x*Math.sin(j*Math.PI/2)+g;for(let ge=0,Xe=X.length;ge<Xe;ge++){let Ge=k(X[ge],he[ge],oe);ye(Ge.x,Ge.y,-xe),j===0&&te.push(Ge)}for(let ge=0,Xe=B;ge<Xe;ge++){let Ge=P[ge];Ae=Me[ge];let C=[];for(let M=0,N=Ge.length;M<N;M++){let Y=k(Ge[M],Ae[M],oe);ye(Y.x,Y.y,-xe),j===0&&C.push(Y)}j===0&&Q.push(C)}}je=Ci.triangulateShape(te,Q)}let at=je.length,tt=x+g;for(let te=0;te<ne;te++){let Q=d?k(v[te],Be[te],tt):v[te];y?(E.copy(T.normals[0]).multiplyScalar(Q.x),A.copy(T.binormals[0]).multiplyScalar(Q.y),R.copy(_[0]).add(E).add(A),ye(R.x,R.y,R.z)):ye(Q.x,Q.y,0)}for(let te=1;te<=u;te++)for(let Q=0;Q<ne;Q++){let $=d?k(v[Q],Be[Q],tt):v[Q];y?(E.copy(T.normals[te]).multiplyScalar($.x),A.copy(T.binormals[te]).multiplyScalar($.y),R.copy(_[te]).add(E).add(A),ye(R.x,R.y,R.z)):ye($.x,$.y,f/u*te)}for(let te=m-1;te>=0;te--){let Q=te/m,$=h*Math.cos(Q*Math.PI/2),j=x*Math.sin(Q*Math.PI/2)+g;for(let xe=0,oe=X.length;xe<oe;xe++){let ge=k(X[xe],he[xe],j);ye(ge.x,ge.y,f+$)}for(let xe=0,oe=P.length;xe<oe;xe++){let ge=P[xe];Ae=Me[xe];for(let Xe=0,Ge=ge.length;Xe<Ge;Xe++){let C=k(ge[Xe],Ae[Xe],j);y?ye(C.x,C.y+_[u-1].y,_[u-1].x+$):ye(C.x,C.y,f+$)}}}K(),z();function K(){let te=r.length/3;if(d){let Q=0,$=ne*Q;for(let j=0;j<at;j++){let xe=je[j];ve(xe[2]+$,xe[1]+$,xe[0]+$)}Q=u+m*2,$=ne*Q;for(let j=0;j<at;j++){let xe=je[j];ve(xe[0]+$,xe[1]+$,xe[2]+$)}}else{for(let Q=0;Q<at;Q++){let $=je[Q];ve($[2],$[1],$[0])}for(let Q=0;Q<at;Q++){let $=je[Q];ve($[0]+ne*u,$[1]+ne*u,$[2]+ne*u)}}n.addGroup(te,r.length/3-te,0)}function z(){let te=r.length/3,Q=0;se(X,Q),Q+=X.length;for(let $=0,j=P.length;$<j;$++){let xe=P[$];se(xe,Q),Q+=xe.length}n.addGroup(te,r.length/3-te,1)}function se(te,Q){let $=te.length;for(;--$>=0;){let j=$,xe=$-1;xe<0&&(xe=te.length-1);for(let oe=0,ge=u+m*2;oe<ge;oe++){let Xe=ne*oe,Ge=ne*(oe+1),C=Q+j+Xe,M=Q+xe+Xe,N=Q+xe+Ge,Y=Q+j+Ge;qe(C,M,N,Y)}}}function ye(te,Q,$){c.push(te),c.push(Q),c.push($)}function ve(te,Q,$){ot(te),ot(Q),ot($);let j=r.length/3,xe=S.generateTopUV(n,r,j-3,j-2,j-1);I(xe[0]),I(xe[1]),I(xe[2])}function qe(te,Q,$,j){ot(te),ot(Q),ot(j),ot(Q),ot($),ot(j);let xe=r.length/3,oe=S.generateSideWallUV(n,r,xe-6,xe-3,xe-2,xe-1);I(oe[0]),I(oe[1]),I(oe[3]),I(oe[1]),I(oe[2]),I(oe[3])}function ot(te){r.push(c[te*3+0]),r.push(c[te*3+1]),r.push(c[te*3+2])}function I(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return om(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new jc[r.type]().fromJSON(r)),new i(n,e.options)}},am={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new ue(s,a),new ue(o,c),new ue(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],d=e[r*3],h=e[r*3+1],x=e[r*3+2],g=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new ue(a,1-c),new ue(l,1-f),new ue(d,1-x),new ue(g,1-p)]:[new ue(o,1-c),new ue(u,1-f),new ue(h,1-x),new ue(m,1-p)]}};function om(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ys=class i extends Os{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var On=class i extends Pt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,f=e/o,d=t/c,h=[],x=[],g=[],m=[];for(let p=0;p<u;p++){let S=p*d-a;for(let _=0;_<l;_++){let y=_*f-s;x.push(y,-S,0),g.push(0,0,1),m.push(_/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let _=S+l*p,y=S+l*(p+1),T=S+1+l*(p+1),A=S+1+l*p;h.push(_,y,A),h.push(y,T,A)}this.setIndex(h),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var nr=class i extends Pt{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new L,d=new L,h=[],x=[],g=[],m=[];for(let p=0;p<=n;p++){let S=[],_=p/n,y=0;p===0&&a===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){let A=T/t;f.x=-e*Math.cos(r+A*s)*Math.sin(a+_*o),f.y=e*Math.cos(a+_*o),f.z=e*Math.sin(r+A*s)*Math.sin(a+_*o),x.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(A+y,1-_),S.push(l++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let _=u[p][S+1],y=u[p][S],T=u[p+1][S],A=u[p+1][S+1];(p!==0||a>0)&&h.push(_,y,A),(p!==n-1||c<Math.PI)&&h.push(y,T,A)}this.setIndex(h),this.setAttribute("position",new dt(x,3)),this.setAttribute("normal",new dt(g,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Zs=class i extends Pt{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],c=[],l=[],u=new L,f=new L,d=new L;for(let h=0;h<=n;h++)for(let x=0;x<=r;x++){let g=x/r*s,m=h/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(g),f.y=(e+t*Math.cos(m))*Math.sin(g),f.z=t*Math.sin(m),o.push(f.x,f.y,f.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(x/r),l.push(h/n)}for(let h=1;h<=n;h++)for(let x=1;x<=r;x++){let g=(r+1)*h+x-1,m=(r+1)*(h-1)+x-1,p=(r+1)*(h-1)+x,S=(r+1)*h+x;a.push(g,m,S),a.push(m,p,S)}this.setIndex(a),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Js=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ir=class extends Nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=Fo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},go=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_o=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ja(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function lm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yo=class extends rr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yc:s=e,o=2*t-n;break;case Zc:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yc:a=e,c=2*n-t;break;case Zc:a=1,c=n+r[1]-r[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,x=(n-t)/(r-t),g=x*x,m=g*x,p=-d*m+2*d*g-d*x,S=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*x+1,_=(-1-h)*m+(1.5+h)*g+.5*x,y=h*m-h*g;for(let T=0;T!==o;++T)s[T]=p*a[u+T]+S*a[l+T]+_*a[c+T]+y*a[f+T];return s}},vo=class extends rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(r-t),f=1-u;for(let d=0;d!==o;++d)s[d]=a[l+d]*f+a[c+d]*u;return s}},Mo=class extends rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yo(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ms:t=this.InterpolantFactoryMethodDiscrete;break;case to:t=this.InterpolantFactoryMethodLinear;break;case Ka:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ms;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return Ka}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&lm(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ka,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(r)c=!0;else{let f=o*n,d=f-n,h=f+n;for(let x=0;x!==n;++x){let g=t[f+x];if(g!==t[d+x]||g!==t[h+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let h=0;h!==n;++h)t[d+h]=t[f+h]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=to;var Li=class extends yn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Ms;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};So.prototype.ValueTypeName="color";var bo=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};bo.prototype.ValueTypeName="number";var wo=class extends rr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(r-t),l=e*o;for(let u=l+o;l!==u;l+=4)Ht.slerpFlat(s,0,a,l-o,a,l,c);return s}},Ks=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wo(this.times,this.values,this.getValueSize(),e)}};Ks.prototype.ValueTypeName="quaternion";Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends yn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Ms;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};To.prototype.ValueTypeName="vector";var nf={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ao=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],x=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hd=new Ao,sr=class{constructor(e){this.manager=e!==void 0?e:Hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};sr.DEFAULT_MATERIAL_NAME="__DEFAULT";var ai={},rf=class extends Error{constructor(e,t){super(e),this.response=t}},$s=class extends sr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=nf.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(ai[e]!==void 0){ai[e].push({onLoad:t,onProgress:n,onError:r});return}ai[e]=[],ai[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ai[e],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),h=d?parseInt(d):0,x=h!==0,g=0,m=new ReadableStream({start(p){S();function S(){f.read().then(({done:_,value:y})=>{if(_)p.close();else{g+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:x,loaded:g,total:h});for(let A=0,E=u.length;A<E;A++){let R=u[A];R.onProgress&&R.onProgress(T)}p.enqueue(y),S()}},_=>{p.error(_)})}}});return new Response(m)}else throw new rf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let f=/charset="?([^;"\s]*)"?/i.exec(o),d=f&&f[1]?f[1].toLowerCase():void 0,h=new TextDecoder(d);return l.arrayBuffer().then(x=>h.decode(x))}}}).then(l=>{nf.add(`file:${e}`,l);let u=ai[e];delete ai[e];for(let f=0,d=u.length;f<d;f++){let h=u[f];h.onLoad&&h.onLoad(l)}}).catch(l=>{let u=ai[e];if(u===void 0)throw this.manager.itemError(e),l;delete ai[e];for(let f=0,d=u.length;f<d;f++){let h=u[f];h.onError&&h.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var js=class extends Vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Qs=class extends js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Wc=new et,Xu=new L,Yu=new L,sf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Xu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xu),Yu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Yu),t.updateMatrixWorld(),Wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var fi=class extends Rs{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},af=class extends sf{constructor(){super(new fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new af}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Eo=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ef="\\[\\]\\.:\\/",cm=new RegExp("["+Ef+"]","g"),Cf="[^"+Ef+"]",fm="[^"+Ef.replace("\\.","")+"]",um=/((?:WC+[\/:])*)/.source.replace("WC",Cf),dm=/(WCOD+)?/.source.replace("WCOD",fm),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cf),pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cf),mm=new RegExp("^"+um+dm+hm+pm+"$"),xm=["material","materials","bones","map"],of=class{constructor(e,t,n){let r=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},St=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cm,"")}static parseTrackName(e){let t=mm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);xm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[r];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=of;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var W_=new Float32Array(1);var Wr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ta=class{constructor(){this.type="ShapePath",this.color=new ze,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Vr,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,s,a){return this.currentPath.bezierCurveTo(e,t,n,r,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let S=[];for(let _=0,y=p.length;_<y;_++){let T=p[_],A=new Wn;A.curves=T.curves,S.push(A)}return S}function n(p,S){let _=S.length,y=!1;for(let T=_-1,A=0;A<_;T=A++){let E=S[T],R=S[A],b=R.x-E.x,v=R.y-E.y;if(Math.abs(v)>Number.EPSILON){if(v<0&&(E=S[A],b=-b,R=S[T],v=-v),p.y<E.y||p.y>R.y)continue;if(p.y===E.y){if(p.x===E.x)return!0}else{let P=v*(p.x-E.x)-b*(p.y-E.y);if(P===0)return!0;if(P<0)continue;y=!y}}else{if(p.y!==E.y)continue;if(R.x<=p.x&&p.x<=E.x||E.x<=p.x&&p.x<=R.x)return!0}}return y}let r=Ci.isClockWise,s=this.subPaths;if(s.length===0)return[];let a,o,c,l=[];if(s.length===1)return o=s[0],c=new Wn,c.curves=o.curves,l.push(c),l;let u=!r(s[0].getPoints());u=e?!u:u;let f=[],d=[],h=[],x=0,g;d[x]=void 0,h[x]=[];for(let p=0,S=s.length;p<S;p++)o=s[p],g=o.getPoints(),a=r(g),a=e?!a:a,a?(!u&&d[x]&&x++,d[x]={s:new Wn,p:g},d[x].s.curves=o.curves,u&&x++,h[x]=[]):h[x].push({h:o,p:g[0]});if(!d[0])return t(s);if(d.length>1){let p=!1,S=0;for(let _=0,y=d.length;_<y;_++)f[_]=[];for(let _=0,y=d.length;_<y;_++){let T=h[_];for(let A=0;A<T.length;A++){let E=T[A],R=!0;for(let b=0;b<d.length;b++)n(E.p,d[b].p)&&(_!==b&&S++,R?(R=!1,f[b].push(E)):p=!0);R&&f[_].push(E)}}S>0&&p===!1&&(h=f)}let m;for(let p=0,S=d.length;p<S;p++){c=d[p].s,l.push(c),m=h[p];for(let _=0,y=m.length;_<y;_++)c.holes.push(m[_].h)}return l}},na=class extends Xn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Rf(i,e,t,n){let r=gm(n);switch(t){case _f:return i*e;case Vo:return i*e/r.components*r.byteLength;case Go:return i*e/r.components*r.byteLength;case vf:return i*e*2/r.components*r.byteLength;case Wo:return i*e*2/r.components*r.byteLength;case yf:return i*e*3/r.components*r.byteLength;case En:return i*e*4/r.components*r.byteLength;case Xo:return i*e*4/r.components*r.byteLength;case sa:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:case Ko:return Math.max(i,16)*Math.max(e,8)/4;case Yo:case Jo:return Math.max(i,8)*Math.max(e,8)/2;case $o:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ul:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pl:case ml:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case gl:case _l:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yl:case vl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gm(i){switch(i){case Bn:case pf:return{byteLength:1,components:1};case Xr:case mf:case Yr:return{byteLength:2,components:1};case zo:case Ho:return{byteLength:2,components:4};case Ni:case ko:case kn:return{byteLength:4,components:1};case xf:case gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function dh(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function ym(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,f=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),o.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,u);else{f.sort((h,x)=>h.start-x.start);let d=0;for(let h=1;h<f.length;h++){let x=f[d],g=f[h];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++d,f[d]=g)}f.length=d+1;for(let h=0,x=f.length;h<x;h++){let g=f[h];i.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var vm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Rm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Dm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Um=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,km=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Vm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Gm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Wm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",$m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,e0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,i0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,r0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,o0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,l0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,d0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,y0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,v0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,M0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,E0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,R0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,P0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,I0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,D0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,F0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,V0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,J0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,j0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,i1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,r1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,s1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,o1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,c1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,h1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,p1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,A1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,E1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,C1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,L1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,D1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,U1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,O1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,k1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,z1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,G1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Z1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,J1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,j1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:vm,alphahash_pars_fragment:Mm,alphamap_fragment:Sm,alphamap_pars_fragment:bm,alphatest_fragment:wm,alphatest_pars_fragment:Tm,aomap_fragment:Am,aomap_pars_fragment:Em,batching_pars_vertex:Cm,batching_vertex:Rm,begin_vertex:Pm,beginnormal_vertex:Im,bsdfs:Lm,iridescence_fragment:Dm,bumpmap_pars_fragment:Um,clipping_planes_fragment:qm,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:Nm,clipping_planes_vertex:Om,color_fragment:Bm,color_pars_fragment:km,color_pars_vertex:zm,color_vertex:Hm,common:Vm,cube_uv_reflection_fragment:Gm,defaultnormal_vertex:Wm,displacementmap_pars_vertex:Xm,displacementmap_vertex:Ym,emissivemap_fragment:Zm,emissivemap_pars_fragment:Jm,colorspace_fragment:Km,colorspace_pars_fragment:$m,envmap_fragment:jm,envmap_common_pars_fragment:Qm,envmap_pars_fragment:e0,envmap_pars_vertex:t0,envmap_physical_pars_fragment:d0,envmap_vertex:n0,fog_vertex:i0,fog_pars_vertex:r0,fog_fragment:s0,fog_pars_fragment:a0,gradientmap_pars_fragment:o0,lightmap_pars_fragment:l0,lights_lambert_fragment:c0,lights_lambert_pars_fragment:f0,lights_pars_begin:u0,lights_toon_fragment:h0,lights_toon_pars_fragment:p0,lights_phong_fragment:m0,lights_phong_pars_fragment:x0,lights_physical_fragment:g0,lights_physical_pars_fragment:_0,lights_fragment_begin:y0,lights_fragment_maps:v0,lights_fragment_end:M0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:b0,logdepthbuf_pars_vertex:w0,logdepthbuf_vertex:T0,map_fragment:A0,map_pars_fragment:E0,map_particle_fragment:C0,map_particle_pars_fragment:R0,metalnessmap_fragment:P0,metalnessmap_pars_fragment:I0,morphinstance_vertex:L0,morphcolor_vertex:D0,morphnormal_vertex:U0,morphtarget_pars_vertex:q0,morphtarget_vertex:F0,normal_fragment_begin:N0,normal_fragment_maps:O0,normal_pars_fragment:B0,normal_pars_vertex:k0,normal_vertex:z0,normalmap_pars_fragment:H0,clearcoat_normal_fragment_begin:V0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:Y0,packing:Z0,premultiplied_alpha_fragment:J0,project_vertex:K0,dithering_fragment:$0,dithering_pars_fragment:j0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:e1,shadowmap_pars_fragment:t1,shadowmap_pars_vertex:n1,shadowmap_vertex:i1,shadowmask_pars_fragment:r1,skinbase_vertex:s1,skinning_pars_vertex:a1,skinning_vertex:o1,skinnormal_vertex:l1,specularmap_fragment:c1,specularmap_pars_fragment:f1,tonemapping_fragment:u1,tonemapping_pars_fragment:d1,transmission_fragment:h1,transmission_pars_fragment:p1,uv_pars_fragment:m1,uv_pars_vertex:x1,uv_vertex:g1,worldpos_vertex:_1,background_vert:y1,background_frag:v1,backgroundCube_vert:M1,backgroundCube_frag:S1,cube_vert:b1,cube_frag:w1,depth_vert:T1,depth_frag:A1,distanceRGBA_vert:E1,distanceRGBA_frag:C1,equirect_vert:R1,equirect_frag:P1,linedashed_vert:I1,linedashed_frag:L1,meshbasic_vert:D1,meshbasic_frag:U1,meshlambert_vert:q1,meshlambert_frag:F1,meshmatcap_vert:N1,meshmatcap_frag:O1,meshnormal_vert:B1,meshnormal_frag:k1,meshphong_vert:z1,meshphong_frag:H1,meshphysical_vert:V1,meshphysical_frag:G1,meshtoon_vert:W1,meshtoon_frag:X1,points_vert:Y1,points_frag:Z1,shadow_vert:J1,shadow_frag:K1,sprite_vert:$1,sprite_frag:j1},Se={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},$n={basic:{uniforms:$t([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:$t([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ze(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:$t([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:$t([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:$t([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new ze(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:$t([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:$t([Se.points,Se.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:$t([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:$t([Se.common,Se.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:$t([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:$t([Se.sprite,Se.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:$t([Se.common,Se.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:$t([Se.lights,Se.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};$n.physical={uniforms:$t([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Sl={r:0,b:0,g:0},fr=new rn,Q1=new et;function ex(i,e,t,n,r,s,a){let o=new ze(0),c=s===!0?0:1,l,u,f=null,d=0,h=null;function x(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function g(_){let y=!1,T=x(_);T===null?p(o,c):T&&T.isColor&&(p(T,1),y=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){let T=x(y);T&&(T.isCubeTexture||T.mapping===ia)?(u===void 0&&(u=new Et(new Jn(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:cr($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),fr.copy(y.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(fr)),u.material.toneMapped=nt.getTransfer(T.colorSpace)!==ut,(f!==T||d!==T.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=T,d=T.version,h=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Et(new On(2,2),new gn({name:"BackgroundMaterial",uniforms:cr($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=nt.getTransfer(T.colorSpace)!==ut,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=T,d=T.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(Sl,Tf(i)),n.buffers.color.setClear(Sl.r,Sl.g,Sl.b,y,a)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(o,c)},render:g,addToRenderList:m,dispose:S}}function tx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(v,P,U,O,B){let X=!1,k=f(O,U,P);s!==k&&(s=k,l(s.object)),X=h(v,O,U,B),X&&x(v,O,U,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(v,P,U,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function f(v,P,U){let O=U.wireframe===!0,B=n[v.id];B===void 0&&(B={},n[v.id]=B);let X=B[P.id];X===void 0&&(X={},B[P.id]=X);let k=X[O];return k===void 0&&(k=d(c()),X[O]=k),k}function d(v){let P=[],U=[],O=[];for(let B=0;B<t;B++)P[B]=0,U[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:O,object:v,attributes:{},index:null}}function h(v,P,U,O){let B=s.attributes,X=P.attributes,k=0,ne=U.getAttributes();for(let G in ne)if(ne[G].location>=0){let Me=B[G],Ae=X[G];if(Ae===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(Ae=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(Ae=v.instanceColor)),Me===void 0||Me.attribute!==Ae||Ae&&Me.data!==Ae.data)return!0;k++}return s.attributesNum!==k||s.index!==O}function x(v,P,U,O){let B={},X=P.attributes,k=0,ne=U.getAttributes();for(let G in ne)if(ne[G].location>=0){let Me=X[G];Me===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(Me=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(Me=v.instanceColor));let Ae={};Ae.attribute=Me,Me&&Me.data&&(Ae.data=Me.data),B[G]=Ae,k++}s.attributes=B,s.attributesNum=k,s.index=O}function g(){let v=s.newAttributes;for(let P=0,U=v.length;P<U;P++)v[P]=0}function m(v){p(v,0)}function p(v,P){let U=s.newAttributes,O=s.enabledAttributes,B=s.attributeDivisors;U[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),B[v]!==P&&(i.vertexAttribDivisor(v,P),B[v]=P)}function S(){let v=s.newAttributes,P=s.enabledAttributes;for(let U=0,O=P.length;U<O;U++)P[U]!==v[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function _(v,P,U,O,B,X,k){k===!0?i.vertexAttribIPointer(v,P,U,B,X):i.vertexAttribPointer(v,P,U,O,B,X)}function y(v,P,U,O){g();let B=O.attributes,X=U.getAttributes(),k=P.defaultAttributeValues;for(let ne in X){let G=X[ne];if(G.location>=0){let he=B[ne];if(he===void 0&&(ne==="instanceMatrix"&&v.instanceMatrix&&(he=v.instanceMatrix),ne==="instanceColor"&&v.instanceColor&&(he=v.instanceColor)),he!==void 0){let Me=he.normalized,Ae=he.itemSize,Be=e.get(he);if(Be===void 0)continue;let je=Be.buffer,at=Be.type,tt=Be.bytesPerElement,K=at===i.INT||at===i.UNSIGNED_INT||he.gpuType===ko;if(he.isInterleavedBufferAttribute){let z=he.data,se=z.stride,ye=he.offset;if(z.isInstancedInterleavedBuffer){for(let ve=0;ve<G.locationSize;ve++)p(G.location+ve,z.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ve=0;ve<G.locationSize;ve++)m(G.location+ve);i.bindBuffer(i.ARRAY_BUFFER,je);for(let ve=0;ve<G.locationSize;ve++)_(G.location+ve,Ae/G.locationSize,at,Me,se*tt,(ye+Ae/G.locationSize*ve)*tt,K)}else{if(he.isInstancedBufferAttribute){for(let z=0;z<G.locationSize;z++)p(G.location+z,he.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let z=0;z<G.locationSize;z++)m(G.location+z);i.bindBuffer(i.ARRAY_BUFFER,je);for(let z=0;z<G.locationSize;z++)_(G.location+z,Ae/G.locationSize,at,Me,Ae*tt,Ae/G.locationSize*z*tt,K)}}else if(k!==void 0){let Me=k[ne];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(G.location,Me);break;case 3:i.vertexAttrib3fv(G.location,Me);break;case 4:i.vertexAttrib4fv(G.location,Me);break;default:i.vertexAttrib1fv(G.location,Me)}}}}S()}function T(){R();for(let v in n){let P=n[v];for(let U in P){let O=P[U];for(let B in O)u(O[B].object),delete O[B];delete P[U]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;let P=n[v.id];for(let U in P){let O=P[U];for(let B in O)u(O[B].object),delete O[B];delete P[U]}delete n[v.id]}function E(v){for(let P in n){let U=n[P];if(U[v.id]===void 0)continue;let O=U[v.id];for(let B in O)u(O[B].object),delete O[B];delete U[v.id]}}function R(){b(),a=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function nx(i,e,t){let n;function r(l){n=l}function s(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,f){f!==0&&(i.drawArraysInstanced(n,l,u,f),t.update(u,n,f))}function o(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,f);let h=0;for(let x=0;x<f;x++)h+=u[x];t.update(h,n,1)}function c(l,u,f,d){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let x=0;x<l.length;x++)a(l[x],u[x],d[x]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,f);let x=0;for(let g=0;g<f;g++)x+=u[g]*d[g];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ix(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(E){return!(E!==En&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let R=E===Yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==kn&&!R)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=x>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:T,maxSamples:A}}function rx(i){let e=this,t=null,n=0,r=!1,s=!1,a=new cn,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||n!==0||r;return r=d,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let x=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!r||x===null||x.length===0||s&&!m)s?u(null):l();else{let S=s?0:n,_=S*4,y=p.clippingState||null;c.value=y,y=u(x,d,_,h);for(let T=0;T!==_;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,h,x){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=c.value,x!==!0||m===null){let p=h+g*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=h;_!==g;++_,y+=4)a.copy(f[_]).applyMatrix4(S,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function sx(i){let e=new WeakMap;function t(a,o){return o===No?a.mapping=ar:o===Oo&&(a.mapping=or),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===No||o===Oo)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ao(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var $r=4,Vd=[.125,.215,.35,.446,.526,.582],hr=20,Pf=new fi,Gd=new ze,If=null,Lf=0,Df=0,Uf=!1,dr=(1+Math.sqrt(5))/2,Kr=1/dr,Wd=[new L(-dr,Kr,0),new L(dr,Kr,0),new L(-Kr,0,dr),new L(Kr,0,dr),new L(0,dr,-Kr),new L(0,dr,Kr),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],ax=new L,Tl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:a=256,position:o=ax}=s;If=this._renderer.getRenderTarget(),Lf=this._renderer.getActiveCubeFace(),Df=this._renderer.getActiveMipmapLevel(),Uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(If,Lf,Df),this._renderer.xr.enabled=Uf,e.scissorTest=!1,bl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===or?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),If=this._renderer.getRenderTarget(),Lf=this._renderer.getActiveCubeFace(),Df=this._renderer.getActiveMipmapLevel(),Uf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:Yr,format:En,colorSpace:Qi,depthBuffer:!1},r=Xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ox(s)),this._blurMaterial=lx(s,e,t)}return r}_compileMaterial(e){let t=new Et(this._lodPlanes[0],e);this._renderer.compile(t,Pf)}_sceneToCubeUV(e,t,n,r,s){let c=new zt(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(Gd),f.toneMapping=di,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let g=new Zn({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),m=new Et(new Jn,g),p=!1,S=e.background;S?S.isColor&&(g.color.copy(S),e.background=null,p=!0):(g.color.copy(Gd),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[_],s.y,s.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[_]));let T=this._cubeSize;bl(r,y*T,_>2?T:0,T,T),f.setRenderTarget(r),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ar||e.mapping===or;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yd());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let c=this._cubeSize;bl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Pf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Wd[(r-s-1)%Wd.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Et(this._lodPlanes[r],l),d=l.uniforms,h=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*hr-1),g=s/x,m=isFinite(s)?1+Math.floor(u*g):hr;m>hr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${hr}`);let p=[],S=0;for(let E=0;E<hr;++E){let R=E/g,b=Math.exp(-R*R/2);p.push(b),E===0?S+=b:E<m&&(S+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=x,d.mipInt.value=_-n;let y=this._sizeLods[r],T=3*y*(r>_-$r?r-_+$r:0),A=4*(this._cubeSize-y);bl(t,T,A,3*y,2*y),c.setRenderTarget(t),c.render(f,Pf)}};function ox(i){let e=[],t=[],n=[],r=i,s=i-$r+1+Vd.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let c=1/o;a>i-$r?c=Vd[a-i+$r-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,x=6,g=3,m=2,p=1,S=new Float32Array(g*x*h),_=new Float32Array(m*x*h),y=new Float32Array(p*x*h);for(let A=0;A<h;A++){let E=A%3*2/3-1,R=A>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];S.set(b,g*x*A),_.set(d,m*x*A);let v=[A,A,A,A,A,A];y.set(v,p*x*A)}let T=new Pt;T.setAttribute("position",new Dt(S,g)),T.setAttribute("uv",new Dt(_,m)),T.setAttribute("faceIndex",new Dt(y,p)),e.push(T),r>$r&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xd(i,e,t){let n=new wn(i,e,t);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function lx(i,e,t){let n=new Float32Array(hr),r=new L(0,1,0);return new gn({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Yd(){return new gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Zd(){return new gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Gf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function cx(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===No||c===Oo,u=c===ar||c===or;if(l||u){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Tl(i)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let h=o.image;return l&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new Tl(i)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",s),f.texture):null}}}return o}function r(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function fx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ur("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function ux(i,e,t,n){let r={},s=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete r[d.id];let h=s.get(d);h&&(e.remove(h),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let h in d)e.update(d[h],i.ARRAY_BUFFER)}function l(f){let d=[],h=f.index,x=f.attributes.position,g=0;if(h!==null){let S=h.array;g=h.version;for(let _=0,y=S.length;_<y;_+=3){let T=S[_+0],A=S[_+1],E=S[_+2];d.push(T,A,A,E,E,T)}}else if(x!==void 0){let S=x.array;g=x.version;for(let _=0,y=S.length/3-1;_<y;_+=3){let T=_+0,A=_+1,E=_+2;d.push(T,A,A,E,E,T)}}else return;let m=new(wf(d)?Cs:Es)(d,1);m.version=g;let p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){let d=s.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function dx(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,s,d*a),t.update(h,n,1)}function l(d,h,x){x!==0&&(i.drawElementsInstanced(n,h,s,d*a,x),t.update(h,n,x))}function u(d,h,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,x);let m=0;for(let p=0;p<x;p++)m+=h[p];t.update(m,n,1)}function f(d,h,x,g){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/a,h[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,d,0,g,0,x);let p=0;for(let S=0;S<x;S++)p+=h[S]*g[S];t.update(p,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function hx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function px(i,e,t){let n=new WeakMap,r=new bt;function s(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==f){let b=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],_=0;h===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let y=o.attributes.position.count*_,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*T*4*f),E=new Ts(A,y,T,f);E.type=kn,E.needsUpdate=!0;let R=_*4;for(let v=0;v<f;v++){let P=m[v],U=p[v],O=S[v],B=y*T*4*v;for(let X=0;X<P.count;X++){let k=X*R;h===!0&&(r.fromBufferAttribute(P,X),A[B+k+0]=r.x,A[B+k+1]=r.y,A[B+k+2]=r.z,A[B+k+3]=0),x===!0&&(r.fromBufferAttribute(U,X),A[B+k+4]=r.x,A[B+k+5]=r.y,A[B+k+6]=r.z,A[B+k+7]=0),g===!0&&(r.fromBufferAttribute(O,X),A[B+k+8]=r.x,A[B+k+9]=r.y,A[B+k+10]=r.z,A[B+k+11]=O.itemSize===4?r.w:1)}}d={count:f,texture:E,size:new ue(y,T)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let h=0;for(let g=0;g<l.length;g++)h+=l[g];let x=o.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function mx(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function a(){r=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}var hh=new nn,Jd=new Fs(1,1),ph=new Ts,mh=new ro,xh=new Ps,Kd=[],$d=[],jd=new Float32Array(16),Qd=new Float32Array(9),eh=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Kd[r];if(s===void 0&&(s=new Float32Array(r),Kd[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function El(i,e){let t=$d[e];t===void 0&&(t=new Int32Array(e),$d[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function xx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Ut(t,n))return;eh.set(n),i.uniformMatrix2fv(this.addr,!1,eh),qt(t,n)}}function Mx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Ut(t,n))return;Qd.set(n),i.uniformMatrix3fv(this.addr,!1,Qd),qt(t,n)}}function Sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Ut(t,n))return;jd.set(n),i.uniformMatrix4fv(this.addr,!1,jd),qt(t,n)}}function bx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function Ex(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Ix(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Jd.compareFunction=Mf,s=Jd):s=hh,t.setTexture2D(e||s,r)}function Lx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||mh,r)}function Dx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||xh,r)}function Ux(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ph,r)}function qx(i){switch(i){case 5126:return xx;case 35664:return gx;case 35665:return _x;case 35666:return yx;case 35674:return vx;case 35675:return Mx;case 35676:return Sx;case 5124:case 35670:return bx;case 35667:case 35671:return wx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Ex;case 36294:return Cx;case 36295:return Rx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Ux}}function Fx(i,e){i.uniform1fv(this.addr,e)}function Nx(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ox(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function Bx(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function kx(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zx(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hx(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vx(i,e){i.uniform1iv(this.addr,e)}function Gx(i,e){i.uniform2iv(this.addr,e)}function Wx(i,e){i.uniform3iv(this.addr,e)}function Xx(i,e){i.uniform4iv(this.addr,e)}function Yx(i,e){i.uniform1uiv(this.addr,e)}function Zx(i,e){i.uniform2uiv(this.addr,e)}function Jx(i,e){i.uniform3uiv(this.addr,e)}function Kx(i,e){i.uniform4uiv(this.addr,e)}function $x(i,e,t){let n=this.cache,r=e.length,s=El(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||hh,s[a])}function jx(i,e,t){let n=this.cache,r=e.length,s=El(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||mh,s[a])}function Qx(i,e,t){let n=this.cache,r=e.length,s=El(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||xh,s[a])}function eg(i,e,t){let n=this.cache,r=e.length,s=El(t,r);Ut(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ph,s[a])}function tg(i){switch(i){case 5126:return Fx;case 35664:return Nx;case 35665:return Ox;case 35666:return Bx;case 35674:return kx;case 35675:return zx;case 35676:return Hx;case 5124:case 35670:return Vx;case 35667:case 35671:return Gx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return eg}}var Ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qx(t.type)}},Nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tg(t.type)}},Of=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},qf=/(\w+)(\])?(\[|\.)?/g;function th(i,e){i.seq.push(e),i.map[e.id]=e}function ng(i,e,t){let n=i.name,r=n.length;for(qf.lastIndex=0;;){let s=qf.exec(n),a=qf.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){th(t,l===void 0?new Ff(o,i,e):new Nf(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Of(o),th(t,f)),t=f}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);ng(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function nh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ig=37297,rg=0;function sg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ih=new Ze;function ag(i){nt._getMatrix(ih,nt.workingColorSpace,i);let e=`mat3( ${ih.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Ss:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+sg(i.getShaderSource(e),o)}else return s}function og(i,e){let t=ag(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function lg(i,e){let t;switch(e){case xd:t="Linear";break;case gd:t="Reinhard";break;case _d:t="Cineon";break;case yd:t="ACESFilmic";break;case Md:t="AgX";break;case Sd:t="Neutral";break;case vd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wl=new L;function cg(){nt.getLuminanceCoefficients(wl);let i=wl.x.toFixed(4),e=wl.y.toFixed(4),t=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function ug(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ca(i){return i!==""}function sh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ah(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bf(i){return i.replace(hg,mg)}var pg=new Map;function mg(i,e){let t=$e[e];if(t===void 0){let n=pg.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Bf(t)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(i){return i.replace(xg,gg)}function gg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function lh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function _g(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Co?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function yg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case or:e="ENVMAP_TYPE_CUBE";break;case ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function vg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===or&&(e="ENVMAP_MODE_REFRACTION"),e}function Mg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fo:e="ENVMAP_BLENDING_MULTIPLY";break;case pd:e="ENVMAP_BLENDING_MIX";break;case md:e="ENVMAP_BLENDING_ADD";break}return e}function Sg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bg(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=_g(t),l=yg(t),u=vg(t),f=Mg(t),d=Sg(t),h=fg(t),x=ug(s),g=r.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ca).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ca).join(`
`),p.length>0&&(p+=`
`)):(m=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),p=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?$e.tonemapping_pars_fragment:"",t.toneMapping!==di?lg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,og("linearToOutputTexel",t.outputColorSpace),cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),a=Bf(a),a=sh(a,t),a=ah(a,t),o=Bf(o),o=sh(o,t),o=ah(o,t),a=oh(a),o=oh(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=S+m+a,y=S+p+o,T=nh(r,r.VERTEX_SHADER,_),A=nh(r,r.FRAGMENT_SHADER,y);r.attachShader(g,T),r.attachShader(g,A),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(P){if(i.debug.checkShaderErrors){let U=r.getProgramInfoLog(g)||"",O=r.getShaderInfoLog(T)||"",B=r.getShaderInfoLog(A)||"",X=U.trim(),k=O.trim(),ne=B.trim(),G=!0,he=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,T,A);else{let Me=rh(r,T,"vertex"),Ae=rh(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+Me+`
`+Ae)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(k===""||ne==="")&&(he=!1);he&&(P.diagnostics={runnable:G,programLog:X,vertexShader:{log:k,prefix:m},fragmentShader:{log:ne,prefix:p}})}r.deleteShader(T),r.deleteShader(A),R=new jr(r,g),b=dg(r,g)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(g,ig)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rg++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=A,this}var wg=0,kf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zf(e),t.set(e,n)),n}},zf=class{constructor(e){this.id=wg++,this.code=e,this.usedTimes=0}};function Tg(i,e,t,n,r,s,a){let o=new As,c=new kf,l=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,h=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,v,P,U,O){let B=U.fog,X=O.geometry,k=b.isMeshStandardMaterial?U.environment:null,ne=(b.isMeshStandardMaterial?t:e).get(b.envMap||k),G=ne&&ne.mapping===ia?ne.image.height:null,he=x[b.type];b.precision!==null&&(h=r.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));let Me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ae=Me!==void 0?Me.length:0,Be=0;X.morphAttributes.position!==void 0&&(Be=1),X.morphAttributes.normal!==void 0&&(Be=2),X.morphAttributes.color!==void 0&&(Be=3);let je,at,tt,K;if(he){let ct=$n[he];je=ct.vertexShader,at=ct.fragmentShader}else je=b.vertexShader,at=b.fragmentShader,c.update(b),tt=c.getVertexShaderID(b),K=c.getFragmentShaderID(b);let z=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),ye=O.isInstancedMesh===!0,ve=O.isBatchedMesh===!0,qe=!!b.map,ot=!!b.matcap,I=!!ne,te=!!b.aoMap,Q=!!b.lightMap,$=!!b.bumpMap,j=!!b.normalMap,xe=!!b.displacementMap,oe=!!b.emissiveMap,ge=!!b.metalnessMap,Xe=!!b.roughnessMap,Ge=b.anisotropy>0,C=b.clearcoat>0,M=b.dispersion>0,N=b.iridescence>0,Y=b.sheen>0,re=b.transmission>0,Z=Ge&&!!b.anisotropyMap,Ue=C&&!!b.clearcoatMap,pe=C&&!!b.clearcoatNormalMap,Pe=C&&!!b.clearcoatRoughnessMap,Ie=N&&!!b.iridescenceMap,le=N&&!!b.iridescenceThicknessMap,Te=Y&&!!b.sheenColorMap,He=Y&&!!b.sheenRoughnessMap,Fe=!!b.specularMap,be=!!b.specularColorMap,Je=!!b.specularIntensityMap,D=re&&!!b.transmissionMap,de=re&&!!b.thicknessMap,_e=!!b.gradientMap,Ce=!!b.alphaMap,ce=b.alphaTest>0,ee=!!b.alphaHash,Le=!!b.extensions,Ye=di;b.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ye=i.toneMapping);let vt={shaderID:he,shaderType:b.type,shaderName:b.name,vertexShader:je,fragmentShader:at,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:K,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:ve,batchingColor:ve&&O._colorsTexture!==null,instancing:ye,instancingColor:ye&&O.instanceColor!==null,instancingMorph:ye&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Qi,alphaToCoverage:!!b.alphaToCoverage,map:qe,matcap:ot,envMap:I,envMapMode:I&&ne.mapping,envMapCubeUVHeight:G,aoMap:te,lightMap:Q,bumpMap:$,normalMap:j,displacementMap:d&&xe,emissiveMap:oe,normalMapObjectSpace:j&&b.normalMapType===Ad,normalMapTangentSpace:j&&b.normalMapType===Ml,metalnessMap:ge,roughnessMap:Xe,anisotropy:Ge,anisotropyMap:Z,clearcoat:C,clearcoatMap:Ue,clearcoatNormalMap:pe,clearcoatRoughnessMap:Pe,dispersion:M,iridescence:N,iridescenceMap:Ie,iridescenceThicknessMap:le,sheen:Y,sheenColorMap:Te,sheenRoughnessMap:He,specularMap:Fe,specularColorMap:be,specularIntensityMap:Je,transmission:re,transmissionMap:D,thicknessMap:de,gradientMap:_e,opaque:b.transparent===!1&&b.blending===$i&&b.alphaToCoverage===!1,alphaMap:Ce,alphaTest:ce,alphaHash:ee,combine:b.combine,mapUv:qe&&g(b.map.channel),aoMapUv:te&&g(b.aoMap.channel),lightMapUv:Q&&g(b.lightMap.channel),bumpMapUv:$&&g(b.bumpMap.channel),normalMapUv:j&&g(b.normalMap.channel),displacementMapUv:xe&&g(b.displacementMap.channel),emissiveMapUv:oe&&g(b.emissiveMap.channel),metalnessMapUv:ge&&g(b.metalnessMap.channel),roughnessMapUv:Xe&&g(b.roughnessMap.channel),anisotropyMapUv:Z&&g(b.anisotropyMap.channel),clearcoatMapUv:Ue&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:pe&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:le&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:He&&g(b.sheenRoughnessMap.channel),specularMapUv:Fe&&g(b.specularMap.channel),specularColorMapUv:be&&g(b.specularColorMap.channel),specularIntensityMapUv:Je&&g(b.specularIntensityMap.channel),transmissionMapUv:D&&g(b.transmissionMap.channel),thicknessMapUv:de&&g(b.thicknessMap.channel),alphaMapUv:Ce&&g(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(j||Ge),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(qe||Ce),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Be,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:qe&&b.map.isVideoTexture===!0&&nt.getTransfer(b.map.colorSpace)===ut,decodeVideoTextureEmissive:oe&&b.emissiveMap.isVideoTexture===!0&&nt.getTransfer(b.emissiveMap.colorSpace)===ut,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===An,flipSided:b.side===Xt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Le&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&b.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function p(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)v.push(P),v.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(S(v,b),_(v,b),v.push(i.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function S(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function _(b,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),b.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let v=x[b.type],P;if(v){let U=$n[v];P=Nd.clone(U.uniforms)}else P=b.uniforms;return P}function T(b,v){let P;for(let U=0,O=u.length;U<O;U++){let B=u[U];if(B.cacheKey===v){P=B,++P.usedTimes;break}}return P===void 0&&(P=new bg(i,v,b,s),u.push(P)),P}function A(b){if(--b.usedTimes===0){let v=u.indexOf(b);u[v]=u[u.length-1],u.pop(),b.destroy()}}function E(b){c.remove(b)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:A,releaseShaderCache:E,programs:u,dispose:R}}function Ag(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,c){i.get(a)[o]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Eg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ch(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(f,d,h,x,g,m){let p=i[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:x,renderOrder:f.renderOrder,z:g,group:m},i[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=g,p.group=m),e++,p}function o(f,d,h,x,g,m){let p=a(f,d,h,x,g,m);h.transmission>0?n.push(p):h.transparent===!0?r.push(p):t.push(p)}function c(f,d,h,x,g,m){let p=a(f,d,h,x,g,m);h.transmission>0?n.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||Eg),n.length>1&&n.sort(d||ch),r.length>1&&r.sort(d||ch)}function u(){for(let f=e,d=i.length;f<d;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function Cg(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new fh,i.set(n,[a])):r>=s.length?(a=new fh,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ze};break;case"SpotLight":t={position:new L,direction:new L,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function Pg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ig=0;function Lg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Dg(i){let e=new Rg,t=Pg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let r=new L,s=new et,a=new et;function o(l){let u=0,f=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let h=0,x=0,g=0,m=0,p=0,S=0,_=0,y=0,T=0,A=0,E=0;l.sort(Lg);for(let b=0,v=l.length;b<v;b++){let P=l[b],U=P.color,O=P.intensity,B=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=U.r*O,f+=U.g*O,d+=U.b*O;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],O);E++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ne=P.shadow,G=t.get(P);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,n.directionalShadow[h]=G,n.directionalShadowMap[h]=X,n.directionalShadowMatrix[h]=P.shadow.matrix,S++}n.directional[h]=k,h++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(U).multiplyScalar(O),k.distance=B,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[g]=k;let ne=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,ne.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[g]=ne.matrix,P.castShadow){let G=t.get(P);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=X,y++}g++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(U).multiplyScalar(O),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=k,m++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let ne=P.shadow,G=t.get(P);G.shadowIntensity=ne.intensity,G.shadowBias=ne.bias,G.shadowNormalBias=ne.normalBias,G.shadowRadius=ne.radius,G.shadowMapSize=ne.mapSize,G.shadowCameraNear=ne.camera.near,G.shadowCameraFar=ne.camera.far,n.pointShadow[x]=G,n.pointShadowMap[x]=X,n.pointShadowMatrix[x]=P.shadow.matrix,_++}n.point[x]=k,x++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(O),k.groundColor.copy(P.groundColor).multiplyScalar(O),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==h||R.pointLength!==x||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==S||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==T||R.numLightProbes!==E)&&(n.directional.length=h,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,R.directionalLength=h,R.pointLength=x,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=S,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=T,R.numLightProbes=E,n.version=Ig++)}function c(l,u){let f=0,d=0,h=0,x=0,g=0,m=u.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(_.isSpotLight){let y=n.spot[h];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(_.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function uh(i){let e=new Dg(i),t=[],n=[];function r(u){l.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function Ug(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new uh(i),e.set(r,[o])):s>=a.length?(o=new uh(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ng(i,e,t){let n=new Nr,r=new ue,s=new ue,a=new bt,o=new go({depthPacking:Td}),c=new _o,l={},u=t.maxTextureSize,f={[li]:Xt,[Xt]:li,[An]:An},d=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:qg,fragmentShader:Fg}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let x=new Pt;x.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Et(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cf;let p=this.type;this.render=function(A,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let b=i.getRenderTarget(),v=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ui),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let O=p!==Kn&&this.type===Kn,B=p===Kn&&this.type!==Kn;for(let X=0,k=A.length;X<k;X++){let ne=A[X],G=ne.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let he=G.getFrameExtents();if(r.multiply(he),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/he.x),r.x=s.x*he.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/he.y),r.y=s.y*he.y,G.mapSize.y=s.y)),G.map===null||O===!0||B===!0){let Ae=this.type!==Kn?{minFilter:fn,magFilter:fn}:{};G.map!==null&&G.map.dispose(),G.map=new wn(r.x,r.y,Ae),G.map.texture.name=ne.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let Me=G.getViewportCount();for(let Ae=0;Ae<Me;Ae++){let Be=G.getViewport(Ae);a.set(s.x*Be.x,s.y*Be.y,s.x*Be.z,s.y*Be.w),U.viewport(a),G.updateMatrices(ne,Ae),n=G.getFrustum(),y(E,R,G.camera,ne,this.type)}G.isPointLightShadow!==!0&&this.type===Kn&&S(G,R),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,v,P)};function S(A,E){let R=e.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new wn(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,g,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(E,null,R,h,g,null)}function _(A,E,R,b){let v=null,P=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)v=P;else if(v=R.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=v.uuid,O=E.uuid,B=l[U];B===void 0&&(B={},l[U]=B);let X=B[O];X===void 0&&(X=v.clone(),B[O]=X,E.addEventListener("dispose",T)),v=X}if(v.visible=E.visible,v.wireframe=E.wireframe,b===Kn?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:f[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,R.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let U=i.properties.get(v);U.light=R}return v}function y(A,E,R,b,v){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Kn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let O=e.update(A),B=A.material;if(Array.isArray(B)){let X=O.groups;for(let k=0,ne=X.length;k<ne;k++){let G=X[k],he=B[G.materialIndex];if(he&&he.visible){let Me=_(A,he,b,v);A.onBeforeShadow(i,A,E,R,O,Me,G),i.renderBufferDirect(R,null,O,Me,A,G),A.onAfterShadow(i,A,E,R,O,Me,G)}}}else if(B.visible){let X=_(A,B,b,v);A.onBeforeShadow(i,A,E,R,O,X,null),i.renderBufferDirect(R,null,O,X,A,null),A.onAfterShadow(i,A,E,R,O,X,null)}}let U=A.children;for(let O=0,B=U.length;O<B;O++)y(U[O],E,R,b,v)}function T(A){A.target.removeEventListener("dispose",T);for(let R in l){let b=l[R],v=A.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var Og={[Ro]:Po,[Io]:Uo,[Lo]:qo,[ji]:Do,[Po]:Ro,[Uo]:Io,[qo]:Lo,[Do]:ji};function Bg(i,e){function t(){let D=!1,de=new bt,_e=null,Ce=new bt(0,0,0,0);return{setMask:function(ce){_e!==ce&&!D&&(i.colorMask(ce,ce,ce,ce),_e=ce)},setLocked:function(ce){D=ce},setClear:function(ce,ee,Le,Ye,vt){vt===!0&&(ce*=Ye,ee*=Ye,Le*=Ye),de.set(ce,ee,Le,Ye),Ce.equals(de)===!1&&(i.clearColor(ce,ee,Le,Ye),Ce.copy(de))},reset:function(){D=!1,_e=null,Ce.set(-1,0,0,0)}}}function n(){let D=!1,de=!1,_e=null,Ce=null,ce=null;return{setReversed:function(ee){if(de!==ee){let Le=e.get("EXT_clip_control");ee?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),de=ee;let Ye=ce;ce=null,this.setClear(Ye)}},getReversed:function(){return de},setTest:function(ee){ee?z(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(ee){_e!==ee&&!D&&(i.depthMask(ee),_e=ee)},setFunc:function(ee){if(de&&(ee=Og[ee]),Ce!==ee){switch(ee){case Ro:i.depthFunc(i.NEVER);break;case Po:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case Lo:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=ee}},setLocked:function(ee){D=ee},setClear:function(ee){ce!==ee&&(de&&(ee=1-ee),i.clearDepth(ee),ce=ee)},reset:function(){D=!1,_e=null,Ce=null,ce=null,de=!1}}}function r(){let D=!1,de=null,_e=null,Ce=null,ce=null,ee=null,Le=null,Ye=null,vt=null;return{setTest:function(ct){D||(ct?z(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(ct){de!==ct&&!D&&(i.stencilMask(ct),de=ct)},setFunc:function(ct,ei,Vn){(_e!==ct||Ce!==ei||ce!==Vn)&&(i.stencilFunc(ct,ei,Vn),_e=ct,Ce=ei,ce=Vn)},setOp:function(ct,ei,Vn){(ee!==ct||Le!==ei||Ye!==Vn)&&(i.stencilOp(ct,ei,Vn),ee=ct,Le=ei,Ye=Vn)},setLocked:function(ct){D=ct},setClear:function(ct){vt!==ct&&(i.clearStencil(ct),vt=ct)},reset:function(){D=!1,de=null,_e=null,Ce=null,ce=null,ee=null,Le=null,Ye=null,vt=null}}}let s=new t,a=new n,o=new r,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,h=[],x=null,g=!1,m=null,p=null,S=null,_=null,y=null,T=null,A=null,E=new ze(0,0,0),R=0,b=!1,v=null,P=null,U=null,O=null,B=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,ne=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=ne>=1):G.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=ne>=2);let he=null,Me={},Ae=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),je=new bt().fromArray(Ae),at=new bt().fromArray(Be);function tt(D,de,_e,Ce){let ce=new Uint8Array(4),ee=i.createTexture();i.bindTexture(D,ee),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<_e;Le++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(de,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(de+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return ee}let K={};K[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),z(i.DEPTH_TEST),a.setFunc(ji),$(!1),j(lf),z(i.CULL_FACE),te(ui);function z(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function se(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function ye(D,de){return f[D]!==de?(i.bindFramebuffer(D,de),f[D]=de,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=de),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=de),!0):!1}function ve(D,de){let _e=h,Ce=!1;if(D){_e=d.get(de),_e===void 0&&(_e=[],d.set(de,_e));let ce=D.textures;if(_e.length!==ce.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,Le=ce.length;ee<Le;ee++)_e[ee]=i.COLOR_ATTACHMENT0+ee;_e.length=ce.length,Ce=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(_e)}function qe(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let ot={[Ri]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};ot[Qu]=i.MIN,ot[ed]=i.MAX;let I={[td]:i.ZERO,[nd]:i.ONE,[id]:i.SRC_COLOR,[$a]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[sd]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[ja]:i.ONE_MINUS_SRC_ALPHA,[ld]:i.ONE_MINUS_DST_COLOR,[ad]:i.ONE_MINUS_DST_ALPHA,[fd]:i.CONSTANT_COLOR,[ud]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function te(D,de,_e,Ce,ce,ee,Le,Ye,vt,ct){if(D===ui){g===!0&&(se(i.BLEND),g=!1);return}if(g===!1&&(z(i.BLEND),g=!0),D!==Ku){if(D!==m||ct!==b){if((p!==Ri||y!==Ri)&&(i.blendEquation(i.FUNC_ADD),p=Ri,y=Ri),ct)switch(D){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ff:i.blendFunc(i.ONE,i.ONE);break;case uf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case df:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ff:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case df:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,_=null,T=null,A=null,E.set(0,0,0),R=0,m=D,b=ct}return}ce=ce||de,ee=ee||_e,Le=Le||Ce,(de!==p||ce!==y)&&(i.blendEquationSeparate(ot[de],ot[ce]),p=de,y=ce),(_e!==S||Ce!==_||ee!==T||Le!==A)&&(i.blendFuncSeparate(I[_e],I[Ce],I[ee],I[Le]),S=_e,_=Ce,T=ee,A=Le),(Ye.equals(E)===!1||vt!==R)&&(i.blendColor(Ye.r,Ye.g,Ye.b,vt),E.copy(Ye),R=vt),m=D,b=!1}function Q(D,de){D.side===An?se(i.CULL_FACE):z(i.CULL_FACE);let _e=D.side===Xt;de&&(_e=!_e),$(_e),D.blending===$i&&D.transparent===!1?te(ui):te(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let Ce=D.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),oe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(D){v!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),v=D)}function j(D){D!==Zu?(z(i.CULL_FACE),D!==P&&(D===lf?i.cullFace(i.BACK):D===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),P=D}function xe(D){D!==U&&(k&&i.lineWidth(D),U=D)}function oe(D,de,_e){D?(z(i.POLYGON_OFFSET_FILL),(O!==de||B!==_e)&&(i.polygonOffset(de,_e),O=de,B=_e)):se(i.POLYGON_OFFSET_FILL)}function ge(D){D?z(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function Xe(D){D===void 0&&(D=i.TEXTURE0+X-1),he!==D&&(i.activeTexture(D),he=D)}function Ge(D,de,_e){_e===void 0&&(he===null?_e=i.TEXTURE0+X-1:_e=he);let Ce=Me[_e];Ce===void 0&&(Ce={type:void 0,texture:void 0},Me[_e]=Ce),(Ce.type!==D||Ce.texture!==de)&&(he!==_e&&(i.activeTexture(_e),he=_e),i.bindTexture(D,de||K[D]),Ce.type=D,Ce.texture=de)}function C(){let D=Me[he];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function N(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function re(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pe(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ie(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function le(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(D){je.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),je.copy(D))}function He(D){at.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),at.copy(D))}function Fe(D,de){let _e=l.get(de);_e===void 0&&(_e=new WeakMap,l.set(de,_e));let Ce=_e.get(D);Ce===void 0&&(Ce=i.getUniformBlockIndex(de,D.name),_e.set(D,Ce))}function be(D,de){let Ce=l.get(de).get(D);c.get(de)!==Ce&&(i.uniformBlockBinding(de,Ce,D.__bindingPointIndex),c.set(de,Ce))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},he=null,Me={},f={},d=new WeakMap,h=[],x=null,g=!1,m=null,p=null,S=null,_=null,y=null,T=null,A=null,E=new ze(0,0,0),R=0,b=!1,v=null,P=null,U=null,O=null,B=null,je.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:z,disable:se,bindFramebuffer:ye,drawBuffers:ve,useProgram:qe,setBlending:te,setMaterial:Q,setFlipSided:$,setCullFace:j,setLineWidth:xe,setPolygonOffset:oe,setScissorTest:ge,activeTexture:Xe,bindTexture:Ge,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:N,texImage2D:Ie,texImage3D:le,updateUBOMapping:Fe,uniformBlockBinding:be,texStorage2D:pe,texStorage3D:Pe,texSubImage2D:Y,texSubImage3D:re,compressedTexSubImage2D:Z,compressedTexSubImage3D:Ue,scissor:Te,viewport:He,reset:Je}}function kg(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,M){return h?new OffscreenCanvas(C,M):ws("canvas")}function g(C,M,N){let Y=1,re=Ge(C);if((re.width>N||re.height>N)&&(Y=N/Math.max(re.width,re.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Z=Math.floor(Y*re.width),Ue=Math.floor(Y*re.height);f===void 0&&(f=x(Z,Ue));let pe=M?x(Z,Ue):f;return pe.width=Z,pe.height=Ue,pe.getContext("2d").drawImage(C,0,0,Z,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+Z+"x"+Ue+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(C,M,N,Y,re=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=M;if(M===i.RED&&(N===i.FLOAT&&(Z=i.R32F),N===i.HALF_FLOAT&&(Z=i.R16F),N===i.UNSIGNED_BYTE&&(Z=i.R8)),M===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.R8UI),N===i.UNSIGNED_SHORT&&(Z=i.R16UI),N===i.UNSIGNED_INT&&(Z=i.R32UI),N===i.BYTE&&(Z=i.R8I),N===i.SHORT&&(Z=i.R16I),N===i.INT&&(Z=i.R32I)),M===i.RG&&(N===i.FLOAT&&(Z=i.RG32F),N===i.HALF_FLOAT&&(Z=i.RG16F),N===i.UNSIGNED_BYTE&&(Z=i.RG8)),M===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RG8UI),N===i.UNSIGNED_SHORT&&(Z=i.RG16UI),N===i.UNSIGNED_INT&&(Z=i.RG32UI),N===i.BYTE&&(Z=i.RG8I),N===i.SHORT&&(Z=i.RG16I),N===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),N===i.UNSIGNED_INT&&(Z=i.RGB32UI),N===i.BYTE&&(Z=i.RGB8I),N===i.SHORT&&(Z=i.RGB16I),N===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),N===i.UNSIGNED_INT&&(Z=i.RGBA32UI),N===i.BYTE&&(Z=i.RGBA8I),N===i.SHORT&&(Z=i.RGBA16I),N===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&(N===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),M===i.RGBA){let Ue=re?Ss:nt.getTransfer(Y);N===i.FLOAT&&(Z=i.RGBA32F),N===i.HALF_FLOAT&&(Z=i.RGBA16F),N===i.UNSIGNED_BYTE&&(Z=Ue===ut?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(C,M){let N;return C?M===null||M===Ni||M===Zr?N=i.DEPTH24_STENCIL8:M===kn?N=i.DEPTH32F_STENCIL8:M===Xr&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ni||M===Zr?N=i.DEPTH_COMPONENT24:M===kn?N=i.DEPTH_COMPONENT32F:M===Xr&&(N=i.DEPTH_COMPONENT16),N}function T(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==fn&&C.minFilter!==Fn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function A(C){let M=C.target;M.removeEventListener("dispose",A),R(M),M.isVideoTexture&&u.delete(M)}function E(C){let M=C.target;M.removeEventListener("dispose",E),v(M)}function R(C){let M=n.get(C);if(M.__webglInit===void 0)return;let N=C.source,Y=d.get(N);if(Y){let re=Y[M.__cacheKey];re.usedTimes--,re.usedTimes===0&&b(C),Object.keys(Y).length===0&&d.delete(N)}n.remove(C)}function b(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let N=C.source,Y=d.get(N);delete Y[M.__cacheKey],a.memory.textures--}function v(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let re=0;re<M.__webglFramebuffer[Y].length;re++)i.deleteFramebuffer(M.__webglFramebuffer[Y][re]);else i.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)i.deleteFramebuffer(M.__webglFramebuffer[Y]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let N=C.textures;for(let Y=0,re=N.length;Y<re;Y++){let Z=n.get(N[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(N[Y])}n.remove(C)}let P=0;function U(){P=0}function O(){let C=P;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),P+=1,C}function B(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function X(C,M){let N=n.get(C);if(C.isVideoTexture&&ge(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&N.__version!==C.version){let Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(N,C,M);return}}else C.isExternalTexture&&(N.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+M)}function k(C,M){let N=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&N.__version!==C.version){K(N,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+M)}function ne(C,M){let N=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&N.__version!==C.version){K(N,C,M);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+M)}function G(C,M){let N=n.get(C);if(C.version>0&&N.__version!==C.version){z(N,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+M)}let he={[Qa]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},Me={[fn]:i.NEAREST,[bd]:i.NEAREST_MIPMAP_NEAREST,[ra]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[Bo]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},Ae={[Ed]:i.NEVER,[Dd]:i.ALWAYS,[Cd]:i.LESS,[Mf]:i.LEQUAL,[Rd]:i.EQUAL,[Ld]:i.GEQUAL,[Pd]:i.GREATER,[Id]:i.NOTEQUAL};function Be(C,M){if(M.type===kn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Fn||M.magFilter===Bo||M.magFilter===ra||M.magFilter===Fi||M.minFilter===Fn||M.minFilter===Bo||M.minFilter===ra||M.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,he[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,he[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,he[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Me[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Me[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ae[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===fn||M.minFilter!==ra&&M.minFilter!==Fi||M.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function je(C,M){let N=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",A));let Y=M.source,re=d.get(Y);re===void 0&&(re={},d.set(Y,re));let Z=B(M);if(Z!==C.__cacheKey){re[Z]===void 0&&(re[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),re[Z].usedTimes++;let Ue=re[C.__cacheKey];Ue!==void 0&&(re[C.__cacheKey].usedTimes--,Ue.usedTimes===0&&b(M)),C.__cacheKey=Z,C.__webglTexture=re[Z].texture}return N}function at(C,M,N){return Math.floor(Math.floor(C/N)/M)}function tt(C,M,N,Y){let Z=C.updateRanges;if(Z.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,N,Y,M.data);else{Z.sort((le,Te)=>le.start-Te.start);let Ue=0;for(let le=1;le<Z.length;le++){let Te=Z[Ue],He=Z[le],Fe=Te.start+Te.count,be=at(He.start,M.width,4),Je=at(Te.start,M.width,4);He.start<=Fe+1&&be===Je&&at(He.start+He.count-1,M.width,4)===be?Te.count=Math.max(Te.count,He.start+He.count-Te.start):(++Ue,Z[Ue]=He)}Z.length=Ue+1;let pe=i.getParameter(i.UNPACK_ROW_LENGTH),Pe=i.getParameter(i.UNPACK_SKIP_PIXELS),Ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let le=0,Te=Z.length;le<Te;le++){let He=Z[le],Fe=Math.floor(He.start/4),be=Math.ceil(He.count/4),Je=Fe%M.width,D=Math.floor(Fe/M.width),de=be,_e=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),t.texSubImage2D(i.TEXTURE_2D,0,Je,D,de,_e,N,Y,M.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,pe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ie)}}function K(C,M,N){let Y=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=i.TEXTURE_3D);let re=je(C,M),Z=M.source;t.bindTexture(Y,C.__webglTexture,i.TEXTURE0+N);let Ue=n.get(Z);if(Z.version!==Ue.__version||re===!0){t.activeTexture(i.TEXTURE0+N);let pe=nt.getPrimaries(nt.workingColorSpace),Pe=M.colorSpace===hi?null:nt.getPrimaries(M.colorSpace),Ie=M.colorSpace===hi||pe===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let le=g(M.image,!1,r.maxTextureSize);le=Xe(M,le);let Te=s.convert(M.format,M.colorSpace),He=s.convert(M.type),Fe=_(M.internalFormat,Te,He,M.colorSpace,M.isVideoTexture);Be(Y,M);let be,Je=M.mipmaps,D=M.isVideoTexture!==!0,de=Ue.__version===void 0||re===!0,_e=Z.dataReady,Ce=T(M,le);if(M.isDepthTexture)Fe=y(M.format===Jr,M.type),de&&(D?t.texStorage2D(i.TEXTURE_2D,1,Fe,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,Fe,le.width,le.height,0,Te,He,null));else if(M.isDataTexture)if(Je.length>0){D&&de&&t.texStorage2D(i.TEXTURE_2D,Ce,Fe,Je[0].width,Je[0].height);for(let ce=0,ee=Je.length;ce<ee;ce++)be=Je[ce],D?_e&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,be.width,be.height,Te,He,be.data):t.texImage2D(i.TEXTURE_2D,ce,Fe,be.width,be.height,0,Te,He,be.data);M.generateMipmaps=!1}else D?(de&&t.texStorage2D(i.TEXTURE_2D,Ce,Fe,le.width,le.height),_e&&tt(M,le,Te,He)):t.texImage2D(i.TEXTURE_2D,0,Fe,le.width,le.height,0,Te,He,le.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Fe,Je[0].width,Je[0].height,le.depth);for(let ce=0,ee=Je.length;ce<ee;ce++)if(be=Je[ce],M.format!==En)if(Te!==null)if(D){if(_e)if(M.layerUpdates.size>0){let Le=Rf(be.width,be.height,M.format,M.type);for(let Ye of M.layerUpdates){let vt=be.data.subarray(Ye*Le/be.data.BYTES_PER_ELEMENT,(Ye+1)*Le/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Ye,be.width,be.height,1,Te,vt)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,be.width,be.height,le.depth,Te,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Fe,be.width,be.height,le.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,be.width,be.height,le.depth,Te,He,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Fe,be.width,be.height,le.depth,0,Te,He,be.data)}else{D&&de&&t.texStorage2D(i.TEXTURE_2D,Ce,Fe,Je[0].width,Je[0].height);for(let ce=0,ee=Je.length;ce<ee;ce++)be=Je[ce],M.format!==En?Te!==null?D?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,be.width,be.height,Te,be.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Fe,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?_e&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,be.width,be.height,Te,He,be.data):t.texImage2D(i.TEXTURE_2D,ce,Fe,be.width,be.height,0,Te,He,be.data)}else if(M.isDataArrayTexture)if(D){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Fe,le.width,le.height,le.depth),_e)if(M.layerUpdates.size>0){let ce=Rf(le.width,le.height,M.format,M.type);for(let ee of M.layerUpdates){let Le=le.data.subarray(ee*ce/le.data.BYTES_PER_ELEMENT,(ee+1)*ce/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,le.width,le.height,1,Te,He,Le)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Te,He,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,le.width,le.height,le.depth,0,Te,He,le.data);else if(M.isData3DTexture)D?(de&&t.texStorage3D(i.TEXTURE_3D,Ce,Fe,le.width,le.height,le.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Te,He,le.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,le.width,le.height,le.depth,0,Te,He,le.data);else if(M.isFramebufferTexture){if(de)if(D)t.texStorage2D(i.TEXTURE_2D,Ce,Fe,le.width,le.height);else{let ce=le.width,ee=le.height;for(let Le=0;Le<Ce;Le++)t.texImage2D(i.TEXTURE_2D,Le,Fe,ce,ee,0,Te,He,null),ce>>=1,ee>>=1}}else if(Je.length>0){if(D&&de){let ce=Ge(Je[0]);t.texStorage2D(i.TEXTURE_2D,Ce,Fe,ce.width,ce.height)}for(let ce=0,ee=Je.length;ce<ee;ce++)be=Je[ce],D?_e&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Te,He,be):t.texImage2D(i.TEXTURE_2D,ce,Fe,Te,He,be);M.generateMipmaps=!1}else if(D){if(de){let ce=Ge(le);t.texStorage2D(i.TEXTURE_2D,Ce,Fe,ce.width,ce.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,He,le)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Te,He,le);m(M)&&p(Y),Ue.__version=Z.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function z(C,M,N){if(M.image.length!==6)return;let Y=je(C,M),re=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+N);let Z=n.get(re);if(re.version!==Z.__version||Y===!0){t.activeTexture(i.TEXTURE0+N);let Ue=nt.getPrimaries(nt.workingColorSpace),pe=M.colorSpace===hi?null:nt.getPrimaries(M.colorSpace),Pe=M.colorSpace===hi||Ue===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Ie=M.isCompressedTexture||M.image[0].isCompressedTexture,le=M.image[0]&&M.image[0].isDataTexture,Te=[];for(let ee=0;ee<6;ee++)!Ie&&!le?Te[ee]=g(M.image[ee],!0,r.maxCubemapSize):Te[ee]=le?M.image[ee].image:M.image[ee],Te[ee]=Xe(M,Te[ee]);let He=Te[0],Fe=s.convert(M.format,M.colorSpace),be=s.convert(M.type),Je=_(M.internalFormat,Fe,be,M.colorSpace),D=M.isVideoTexture!==!0,de=Z.__version===void 0||Y===!0,_e=re.dataReady,Ce=T(M,He);Be(i.TEXTURE_CUBE_MAP,M);let ce;if(Ie){D&&de&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Je,He.width,He.height);for(let ee=0;ee<6;ee++){ce=Te[ee].mipmaps;for(let Le=0;Le<ce.length;Le++){let Ye=ce[Le];M.format!==En?Fe!==null?D?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Le,0,0,Ye.width,Ye.height,Fe,Ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Le,Je,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Le,0,0,Ye.width,Ye.height,Fe,be,Ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Le,Je,Ye.width,Ye.height,0,Fe,be,Ye.data)}}}else{if(ce=M.mipmaps,D&&de){ce.length>0&&Ce++;let ee=Ge(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,Je,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(le){D?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Te[ee].width,Te[ee].height,Fe,be,Te[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Je,Te[ee].width,Te[ee].height,0,Fe,be,Te[ee].data);for(let Le=0;Le<ce.length;Le++){let vt=ce[Le].image[ee].image;D?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Le+1,0,0,vt.width,vt.height,Fe,be,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Le+1,Je,vt.width,vt.height,0,Fe,be,vt.data)}}else{D?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Fe,be,Te[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,Je,Fe,be,Te[ee]);for(let Le=0;Le<ce.length;Le++){let Ye=ce[Le];D?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Le+1,0,0,Fe,be,Ye.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Le+1,Je,Fe,be,Ye.image[ee])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),Z.__version=re.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function se(C,M,N,Y,re,Z){let Ue=s.convert(N.format,N.colorSpace),pe=s.convert(N.type),Pe=_(N.internalFormat,Ue,pe,N.colorSpace),Ie=n.get(M),le=n.get(N);if(le.__renderTarget=M,!Ie.__hasExternalTextures){let Te=Math.max(1,M.width>>Z),He=Math.max(1,M.height>>Z);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,Z,Pe,Te,He,M.depth,0,Ue,pe,null):t.texImage2D(re,Z,Pe,Te,He,0,Ue,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,re,le.__webglTexture,0,xe(M)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,re,le.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(C,M,N){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let Y=M.depthTexture,re=Y&&Y.isDepthTexture?Y.type:null,Z=y(M.stencilBuffer,re),Ue=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=xe(M);oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,Z,M.width,M.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,C)}else{let Y=M.textures;for(let re=0;re<Y.length;re++){let Z=Y[re],Ue=s.convert(Z.format,Z.colorSpace),pe=s.convert(Z.type),Pe=_(Z.internalFormat,Ue,pe,Z.colorSpace),Ie=xe(M);N&&oe(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,Pe,M.width,M.height):oe(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,Pe,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);let re=Y.__webglTexture,Z=xe(M);if(M.depthTexture.format===Lr)oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(M.depthTexture.format===Jr)oe(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function qe(C){let M=n.get(C),N=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){let re=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",re)};Y.addEventListener("dispose",re),M.__depthDisposeCallback=re}M.__boundDepthTexture=Y}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");let Y=C.texture.mipmaps;Y&&Y.length>0?ve(M.__webglFramebuffer[0],C):ve(M.__webglFramebuffer,C)}else if(N){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=i.createRenderbuffer(),ye(M.__webglDepthbuffer[Y],C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Z)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ye(M.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,Z)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(C,M,N){let Y=n.get(C);M!==void 0&&se(Y.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&qe(C)}function I(C){let M=C.texture,N=n.get(C),Y=n.get(M);C.addEventListener("dispose",E);let re=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Ue=re.length>1;if(Ue||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=M.version,a.memory.textures++),Z){N.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer[pe]=[];for(let Pe=0;Pe<M.mipmaps.length;Pe++)N.__webglFramebuffer[pe][Pe]=i.createFramebuffer()}else N.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer=[];for(let pe=0;pe<M.mipmaps.length;pe++)N.__webglFramebuffer[pe]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let pe=0,Pe=re.length;pe<Pe;pe++){let Ie=n.get(re[pe]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&oe(C)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let pe=0;pe<re.length;pe++){let Pe=re[pe];N.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[pe]);let Ie=s.convert(Pe.format,Pe.colorSpace),le=s.convert(Pe.type),Te=_(Pe.internalFormat,Ie,le,Pe.colorSpace,C.isXRRenderTarget===!0),He=xe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,Te,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,N.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(N.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Be(i.TEXTURE_CUBE_MAP,M);for(let pe=0;pe<6;pe++)if(M.mipmaps&&M.mipmaps.length>0)for(let Pe=0;Pe<M.mipmaps.length;Pe++)se(N.__webglFramebuffer[pe][Pe],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Pe);else se(N.__webglFramebuffer[pe],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let pe=0,Pe=re.length;pe<Pe;pe++){let Ie=re[pe],le=n.get(Ie),Te=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Te=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,le.__webglTexture),Be(Te,Ie),se(N.__webglFramebuffer,C,Ie,i.COLOR_ATTACHMENT0+pe,Te,0),m(Ie)&&p(Te)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,Y.__webglTexture),Be(pe,M),M.mipmaps&&M.mipmaps.length>0)for(let Pe=0;Pe<M.mipmaps.length;Pe++)se(N.__webglFramebuffer[Pe],C,M,i.COLOR_ATTACHMENT0,pe,Pe);else se(N.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,pe,0);m(M)&&p(pe),t.unbindTexture()}C.depthBuffer&&qe(C)}function te(C){let M=C.textures;for(let N=0,Y=M.length;N<Y;N++){let re=M[N];if(m(re)){let Z=S(C),Ue=n.get(re).__webglTexture;t.bindTexture(Z,Ue),p(Z),t.unbindTexture()}}}let Q=[],$=[];function j(C){if(C.samples>0){if(oe(C)===!1){let M=C.textures,N=C.width,Y=C.height,re=i.COLOR_BUFFER_BIT,Z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(C),pe=M.length>1;if(pe)for(let Ie=0;Ie<M.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Pe=C.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ie=0;Ie<M.length;Ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ie]);let le=n.get(M[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,N,Y,0,0,N,Y,re,i.NEAREST),c===!0&&(Q.length=0,$.length=0,Q.push(i.COLOR_ATTACHMENT0+Ie),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Q.push(Z),$.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Ie=0;Ie<M.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ie]);let le=n.get(M[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function xe(C){return Math.min(r.maxSamples,C.samples)}function oe(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ge(C){let M=a.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function Xe(C,M){let N=C.colorSpace,Y=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||N!==Qi&&N!==hi&&(nt.getTransfer(N)===ut?(Y!==En||re!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),M}function Ge(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=k,this.setTexture3D=ne,this.setTextureCube=G,this.rebindTextures=ot,this.setupRenderTarget=I,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=oe}function zg(i,e){function t(n,r=hi){let s,a=nt.getTransfer(r);if(n===Bn)return i.UNSIGNED_BYTE;if(n===zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pf)return i.BYTE;if(n===mf)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===ko)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Yr)return i.HALF_FLOAT;if(n===_f)return i.ALPHA;if(n===yf)return i.RGB;if(n===En)return i.RGBA;if(n===Lr)return i.DEPTH_COMPONENT;if(n===Jr)return i.DEPTH_STENCIL;if(n===Vo)return i.RED;if(n===Go)return i.RED_INTEGER;if(n===vf)return i.RG;if(n===Wo)return i.RG_INTEGER;if(n===Xo)return i.RGBA_INTEGER;if(n===sa||n===aa||n===oa||n===la)if(a===ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Zo||n===Jo||n===Ko)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Yo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===jo||n===Qo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===$o||n===jo)return a===ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qo)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===al||n===ol||n===ll||n===cl||n===fl||n===ul||n===dl||n===hl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===el)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===il)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ol)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ul)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hl)return a===ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pl||n===ml||n===xl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===pl)return a===ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gl||n===_l||n===yl||n===vl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===gl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===_l)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Zr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Hf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ns(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gn({vertexShader:Hg,fragmentShader:Vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vf=class extends Xn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,x=null,g=typeof XRWebGLBinding<"u",m=new Hf,p={},S=t.getContextAttributes(),_=null,y=null,T=[],A=[],E=new ue,R=null,b=new zt;b.viewport=new bt;let v=new zt;v.viewport=new bt;let P=[b,v],U=new Eo,O=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let z=T[K];return z===void 0&&(z=new Fr,T[K]=z),z.getTargetRaySpace()},this.getControllerGrip=function(K){let z=T[K];return z===void 0&&(z=new Fr,T[K]=z),z.getGripSpace()},this.getHand=function(K){let z=T[K];return z===void 0&&(z=new Fr,T[K]=z),z.getHandSpace()};function X(K){let z=A.indexOf(K.inputSource);if(z===-1)return;let se=T[z];se!==void 0&&(se.update(K.inputSource,K.frame,l||a),se.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",ne);for(let K=0;K<T.length;K++){let z=A[K];z!==null&&(A[K]=null,T[K].disconnect(z))}O=null,B=null,m.reset();for(let K in p)delete p[K];e.setRenderTarget(_),h=null,d=null,f=null,r=null,y=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",k),r.addEventListener("inputsourceschange",ne),S.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ye=null,ve=null;S.depth&&(ve=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=S.stencil?Jr:Lr,ye=S.stencil?Zr:Ni);let qe={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(qe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new wn(d.textureWidth,d.textureHeight,{format:En,type:Bn,depthTexture:new Fs(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new wn(h.framebufferWidth,h.framebufferHeight,{format:En,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),tt.setContext(r),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ne(K){for(let z=0;z<K.removed.length;z++){let se=K.removed[z],ye=A.indexOf(se);ye>=0&&(A[ye]=null,T[ye].disconnect(se))}for(let z=0;z<K.added.length;z++){let se=K.added[z],ye=A.indexOf(se);if(ye===-1){for(let qe=0;qe<T.length;qe++)if(qe>=A.length){A.push(se),ye=qe;break}else if(A[qe]===null){A[qe]=se,ye=qe;break}if(ye===-1)break}let ve=T[ye];ve&&ve.connect(se)}}let G=new L,he=new L;function Me(K,z,se){G.setFromMatrixPosition(z.matrixWorld),he.setFromMatrixPosition(se.matrixWorld);let ye=G.distanceTo(he),ve=z.projectionMatrix.elements,qe=se.projectionMatrix.elements,ot=ve[14]/(ve[10]-1),I=ve[14]/(ve[10]+1),te=(ve[9]+1)/ve[5],Q=(ve[9]-1)/ve[5],$=(ve[8]-1)/ve[0],j=(qe[8]+1)/qe[0],xe=ot*$,oe=ot*j,ge=ye/(-$+j),Xe=ge*-$;if(z.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Xe),K.translateZ(ge),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ve[10]===-1)K.projectionMatrix.copy(z.projectionMatrix),K.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let Ge=ot+ge,C=I+ge,M=xe-Xe,N=oe+(ye-Xe),Y=te*I/C*Ge,re=Q*I/C*Ge;K.projectionMatrix.makePerspective(M,N,Y,re,Ge,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Ae(K,z){z===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(z.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let z=K.near,se=K.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(se=m.depthFar)),U.near=v.near=b.near=z,U.far=v.far=b.far=se,(O!==U.near||B!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,B=U.far),U.layers.mask=K.layers.mask|6,b.layers.mask=U.layers.mask&3,v.layers.mask=U.layers.mask&5;let ye=K.parent,ve=U.cameras;Ae(U,ye);for(let qe=0;qe<ve.length;qe++)Ae(ve[qe],ye);ve.length===2?Me(U,b,v):U.projectionMatrix.copy(b.projectionMatrix),Be(K,U,ye)};function Be(K,z,se){se===null?K.matrix.copy(z.matrixWorld):(K.matrix.copy(se.matrixWorld),K.matrix.invert(),K.matrix.multiply(z.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(z.projectionMatrix),K.projectionMatrixInverse.copy(z.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Dr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(K){return p[K]};let je=null;function at(K,z){if(u=z.getViewerPose(l||a),x=z,u!==null){let se=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let ye=!1;se.length!==U.cameras.length&&(U.cameras.length=0,ye=!0);for(let I=0;I<se.length;I++){let te=se[I],Q=null;if(h!==null)Q=h.getViewport(te);else{let j=f.getViewSubImage(d,te);Q=j.viewport,I===0&&(e.setRenderTargetTextures(y,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(y))}let $=P[I];$===void 0&&($=new zt,$.layers.enable(I),$.viewport=new bt,P[I]=$),$.matrix.fromArray(te.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(te.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Q.x,Q.y,Q.width,Q.height),I===0&&(U.matrix.copy($.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ye===!0&&U.cameras.push($)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){f=n.getBinding();let I=f.getDepthInformation(se[0]);I&&I.isValid&&I.texture&&m.init(I,r.renderState)}if(ve&&ve.includes("camera-access")&&g){e.state.unbindTexture(),f=n.getBinding();for(let I=0;I<se.length;I++){let te=se[I].camera;if(te){let Q=p[te];Q||(Q=new Ns,p[te]=Q);let $=f.getCameraImage(te);Q.sourceTexture=$}}}}for(let se=0;se<T.length;se++){let ye=A[se],ve=T[se];ye!==null&&ve!==void 0&&ve.update(ye,z,l||a)}je&&je(K,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),x=null}let tt=new dh;tt.setAnimationLoop(at),this.setAnimationLoop=function(K){je=K},this.dispose=function(){}}},ur=new rn,Gg=new et;function Wg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Tf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),x(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,S,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),_=S.envMap,y=S.envMapRotation;_&&(m.envMap.value=_,ur.copy(y),ur.x*=-1,ur.y*=-1,ur.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),m.envMapRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(ur)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Xg(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,_){let y=_.program;n.uniformBlockBinding(S,y)}function l(S,_){let y=r[S.id];y===void 0&&(x(S),y=u(S),r[S.id]=y,S.addEventListener("dispose",m));let T=_.program;n.updateUBOMapping(S,T);let A=e.render.frame;s[S.id]!==A&&(d(S),s[S.id]=A)}function u(S){let _=f();S.__bindingPointIndex=_;let y=i.createBuffer(),T=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){let _=r[S.id],y=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,E=y.length;A<E;A++){let R=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,v=R.length;b<v;b++){let P=R[b];if(h(P,A,b,T)===!0){let U=P.__offset,O=Array.isArray(P.value)?P.value:[P.value],B=0;for(let X=0;X<O.length;X++){let k=O[X],ne=g(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,U+B,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,B),B+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,_,y,T){let A=S.value,E=_+"_"+y;if(T[E]===void 0)return typeof A=="number"||typeof A=="boolean"?T[E]=A:T[E]=A.clone(),!0;{let R=T[E];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return T[E]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function x(S){let _=S.uniforms,y=0,T=16;for(let E=0,R=_.length;E<R;E++){let b=Array.isArray(_[E])?_[E]:[_[E]];for(let v=0,P=b.length;v<P;v++){let U=b[v],O=Array.isArray(U.value)?U.value:[U.value];for(let B=0,X=O.length;B<X;B++){let k=O[B],ne=g(k),G=y%T,he=G%ne.boundary,Me=G+he;y+=he,Me!==0&&T-Me<ne.storage&&(y+=T-Me),U.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=ne.storage}}}let A=y%T;return A>0&&(y+=T-A),S.__size=y,S.__cache={},this}function g(S){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function m(S){let _=S.target;_.removeEventListener("dispose",m);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let S in r)i.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Al=class{constructor(e={}){let{canvas:t=Ud(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,S=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=tn;let A=0,E=0,R=null,b=-1,v=null,P=new bt,U=new bt,O=null,B=new ze(0),X=0,k=t.width,ne=t.height,G=1,he=null,Me=null,Ae=new bt(0,0,k,ne),Be=new bt(0,0,k,ne),je=!1,at=new Nr,tt=!1,K=!1,z=new et,se=new L,ye=new bt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function ot(){return R===null?G:1}let I=n;function te(w,q){return t.getContext(w,q)}try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ce,!1),I===null){let q="webgl2";if(I=te(q,w),I===null)throw te(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Q,$,j,xe,oe,ge,Xe,Ge,C,M,N,Y,re,Z,Ue,pe,Pe,Ie,le,Te,He,Fe,be,Je;function D(){Q=new fx(I),Q.init(),Fe=new zg(I,Q),$=new ix(I,Q,e,Fe),j=new Bg(I,Q),$.reversedDepthBuffer&&d&&j.buffers.depth.setReversed(!0),xe=new hx(I),oe=new Ag,ge=new kg(I,Q,j,oe,$,Fe,xe),Xe=new sx(y),Ge=new cx(y),C=new ym(I),be=new tx(I,C),M=new ux(I,C,xe,be),N=new mx(I,M,C,xe),le=new px(I,$,ge),pe=new rx(oe),Y=new Tg(y,Xe,Ge,Q,$,be,pe),re=new Wg(y,oe),Z=new Cg,Ue=new Ug(Q),Ie=new ex(y,Xe,Ge,j,N,h,c),Pe=new Ng(y,N,$),Je=new Xg(I,xe,$,j),Te=new nx(I,Q,xe),He=new dx(I,Q,xe),xe.programs=Y.programs,y.capabilities=$,y.extensions=Q,y.properties=oe,y.renderLists=Z,y.shadowMap=Pe,y.state=j,y.info=xe}D();let de=new Vf(y,I);this.xr=de,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=Q.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Q.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(k,ne,!1))},this.getSize=function(w){return w.set(k,ne)},this.setSize=function(w,q,H=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,ne=q,t.width=Math.floor(w*G),t.height=Math.floor(q*G),H===!0&&(t.style.width=w+"px",t.style.height=q+"px"),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(k*G,ne*G).floor()},this.setDrawingBufferSize=function(w,q,H){k=w,ne=q,G=H,t.width=Math.floor(w*H),t.height=Math.floor(q*H),this.setViewport(0,0,w,q)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(Ae)},this.setViewport=function(w,q,H,V){w.isVector4?Ae.set(w.x,w.y,w.z,w.w):Ae.set(w,q,H,V),j.viewport(P.copy(Ae).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(Be)},this.setScissor=function(w,q,H,V){w.isVector4?Be.set(w.x,w.y,w.z,w.w):Be.set(w,q,H,V),j.scissor(U.copy(Be).multiplyScalar(G).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(w){j.setScissorTest(je=w)},this.setOpaqueSort=function(w){he=w},this.setTransparentSort=function(w){Me=w},this.getClearColor=function(w){return w.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(w=!0,q=!0,H=!0){let V=0;if(w){let F=!1;if(R!==null){let fe=R.texture.format;F=fe===Xo||fe===Wo||fe===Go}if(F){let fe=R.texture.type,we=fe===Bn||fe===Ni||fe===Xr||fe===Zr||fe===zo||fe===Ho,Re=Ie.getClearColor(),Ee=Ie.getClearAlpha(),ke=Re.r,Ve=Re.g,Ne=Re.b;we?(x[0]=ke,x[1]=Ve,x[2]=Ne,x[3]=Ee,I.clearBufferuiv(I.COLOR,0,x)):(g[0]=ke,g[1]=Ve,g[2]=Ne,g[3]=Ee,I.clearBufferiv(I.COLOR,0,g))}else V|=I.COLOR_BUFFER_BIT}q&&(V|=I.DEPTH_BUFFER_BIT),H&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Ie.dispose(),Z.dispose(),Ue.dispose(),oe.dispose(),Xe.dispose(),Ge.dispose(),N.dispose(),be.dispose(),Je.dispose(),Y.dispose(),de.dispose(),de.removeEventListener("sessionstart",Vn),de.removeEventListener("sessionend",iu),Gi.stop()};function _e(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=xe.autoReset,q=Pe.enabled,H=Pe.autoUpdate,V=Pe.needsUpdate,F=Pe.type;D(),xe.autoReset=w,Pe.enabled=q,Pe.autoUpdate=H,Pe.needsUpdate=V,Pe.type=F}function ce(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ee(w){let q=w.target;q.removeEventListener("dispose",ee),Le(q)}function Le(w){Ye(w),oe.remove(w)}function Ye(w){let q=oe.get(w).programs;q!==void 0&&(q.forEach(function(H){Y.releaseProgram(H)}),w.isShaderMaterial&&Y.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,H,V,F,fe){q===null&&(q=ve);let we=F.isMesh&&F.matrixWorld.determinant()<0,Re=Vh(w,q,H,V,F);j.setMaterial(V,we);let Ee=H.index,ke=1;if(V.wireframe===!0){if(Ee=M.getWireframeAttribute(H),Ee===void 0)return;ke=2}let Ve=H.drawRange,Ne=H.attributes.position,Qe=Ve.start*ke,pt=(Ve.start+Ve.count)*ke;fe!==null&&(Qe=Math.max(Qe,fe.start*ke),pt=Math.min(pt,(fe.start+fe.count)*ke)),Ee!==null?(Qe=Math.max(Qe,0),pt=Math.min(pt,Ee.count)):Ne!=null&&(Qe=Math.max(Qe,0),pt=Math.min(pt,Ne.count));let Rt=pt-Qe;if(Rt<0||Rt===1/0)return;be.setup(F,V,Re,H,Ee);let Mt,gt=Te;if(Ee!==null&&(Mt=C.get(Ee),gt=He,gt.setIndex(Mt)),F.isMesh)V.wireframe===!0?(j.setLineWidth(V.wireframeLinewidth*ot()),gt.setMode(I.LINES)):gt.setMode(I.TRIANGLES);else if(F.isLine){let Oe=V.linewidth;Oe===void 0&&(Oe=1),j.setLineWidth(Oe*ot()),F.isLineSegments?gt.setMode(I.LINES):F.isLineLoop?gt.setMode(I.LINE_LOOP):gt.setMode(I.LINE_STRIP)}else F.isPoints?gt.setMode(I.POINTS):F.isSprite&&gt.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ur("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),gt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))gt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Oe=F._multiDrawStarts,wt=F._multiDrawCounts,rt=F._multiDrawCount,hn=Ee?C.get(Ee).bytesPerElement:1,xr=oe.get(V).currentProgram.getUniforms();for(let pn=0;pn<rt;pn++)xr.setValue(I,"_gl_DrawID",pn),gt.render(Oe[pn]/hn,wt[pn])}else if(F.isInstancedMesh)gt.renderInstances(Qe,Rt,F.count);else if(H.isInstancedBufferGeometry){let Oe=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,wt=Math.min(H.instanceCount,Oe);gt.renderInstances(Qe,Rt,wt)}else gt.render(Qe,Rt)};function vt(w,q,H){w.transparent===!0&&w.side===An&&w.forceSinglePass===!1?(w.side=Xt,w.needsUpdate=!0,ya(w,q,H),w.side=li,w.needsUpdate=!0,ya(w,q,H),w.side=An):ya(w,q,H)}this.compile=function(w,q,H=null){H===null&&(H=w),p=Ue.get(H),p.init(q),_.push(p),H.traverseVisible(function(F){F.isLight&&F.layers.test(q.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),w!==H&&w.traverseVisible(function(F){F.isLight&&F.layers.test(q.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let V=new Set;return w.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let fe=F.material;if(fe)if(Array.isArray(fe))for(let we=0;we<fe.length;we++){let Re=fe[we];vt(Re,H,F),V.add(Re)}else vt(fe,H,F),V.add(fe)}),p=_.pop(),V},this.compileAsync=function(w,q,H=null){let V=this.compile(w,q,H);return new Promise(F=>{function fe(){if(V.forEach(function(we){oe.get(we).currentProgram.isReady()&&V.delete(we)}),V.size===0){F(w);return}setTimeout(fe,10)}Q.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let ct=null;function ei(w){ct&&ct(w)}function Vn(){Gi.stop()}function iu(){Gi.start()}let Gi=new dh;Gi.setAnimationLoop(ei),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(w){ct=w,de.setAnimationLoop(w),w===null?Gi.stop():Gi.start()},de.addEventListener("sessionstart",Vn),de.addEventListener("sessionend",iu),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(q),q=de.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,q,R),p=Ue.get(w,_.length),p.init(q),_.push(p),z.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),at.setFromProjectionMatrix(z,qn,q.reversedDepth),K=this.localClippingEnabled,tt=pe.init(this.clippingPlanes,K),m=Z.get(w,S.length),m.init(),S.push(m),de.enabled===!0&&de.isPresenting===!0){let fe=y.xr.getDepthSensingMesh();fe!==null&&Wl(fe,q,-1/0,y.sortObjects)}Wl(w,q,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(he,Me),qe=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,qe&&Ie.addToRenderList(m,w),this.info.render.frame++,tt===!0&&pe.beginShadows();let H=p.state.shadowsArray;Pe.render(H,w,q),tt===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,F=m.transmissive;if(p.setupLights(),q.isArrayCamera){let fe=q.cameras;if(F.length>0)for(let we=0,Re=fe.length;we<Re;we++){let Ee=fe[we];su(V,F,w,Ee)}qe&&Ie.render(w);for(let we=0,Re=fe.length;we<Re;we++){let Ee=fe[we];ru(m,w,Ee,Ee.viewport)}}else F.length>0&&su(V,F,w,q),qe&&Ie.render(w),ru(m,w,q);R!==null&&E===0&&(ge.updateMultisampleRenderTarget(R),ge.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(y,w,q),be.resetDefaultState(),b=-1,v=null,_.pop(),_.length>0?(p=_[_.length-1],tt===!0&&pe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Wl(w,q,H,V){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||at.intersectsSprite(w)){V&&ye.setFromMatrixPosition(w.matrixWorld).applyMatrix4(z);let we=N.update(w),Re=w.material;Re.visible&&m.push(w,we,Re,H,ye.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||at.intersectsObject(w))){let we=N.update(w),Re=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ye.copy(w.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),ye.copy(we.boundingSphere.center)),ye.applyMatrix4(w.matrixWorld).applyMatrix4(z)),Array.isArray(Re)){let Ee=we.groups;for(let ke=0,Ve=Ee.length;ke<Ve;ke++){let Ne=Ee[ke],Qe=Re[Ne.materialIndex];Qe&&Qe.visible&&m.push(w,we,Qe,H,ye.z,Ne)}}else Re.visible&&m.push(w,we,Re,H,ye.z,null)}}let fe=w.children;for(let we=0,Re=fe.length;we<Re;we++)Wl(fe[we],q,H,V)}function ru(w,q,H,V){let F=w.opaque,fe=w.transmissive,we=w.transparent;p.setupLightsView(H),tt===!0&&pe.setGlobalState(y.clippingPlanes,H),V&&j.viewport(P.copy(V)),F.length>0&&_a(F,q,H),fe.length>0&&_a(fe,q,H),we.length>0&&_a(we,q,H),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function su(w,q,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new wn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Yr:Bn,minFilter:Fi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let fe=p.state.transmissionRenderTarget[V.id],we=V.viewport||P;fe.setSize(we.z*y.transmissionResolutionScale,we.w*y.transmissionResolutionScale);let Re=y.getRenderTarget(),Ee=y.getActiveCubeFace(),ke=y.getActiveMipmapLevel();y.setRenderTarget(fe),y.getClearColor(B),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),qe&&Ie.render(H);let Ve=y.toneMapping;y.toneMapping=di;let Ne=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),tt===!0&&pe.setGlobalState(y.clippingPlanes,V),_a(w,H,V),ge.updateMultisampleRenderTarget(fe),ge.updateRenderTargetMipmap(fe),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let pt=0,Rt=q.length;pt<Rt;pt++){let Mt=q[pt],gt=Mt.object,Oe=Mt.geometry,wt=Mt.material,rt=Mt.group;if(wt.side===An&&gt.layers.test(V.layers)){let hn=wt.side;wt.side=Xt,wt.needsUpdate=!0,au(gt,H,V,Oe,wt,rt),wt.side=hn,wt.needsUpdate=!0,Qe=!0}}Qe===!0&&(ge.updateMultisampleRenderTarget(fe),ge.updateRenderTargetMipmap(fe))}y.setRenderTarget(Re,Ee,ke),y.setClearColor(B,X),Ne!==void 0&&(V.viewport=Ne),y.toneMapping=Ve}function _a(w,q,H){let V=q.isScene===!0?q.overrideMaterial:null;for(let F=0,fe=w.length;F<fe;F++){let we=w[F],Re=we.object,Ee=we.geometry,ke=we.group,Ve=we.material;Ve.allowOverride===!0&&V!==null&&(Ve=V),Re.layers.test(H.layers)&&au(Re,q,H,Ee,Ve,ke)}}function au(w,q,H,V,F,fe){w.onBeforeRender(y,q,H,V,F,fe),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(y,q,H,V,w,fe),F.transparent===!0&&F.side===An&&F.forceSinglePass===!1?(F.side=Xt,F.needsUpdate=!0,y.renderBufferDirect(H,q,V,F,w,fe),F.side=li,F.needsUpdate=!0,y.renderBufferDirect(H,q,V,F,w,fe),F.side=An):y.renderBufferDirect(H,q,V,F,w,fe),w.onAfterRender(y,q,H,V,F,fe)}function ya(w,q,H){q.isScene!==!0&&(q=ve);let V=oe.get(w),F=p.state.lights,fe=p.state.shadowsArray,we=F.state.version,Re=Y.getParameters(w,F.state,fe,q,H),Ee=Y.getProgramCacheKey(Re),ke=V.programs;V.environment=w.isMeshStandardMaterial?q.environment:null,V.fog=q.fog,V.envMap=(w.isMeshStandardMaterial?Ge:Xe).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",ee),ke=new Map,V.programs=ke);let Ve=ke.get(Ee);if(Ve!==void 0){if(V.currentProgram===Ve&&V.lightsStateVersion===we)return lu(w,Re),Ve}else Re.uniforms=Y.getUniforms(w),w.onBeforeCompile(Re,y),Ve=Y.acquireProgram(Re,Ee),ke.set(Ee,Ve),V.uniforms=Re.uniforms;let Ne=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ne.clippingPlanes=pe.uniform),lu(w,Re),V.needsLights=Wh(w),V.lightsStateVersion=we,V.needsLights&&(Ne.ambientLightColor.value=F.state.ambient,Ne.lightProbe.value=F.state.probe,Ne.directionalLights.value=F.state.directional,Ne.directionalLightShadows.value=F.state.directionalShadow,Ne.spotLights.value=F.state.spot,Ne.spotLightShadows.value=F.state.spotShadow,Ne.rectAreaLights.value=F.state.rectArea,Ne.ltc_1.value=F.state.rectAreaLTC1,Ne.ltc_2.value=F.state.rectAreaLTC2,Ne.pointLights.value=F.state.point,Ne.pointLightShadows.value=F.state.pointShadow,Ne.hemisphereLights.value=F.state.hemi,Ne.directionalShadowMap.value=F.state.directionalShadowMap,Ne.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ne.spotShadowMap.value=F.state.spotShadowMap,Ne.spotLightMatrix.value=F.state.spotLightMatrix,Ne.spotLightMap.value=F.state.spotLightMap,Ne.pointShadowMap.value=F.state.pointShadowMap,Ne.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=Ve,V.uniformsList=null,Ve}function ou(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=jr.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function lu(w,q){let H=oe.get(w);H.outputColorSpace=q.outputColorSpace,H.batching=q.batching,H.batchingColor=q.batchingColor,H.instancing=q.instancing,H.instancingColor=q.instancingColor,H.instancingMorph=q.instancingMorph,H.skinning=q.skinning,H.morphTargets=q.morphTargets,H.morphNormals=q.morphNormals,H.morphColors=q.morphColors,H.morphTargetsCount=q.morphTargetsCount,H.numClippingPlanes=q.numClippingPlanes,H.numIntersection=q.numClipIntersection,H.vertexAlphas=q.vertexAlphas,H.vertexTangents=q.vertexTangents,H.toneMapping=q.toneMapping}function Vh(w,q,H,V,F){q.isScene!==!0&&(q=ve),ge.resetTextureUnits();let fe=q.fog,we=V.isMeshStandardMaterial?q.environment:null,Re=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Qi,Ee=(V.isMeshStandardMaterial?Ge:Xe).get(V.envMap||we),ke=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ve=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ne=!!H.morphAttributes.position,Qe=!!H.morphAttributes.normal,pt=!!H.morphAttributes.color,Rt=di;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Rt=y.toneMapping);let Mt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,gt=Mt!==void 0?Mt.length:0,Oe=oe.get(V),wt=p.state.lights;if(tt===!0&&(K===!0||w!==v)){let Qt=w===v&&V.id===b;pe.setState(V,w,Qt)}let rt=!1;V.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==wt.state.version||Oe.outputColorSpace!==Re||F.isBatchedMesh&&Oe.batching===!1||!F.isBatchedMesh&&Oe.batching===!0||F.isBatchedMesh&&Oe.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Oe.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Oe.instancing===!1||!F.isInstancedMesh&&Oe.instancing===!0||F.isSkinnedMesh&&Oe.skinning===!1||!F.isSkinnedMesh&&Oe.skinning===!0||F.isInstancedMesh&&Oe.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Oe.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Oe.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Oe.instancingMorph===!1&&F.morphTexture!==null||Oe.envMap!==Ee||V.fog===!0&&Oe.fog!==fe||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==pe.numPlanes||Oe.numIntersection!==pe.numIntersection)||Oe.vertexAlphas!==ke||Oe.vertexTangents!==Ve||Oe.morphTargets!==Ne||Oe.morphNormals!==Qe||Oe.morphColors!==pt||Oe.toneMapping!==Rt||Oe.morphTargetsCount!==gt)&&(rt=!0):(rt=!0,Oe.__version=V.version);let hn=Oe.currentProgram;rt===!0&&(hn=ya(V,q,F));let xr=!1,pn=!1,ls=!1,Tt=hn.getUniforms(),Mn=Oe.uniforms;if(j.useProgram(hn.program)&&(xr=!0,pn=!0,ls=!0),V.id!==b&&(b=V.id,pn=!0),xr||v!==w){j.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Tt.setValue(I,"projectionMatrix",w.projectionMatrix),Tt.setValue(I,"viewMatrix",w.matrixWorldInverse);let on=Tt.map.cameraPosition;on!==void 0&&on.setValue(I,se.setFromMatrixPosition(w.matrixWorld)),$.logarithmicDepthBuffer&&Tt.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Tt.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,pn=!0,ls=!0)}if(F.isSkinnedMesh){Tt.setOptional(I,F,"bindMatrix"),Tt.setOptional(I,F,"bindMatrixInverse");let Qt=F.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),Tt.setValue(I,"boneTexture",Qt.boneTexture,ge))}F.isBatchedMesh&&(Tt.setOptional(I,F,"batchingTexture"),Tt.setValue(I,"batchingTexture",F._matricesTexture,ge),Tt.setOptional(I,F,"batchingIdTexture"),Tt.setValue(I,"batchingIdTexture",F._indirectTexture,ge),Tt.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&Tt.setValue(I,"batchingColorTexture",F._colorsTexture,ge));let Sn=H.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&le.update(F,H,hn),(pn||Oe.receiveShadow!==F.receiveShadow)&&(Oe.receiveShadow=F.receiveShadow,Tt.setValue(I,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Mn.envMap.value=Ee,Mn.flipEnvMap.value=Ee.isCubeTexture&&Ee.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&q.environment!==null&&(Mn.envMapIntensity.value=q.environmentIntensity),pn&&(Tt.setValue(I,"toneMappingExposure",y.toneMappingExposure),Oe.needsLights&&Gh(Mn,ls),fe&&V.fog===!0&&re.refreshFogUniforms(Mn,fe),re.refreshMaterialUniforms(Mn,V,G,ne,p.state.transmissionRenderTarget[w.id]),jr.upload(I,ou(Oe),Mn,ge)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(jr.upload(I,ou(Oe),Mn,ge),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Tt.setValue(I,"center",F.center),Tt.setValue(I,"modelViewMatrix",F.modelViewMatrix),Tt.setValue(I,"normalMatrix",F.normalMatrix),Tt.setValue(I,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Qt=V.uniformsGroups;for(let on=0,Xl=Qt.length;on<Xl;on++){let Wi=Qt[on];Je.update(Wi,hn),Je.bind(Wi,hn)}}return hn}function Gh(w,q){w.ambientLightColor.needsUpdate=q,w.lightProbe.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function Wh(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,q,H){let V=oe.get(w);V.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),oe.get(w.texture).__webglTexture=q,oe.get(w.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,q){let H=oe.get(w);H.__webglFramebuffer=q,H.__useDefaultFramebuffer=q===void 0};let Xh=I.createFramebuffer();this.setRenderTarget=function(w,q=0,H=0){R=w,A=q,E=H;let V=!0,F=null,fe=!1,we=!1;if(w){let Ee=oe.get(w);if(Ee.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(Ee.__webglFramebuffer===void 0)ge.setupRenderTarget(w);else if(Ee.__hasExternalTextures)ge.rebindTextures(w,oe.get(w.texture).__webglTexture,oe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ne=w.depthTexture;if(Ee.__boundDepthTexture!==Ne){if(Ne!==null&&oe.has(Ne)&&(w.width!==Ne.image.width||w.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ge.setupDepthRenderbuffer(w)}}let ke=w.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(we=!0);let Ve=oe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ve[q])?F=Ve[q][H]:F=Ve[q],fe=!0):w.samples>0&&ge.useMultisampledRTT(w)===!1?F=oe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ve)?F=Ve[H]:F=Ve,P.copy(w.viewport),U.copy(w.scissor),O=w.scissorTest}else P.copy(Ae).multiplyScalar(G).floor(),U.copy(Be).multiplyScalar(G).floor(),O=je;if(H!==0&&(F=Xh),j.bindFramebuffer(I.FRAMEBUFFER,F)&&V&&j.drawBuffers(w,F),j.viewport(P),j.scissor(U),j.setScissorTest(O),fe){let Ee=oe.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ee.__webglTexture,H)}else if(we){let Ee=q;for(let ke=0;ke<w.textures.length;ke++){let Ve=oe.get(w.textures[ke]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ke,Ve.__webglTexture,H,Ee)}}else if(w!==null&&H!==0){let Ee=oe.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ee.__webglTexture,H)}b=-1},this.readRenderTargetPixels=function(w,q,H,V,F,fe,we,Re=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(Ee=Ee[we]),Ee){j.bindFramebuffer(I.FRAMEBUFFER,Ee);try{let ke=w.textures[Re],Ve=ke.format,Ne=ke.type;if(!$.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-V&&H>=0&&H<=w.height-F&&(w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Re),I.readPixels(q,H,V,F,Fe.convert(Ve),Fe.convert(Ne),fe))}finally{let ke=R!==null?oe.get(R).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(w,q,H,V,F,fe,we,Re=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(Ee=Ee[we]),Ee)if(q>=0&&q<=w.width-V&&H>=0&&H<=w.height-F){j.bindFramebuffer(I.FRAMEBUFFER,Ee);let ke=w.textures[Re],Ve=ke.format,Ne=ke.type;if(!$.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.bufferData(I.PIXEL_PACK_BUFFER,fe.byteLength,I.STREAM_READ),w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Re),I.readPixels(q,H,V,F,Fe.convert(Ve),Fe.convert(Ne),0);let pt=R!==null?oe.get(R).__webglFramebuffer:null;j.bindFramebuffer(I.FRAMEBUFFER,pt);let Rt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await qd(I,Rt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Qe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,fe),I.deleteBuffer(Qe),I.deleteSync(Rt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,q=null,H=0){let V=Math.pow(2,-H),F=Math.floor(w.image.width*V),fe=Math.floor(w.image.height*V),we=q!==null?q.x:0,Re=q!==null?q.y:0;ge.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,we,Re,F,fe),j.unbindTexture()};let Yh=I.createFramebuffer(),Zh=I.createFramebuffer();this.copyTextureToTexture=function(w,q,H=null,V=null,F=0,fe=null){fe===null&&(F!==0?(Ur("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),fe=F,F=0):fe=0);let we,Re,Ee,ke,Ve,Ne,Qe,pt,Rt,Mt=w.isCompressedTexture?w.mipmaps[fe]:w.image;if(H!==null)we=H.max.x-H.min.x,Re=H.max.y-H.min.y,Ee=H.isBox3?H.max.z-H.min.z:1,ke=H.min.x,Ve=H.min.y,Ne=H.isBox3?H.min.z:0;else{let Sn=Math.pow(2,-F);we=Math.floor(Mt.width*Sn),Re=Math.floor(Mt.height*Sn),w.isDataArrayTexture?Ee=Mt.depth:w.isData3DTexture?Ee=Math.floor(Mt.depth*Sn):Ee=1,ke=0,Ve=0,Ne=0}V!==null?(Qe=V.x,pt=V.y,Rt=V.z):(Qe=0,pt=0,Rt=0);let gt=Fe.convert(q.format),Oe=Fe.convert(q.type),wt;q.isData3DTexture?(ge.setTexture3D(q,0),wt=I.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ge.setTexture2DArray(q,0),wt=I.TEXTURE_2D_ARRAY):(ge.setTexture2D(q,0),wt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,q.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,q.unpackAlignment);let rt=I.getParameter(I.UNPACK_ROW_LENGTH),hn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),xr=I.getParameter(I.UNPACK_SKIP_PIXELS),pn=I.getParameter(I.UNPACK_SKIP_ROWS),ls=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Mt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Mt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ke),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ve),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ne);let Tt=w.isDataArrayTexture||w.isData3DTexture,Mn=q.isDataArrayTexture||q.isData3DTexture;if(w.isDepthTexture){let Sn=oe.get(w),Qt=oe.get(q),on=oe.get(Sn.__renderTarget),Xl=oe.get(Qt.__renderTarget);j.bindFramebuffer(I.READ_FRAMEBUFFER,on.__webglFramebuffer),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,Xl.__webglFramebuffer);for(let Wi=0;Wi<Ee;Wi++)Tt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,oe.get(w).__webglTexture,F,Ne+Wi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,oe.get(q).__webglTexture,fe,Rt+Wi)),I.blitFramebuffer(ke,Ve,we,Re,Qe,pt,we,Re,I.DEPTH_BUFFER_BIT,I.NEAREST);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||w.isRenderTargetTexture||oe.has(w)){let Sn=oe.get(w),Qt=oe.get(q);j.bindFramebuffer(I.READ_FRAMEBUFFER,Yh),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,Zh);for(let on=0;on<Ee;on++)Tt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Sn.__webglTexture,F,Ne+on):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Sn.__webglTexture,F),Mn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Qt.__webglTexture,fe,Rt+on):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Qt.__webglTexture,fe),F!==0?I.blitFramebuffer(ke,Ve,we,Re,Qe,pt,we,Re,I.COLOR_BUFFER_BIT,I.NEAREST):Mn?I.copyTexSubImage3D(wt,fe,Qe,pt,Rt+on,ke,Ve,we,Re):I.copyTexSubImage2D(wt,fe,Qe,pt,ke,Ve,we,Re);j.bindFramebuffer(I.READ_FRAMEBUFFER,null),j.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Mn?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(wt,fe,Qe,pt,Rt,we,Re,Ee,gt,Oe,Mt.data):q.isCompressedArrayTexture?I.compressedTexSubImage3D(wt,fe,Qe,pt,Rt,we,Re,Ee,gt,Mt.data):I.texSubImage3D(wt,fe,Qe,pt,Rt,we,Re,Ee,gt,Oe,Mt):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,fe,Qe,pt,we,Re,gt,Oe,Mt.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,fe,Qe,pt,Mt.width,Mt.height,gt,Mt.data):I.texSubImage2D(I.TEXTURE_2D,fe,Qe,pt,we,Re,gt,Oe,Mt);I.pixelStorei(I.UNPACK_ROW_LENGTH,rt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,hn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,xr),I.pixelStorei(I.UNPACK_SKIP_ROWS,pn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ls),fe===0&&q.generateMipmaps&&I.generateMipmap(wt),j.unbindTexture()},this.initRenderTarget=function(w){oe.get(w).__webglFramebuffer===void 0&&ge.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ge.setTextureCube(w,0):w.isData3DTexture?ge.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ge.setTexture2DArray(w,0):ge.setTexture2D(w,0),j.unbindTexture()},this.resetState=function(){A=0,E=0,R=null,j.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Cl=class extends Ii{constructor(e,t={}){let n=t.font;if(n===void 0)super();else{let r=n.generateShapes(e,t.size);t.depth===void 0&&(t.depth=50),t.bevelThickness===void 0&&(t.bevelThickness=10),t.bevelSize===void 0&&(t.bevelSize=8),t.bevelEnabled===void 0&&(t.bevelEnabled=!1),super(r,t)}this.type="TextGeometry"}};var Rl=class extends sr{constructor(e){super(e)}load(e,t,n,r){let s=this,a=new $s(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){let c=s.parse(JSON.parse(o));t&&t(c)},n,r)}parse(e){return new Wf(e)}},Wf=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100){let n=[],r=Yg(e,t,this.data);for(let s=0,a=r.length;s<a;s++)n.push(...r[s].toShapes());return n}};function Yg(i,e,t){let n=Array.from(i),r=e/t.resolution,s=(t.boundingBox.yMax-t.boundingBox.yMin+t.underlineThickness)*r,a=[],o=0,c=0;for(let l=0;l<n.length;l++){let u=n[l];if(u===`
`)o=0,c-=s;else{let f=Zg(u,r,o,c,t);o+=f.offsetX,a.push(f.path)}}return a}function Zg(i,e,t,n,r){let s=r.glyphs[i]||r.glyphs["?"];if(!s){console.error('THREE.Font: character "'+i+'" does not exists in font family '+r.familyName+".");return}let a=new ta,o,c,l,u,f,d,h,x;if(s.o){let g=s._cachedOutline||(s._cachedOutline=s.o.split(" "));for(let m=0,p=g.length;m<p;)switch(g[m++]){case"m":o=g[m++]*e+t,c=g[m++]*e+n,a.moveTo(o,c);break;case"l":o=g[m++]*e+t,c=g[m++]*e+n,a.lineTo(o,c);break;case"q":l=g[m++]*e+t,u=g[m++]*e+n,f=g[m++]*e+t,d=g[m++]*e+n,a.quadraticCurveTo(f,d,l,u);break;case"b":l=g[m++]*e+t,u=g[m++]*e+n,f=g[m++]*e+t,d=g[m++]*e+n,h=g[m++]*e+t,x=g[m++]*e+n,a.bezierCurveTo(f,d,h,x,l,u);break}}return{offsetX:s.ha*e,path:a}}var gh={glyphs:{\u03BF:{x_min:0,x_max:764,ha:863,o:"m 380 -25 q 105 87 211 -25 q 0 372 0 200 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 372 764 544 q 658 87 764 200 q 380 -25 552 -25 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 218 204 283 q 379 142 294 142 "},S:{x_min:0,x_max:826,ha:915,o:"m 826 306 q 701 55 826 148 q 423 -29 587 -29 q 138 60 255 -29 q 0 318 13 154 l 208 318 q 288 192 216 238 q 437 152 352 152 q 559 181 506 152 q 623 282 623 217 q 466 411 623 372 q 176 487 197 478 q 18 719 18 557 q 136 958 18 869 q 399 1040 244 1040 q 670 956 561 1040 q 791 713 791 864 l 591 713 q 526 826 583 786 q 393 866 469 866 q 277 838 326 866 q 218 742 218 804 q 374 617 218 655 q 667 542 646 552 q 826 306 826 471 "},"\xA6":{x_min:0,x_max:143,ha:240,o:"m 143 462 l 0 462 l 0 984 l 143 984 l 143 462 m 143 -242 l 0 -242 l 0 280 l 143 280 l 143 -242 "},"/":{x_min:196.109375,x_max:632.5625,ha:828,o:"m 632 1040 l 289 -128 l 196 -128 l 538 1040 l 632 1040 "},\u03A4:{x_min:-.609375,x_max:808,ha:878,o:"m 808 831 l 508 831 l 508 0 l 298 0 l 298 831 l 0 831 l 0 1013 l 808 1013 l 808 831 "},y:{x_min:0,x_max:738.890625,ha:828,o:"m 738 749 l 444 -107 q 361 -238 413 -199 q 213 -277 308 -277 q 156 -275 176 -277 q 120 -271 131 -271 l 120 -110 q 147 -113 134 -111 q 179 -116 161 -116 q 247 -91 226 -116 q 269 -17 269 -67 q 206 173 269 -4 q 84 515 162 301 q 0 749 41 632 l 218 749 l 376 207 l 529 749 l 738 749 "},\u03A0:{x_min:0,x_max:809,ha:922,o:"m 809 0 l 598 0 l 598 836 l 208 836 l 208 0 l 0 0 l 0 1012 l 809 1012 l 809 0 "},\u0390:{x_min:-162,x_max:364,ha:364,o:"m 364 810 l 235 810 l 235 952 l 364 952 l 364 810 m 301 1064 l 86 810 l -12 810 l 123 1064 l 301 1064 m -33 810 l -162 810 l -162 952 l -33 952 l -33 810 m 200 0 l 0 0 l 0 748 l 200 748 l 200 0 "},g:{x_min:0,x_max:724,ha:839,o:"m 724 48 q 637 -223 724 -142 q 357 -304 551 -304 q 140 -253 226 -304 q 23 -72 36 -192 l 243 -72 q 290 -127 255 -110 q 368 -144 324 -144 q 504 -82 470 -144 q 530 71 530 -38 l 530 105 q 441 25 496 51 q 319 0 386 0 q 79 115 166 0 q 0 377 0 219 q 77 647 0 534 q 317 775 166 775 q 534 656 456 775 l 534 748 l 724 748 l 724 48 m 368 167 q 492 237 447 167 q 530 382 530 297 q 490 529 530 466 q 364 603 444 603 q 240 532 284 603 q 201 386 201 471 q 240 239 201 300 q 368 167 286 167 "},"\xB2":{x_min:0,x_max:463,ha:560,o:"m 463 791 q 365 627 463 706 q 151 483 258 555 l 455 483 l 455 382 l 0 382 q 84 565 0 488 q 244 672 97 576 q 331 784 331 727 q 299 850 331 824 q 228 876 268 876 q 159 848 187 876 q 132 762 132 820 l 10 762 q 78 924 10 866 q 228 976 137 976 q 392 925 322 976 q 463 791 463 874 "},"\u2013":{x_min:0,x_max:704.171875,ha:801,o:"m 704 297 l 0 297 l 0 450 l 704 450 l 704 297 "},\u039A:{x_min:0,x_max:899.671875,ha:969,o:"m 899 0 l 646 0 l 316 462 l 208 355 l 208 0 l 0 0 l 0 1013 l 208 1013 l 208 596 l 603 1013 l 863 1013 l 460 603 l 899 0 "},\u0192:{x_min:-46,x_max:440,ha:525,o:"m 440 609 l 316 609 l 149 -277 l -46 -277 l 121 609 l 14 609 l 14 749 l 121 749 q 159 949 121 894 q 344 1019 208 1019 l 440 1015 l 440 855 l 377 855 q 326 841 338 855 q 314 797 314 827 q 314 773 314 786 q 314 749 314 761 l 440 749 l 440 609 "},e:{x_min:0,x_max:708,ha:808,o:"m 708 321 l 207 321 q 254 186 207 236 q 362 141 298 141 q 501 227 453 141 l 700 227 q 566 36 662 104 q 362 -26 477 -26 q 112 72 213 -26 q 0 369 0 182 q 95 683 0 573 q 358 793 191 793 q 619 677 531 793 q 708 321 708 561 m 501 453 q 460 571 501 531 q 353 612 420 612 q 247 570 287 612 q 207 453 207 529 l 501 453 "},\u03CC:{x_min:0,x_max:764,ha:863,o:"m 380 -25 q 105 87 211 -25 q 0 372 0 200 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 372 764 544 q 658 87 764 200 q 380 -25 552 -25 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 218 204 283 q 379 142 294 142 m 593 1039 l 391 823 l 293 823 l 415 1039 l 593 1039 "},J:{x_min:0,x_max:649,ha:760,o:"m 649 294 q 573 48 649 125 q 327 -29 497 -29 q 61 82 136 -29 q 0 375 0 173 l 200 375 l 199 309 q 219 194 199 230 q 321 145 249 145 q 418 193 390 145 q 441 307 441 232 l 441 1013 l 649 1013 l 649 294 "},"\xBB":{x_min:-.234375,x_max:526,ha:624,o:"m 526 286 l 297 87 l 296 250 l 437 373 l 297 495 l 297 660 l 526 461 l 526 286 m 229 286 l 0 87 l 0 250 l 140 373 l 0 495 l 0 660 l 229 461 l 229 286 "},"\xA9":{x_min:3,x_max:1007,ha:1104,o:"m 507 -6 q 129 153 269 -6 q 3 506 3 298 q 127 857 3 713 q 502 1017 266 1017 q 880 855 740 1017 q 1007 502 1007 711 q 882 152 1007 295 q 507 -6 743 -6 m 502 934 q 184 800 302 934 q 79 505 79 680 q 184 210 79 331 q 501 76 302 76 q 819 210 701 76 q 925 507 925 331 q 820 800 925 682 q 502 934 704 934 m 758 410 q 676 255 748 313 q 506 197 605 197 q 298 291 374 197 q 229 499 229 377 q 297 713 229 624 q 494 811 372 811 q 666 760 593 811 q 752 616 739 710 l 621 616 q 587 688 621 658 q 509 719 554 719 q 404 658 441 719 q 368 511 368 598 q 403 362 368 427 q 498 298 438 298 q 624 410 606 298 l 758 410 "},\u03CE:{x_min:0,x_max:945,ha:1051,o:"m 566 528 l 372 528 l 372 323 q 372 298 372 311 q 373 271 372 285 q 360 183 373 211 q 292 142 342 142 q 219 222 243 142 q 203 365 203 279 q 241 565 203 461 q 334 748 273 650 l 130 748 q 36 552 68 650 q 0 337 0 444 q 69 96 0 204 q 276 -29 149 -29 q 390 0 337 -29 q 470 78 444 28 q 551 0 495 30 q 668 -29 608 -29 q 874 96 793 -29 q 945 337 945 205 q 910 547 945 444 q 814 748 876 650 l 610 748 q 703 565 671 650 q 742 365 742 462 q 718 189 742 237 q 651 142 694 142 q 577 190 597 142 q 565 289 565 221 l 565 323 l 566 528 m 718 1039 l 516 823 l 417 823 l 540 1039 l 718 1039 "},"^":{x_min:197.21875,x_max:630.5625,ha:828,o:"m 630 836 l 536 836 l 413 987 l 294 836 l 197 836 l 331 1090 l 493 1090 l 630 836 "},"\xAB":{x_min:0,x_max:526.546875,ha:624,o:"m 526 87 l 297 286 l 297 461 l 526 660 l 526 495 l 385 373 l 526 250 l 526 87 m 229 87 l 0 286 l 0 461 l 229 660 l 229 495 l 88 373 l 229 250 l 229 87 "},D:{x_min:0,x_max:864,ha:968,o:"m 400 1013 q 736 874 608 1013 q 864 523 864 735 q 717 146 864 293 q 340 0 570 0 l 0 0 l 0 1013 l 400 1013 m 398 837 l 206 837 l 206 182 l 372 182 q 584 276 507 182 q 657 504 657 365 q 594 727 657 632 q 398 837 522 837 "},"\u2219":{x_min:0,x_max:207,ha:304,o:"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 "},\u00FF:{x_min:0,x_max:47,ha:125,o:"m 47 3 q 37 -7 47 -7 q 28 0 30 -7 q 39 -4 32 -4 q 45 3 45 -1 l 37 0 q 28 9 28 0 q 39 19 28 19 l 47 16 l 47 19 l 47 3 m 37 1 q 44 8 44 1 q 37 16 44 16 q 30 8 30 16 q 37 1 30 1 m 26 1 l 23 22 l 14 0 l 3 22 l 3 3 l 0 25 l 13 1 l 22 25 l 26 1 "},w:{x_min:0,x_max:1056.953125,ha:1150,o:"m 1056 749 l 848 0 l 647 0 l 527 536 l 412 0 l 211 0 l 0 749 l 202 749 l 325 226 l 429 748 l 633 748 l 740 229 l 864 749 l 1056 749 "},$:{x_min:0,x_max:704,ha:800,o:"m 682 693 l 495 693 q 468 782 491 749 q 391 831 441 824 l 391 579 q 633 462 562 534 q 704 259 704 389 q 616 57 704 136 q 391 -22 528 -22 l 391 -156 l 308 -156 l 308 -22 q 76 69 152 -7 q 0 300 0 147 l 183 300 q 215 191 190 230 q 308 128 245 143 l 308 414 q 84 505 157 432 q 12 700 12 578 q 89 902 12 824 q 308 981 166 981 l 308 1069 l 391 1069 l 391 981 q 595 905 521 981 q 682 693 670 829 m 308 599 l 308 831 q 228 796 256 831 q 200 712 200 762 q 225 642 200 668 q 308 599 251 617 m 391 128 q 476 174 449 140 q 504 258 504 207 q 391 388 504 354 l 391 128 "},"\\":{x_min:-.03125,x_max:434.765625,ha:532,o:"m 434 -128 l 341 -128 l 0 1039 l 91 1040 l 434 -128 "},\u00B5:{x_min:0,x_max:647,ha:754,o:"m 647 0 l 478 0 l 478 68 q 412 9 448 30 q 330 -11 375 -11 q 261 3 296 -11 q 199 43 226 18 l 199 -277 l 0 -277 l 0 749 l 199 749 l 199 358 q 216 221 199 267 q 322 151 244 151 q 435 240 410 151 q 448 401 448 283 l 448 749 l 647 749 l 647 0 "},\u0399:{x_min:42,x_max:250,ha:413,o:"m 250 0 l 42 0 l 42 1013 l 250 1013 l 250 0 "},\u038E:{x_min:0,x_max:1211.15625,ha:1289,o:"m 1211 1012 l 907 376 l 907 0 l 697 0 l 697 376 l 374 1012 l 583 1012 l 802 576 l 1001 1012 l 1211 1012 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},"\u2019":{x_min:0,x_max:192,ha:289,o:"m 192 834 q 137 692 192 751 q 0 626 83 634 l 0 697 q 101 831 101 723 l 0 831 l 0 1013 l 192 1013 l 192 834 "},\u039D:{x_min:0,x_max:833,ha:946,o:"m 833 0 l 617 0 l 206 696 l 206 0 l 0 0 l 0 1013 l 216 1013 l 629 315 l 629 1013 l 833 1013 l 833 0 "},"-":{x_min:27.78125,x_max:413.890625,ha:525,o:"m 413 279 l 27 279 l 27 468 l 413 468 l 413 279 "},Q:{x_min:0,x_max:995.59375,ha:1096,o:"m 995 49 l 885 -70 l 762 42 q 641 -12 709 4 q 497 -29 572 -29 q 135 123 271 -29 q 0 504 0 276 q 131 881 0 731 q 497 1040 270 1040 q 859 883 719 1040 q 994 506 994 731 q 966 321 994 413 q 884 152 938 229 l 995 49 m 730 299 q 767 395 755 344 q 779 504 779 446 q 713 743 779 644 q 505 857 638 857 q 284 745 366 857 q 210 501 210 644 q 279 265 210 361 q 492 157 357 157 q 615 181 557 157 l 508 287 l 620 405 l 730 299 "},\u03C2:{x_min:0,x_max:731.78125,ha:768,o:"m 731 448 l 547 448 q 485 571 531 533 q 369 610 440 610 q 245 537 292 610 q 204 394 204 473 q 322 186 204 238 q 540 133 430 159 q 659 -15 659 98 q 643 -141 659 -80 q 595 -278 627 -202 l 423 -278 q 458 -186 448 -215 q 474 -88 474 -133 q 352 0 474 -27 q 123 80 181 38 q 0 382 0 170 q 98 660 0 549 q 367 777 202 777 q 622 683 513 777 q 731 448 731 589 "},M:{x_min:0,x_max:1019,ha:1135,o:"m 1019 0 l 823 0 l 823 819 l 618 0 l 402 0 l 194 818 l 194 0 l 0 0 l 0 1013 l 309 1012 l 510 241 l 707 1013 l 1019 1013 l 1019 0 "},\u03A8:{x_min:0,x_max:995,ha:1085,o:"m 995 698 q 924 340 995 437 q 590 200 841 227 l 590 0 l 404 0 l 404 200 q 70 340 152 227 q 0 698 0 437 l 0 1013 l 188 1013 l 188 694 q 212 472 188 525 q 404 383 254 383 l 404 1013 l 590 1013 l 590 383 q 781 472 740 383 q 807 694 807 525 l 807 1013 l 995 1013 l 995 698 "},C:{x_min:0,x_max:970.828125,ha:1043,o:"m 970 345 q 802 70 933 169 q 490 -29 672 -29 q 130 130 268 -29 q 0 506 0 281 q 134 885 0 737 q 502 1040 275 1040 q 802 939 668 1040 q 965 679 936 838 l 745 679 q 649 809 716 761 q 495 857 582 857 q 283 747 361 857 q 214 508 214 648 q 282 267 214 367 q 493 154 359 154 q 651 204 584 154 q 752 345 718 255 l 970 345 "},"!":{x_min:0,x_max:204,ha:307,o:"m 204 739 q 182 515 204 686 q 152 282 167 398 l 52 282 q 13 589 27 473 q 0 739 0 704 l 0 1013 l 204 1013 l 204 739 m 204 0 l 0 0 l 0 203 l 204 203 l 204 0 "},"{":{x_min:0,x_max:501.390625,ha:599,o:"m 501 -285 q 229 -209 301 -285 q 176 -35 176 -155 q 182 47 176 -8 q 189 126 189 103 q 156 245 189 209 q 0 294 112 294 l 0 438 q 154 485 111 438 q 189 603 189 522 q 186 666 189 636 q 176 783 176 772 q 231 945 176 894 q 501 1015 306 1015 l 501 872 q 370 833 408 872 q 340 737 340 801 q 342 677 340 705 q 353 569 353 579 q 326 451 353 496 q 207 366 291 393 q 327 289 294 346 q 353 164 353 246 q 348 79 353 132 q 344 17 344 26 q 372 -95 344 -58 q 501 -141 408 -141 l 501 -285 "},X:{x_min:0,x_max:894.453125,ha:999,o:"m 894 0 l 654 0 l 445 351 l 238 0 l 0 0 l 316 516 l 0 1013 l 238 1013 l 445 659 l 652 1013 l 894 1013 l 577 519 l 894 0 "},"#":{x_min:0,x_max:1019.453125,ha:1117,o:"m 1019 722 l 969 582 l 776 581 l 717 417 l 919 417 l 868 279 l 668 278 l 566 -6 l 413 -5 l 516 279 l 348 279 l 247 -6 l 94 -6 l 196 278 l 0 279 l 49 417 l 245 417 l 304 581 l 98 582 l 150 722 l 354 721 l 455 1006 l 606 1006 l 507 721 l 673 722 l 776 1006 l 927 1006 l 826 721 l 1019 722 m 627 581 l 454 581 l 394 417 l 567 417 l 627 581 "},\u03B9:{x_min:42,x_max:242,ha:389,o:"m 242 0 l 42 0 l 42 749 l 242 749 l 242 0 "},\u0386:{x_min:0,x_max:995.828125,ha:1072,o:"m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 m 995 0 l 776 0 l 708 208 l 315 208 l 247 0 l 29 0 l 390 1012 l 629 1012 l 995 0 m 652 376 l 509 809 l 369 376 l 652 376 "},")":{x_min:0,x_max:389,ha:486,o:"m 389 357 q 319 14 389 187 q 145 -293 259 -134 l 0 -293 q 139 22 90 -142 q 189 358 189 187 q 139 689 189 525 q 0 1013 90 853 l 145 1013 q 319 703 258 857 q 389 357 389 528 "},\u03B5:{x_min:16.671875,x_max:652.78125,ha:742,o:"m 652 259 q 565 49 652 123 q 340 -25 479 -25 q 102 39 188 -25 q 16 197 16 104 q 45 299 16 249 q 134 390 75 348 q 58 456 86 419 q 25 552 25 502 q 120 717 25 653 q 322 776 208 776 q 537 710 456 776 q 625 508 625 639 l 445 508 q 415 585 445 563 q 327 608 386 608 q 254 590 293 608 q 215 544 215 573 q 252 469 215 490 q 336 453 280 453 q 369 455 347 453 q 400 456 391 456 l 400 308 l 329 308 q 247 291 280 308 q 204 223 204 269 q 255 154 204 172 q 345 143 286 143 q 426 174 398 143 q 454 259 454 206 l 652 259 "},\u0394:{x_min:0,x_max:981.953125,ha:1057,o:"m 981 0 l 0 0 l 386 1013 l 594 1013 l 981 0 m 715 175 l 490 765 l 266 175 l 715 175 "},"}":{x_min:0,x_max:500,ha:597,o:"m 500 294 q 348 246 390 294 q 315 128 315 209 q 320 42 315 101 q 326 -48 326 -17 q 270 -214 326 -161 q 0 -285 196 -285 l 0 -141 q 126 -97 90 -141 q 154 8 154 -64 q 150 91 154 37 q 146 157 146 145 q 172 281 146 235 q 294 366 206 339 q 173 451 208 390 q 146 576 146 500 q 150 655 146 603 q 154 731 154 708 q 126 831 154 799 q 0 872 90 872 l 0 1015 q 270 944 196 1015 q 326 777 326 891 q 322 707 326 747 q 313 593 313 612 q 347 482 313 518 q 500 438 390 438 l 500 294 "},"\u2030":{x_min:0,x_max:1681,ha:1775,o:"m 861 484 q 1048 404 979 484 q 1111 228 1111 332 q 1048 51 1111 123 q 859 -29 979 -29 q 672 50 740 -29 q 610 227 610 122 q 672 403 610 331 q 861 484 741 484 m 861 120 q 939 151 911 120 q 967 226 967 183 q 942 299 967 270 q 861 333 912 333 q 783 301 811 333 q 756 226 756 269 q 783 151 756 182 q 861 120 810 120 m 904 984 l 316 -28 l 205 -29 l 793 983 l 904 984 m 250 984 q 436 904 366 984 q 499 730 499 832 q 436 552 499 626 q 248 472 366 472 q 62 552 132 472 q 0 728 0 624 q 62 903 0 831 q 250 984 132 984 m 249 835 q 169 801 198 835 q 140 725 140 768 q 167 652 140 683 q 247 621 195 621 q 327 654 298 621 q 357 730 357 687 q 329 803 357 772 q 249 835 301 835 m 1430 484 q 1618 404 1548 484 q 1681 228 1681 332 q 1618 51 1681 123 q 1429 -29 1548 -29 q 1241 50 1309 -29 q 1179 227 1179 122 q 1241 403 1179 331 q 1430 484 1311 484 m 1431 120 q 1509 151 1481 120 q 1537 226 1537 183 q 1511 299 1537 270 q 1431 333 1482 333 q 1352 301 1380 333 q 1325 226 1325 269 q 1352 151 1325 182 q 1431 120 1379 120 "},a:{x_min:0,x_max:700,ha:786,o:"m 700 0 l 488 0 q 465 93 469 45 q 365 5 427 37 q 233 -26 303 -26 q 65 37 130 -26 q 0 205 0 101 q 120 409 0 355 q 343 452 168 431 q 465 522 465 468 q 424 588 465 565 q 337 611 384 611 q 250 581 285 611 q 215 503 215 552 l 26 503 q 113 707 26 633 q 328 775 194 775 q 538 723 444 775 q 657 554 657 659 l 657 137 q 666 73 657 101 q 700 33 675 45 l 700 0 m 465 297 l 465 367 q 299 322 358 340 q 193 217 193 287 q 223 150 193 174 q 298 127 254 127 q 417 175 370 127 q 465 297 465 224 "},"\u2014":{x_min:0,x_max:941.671875,ha:1039,o:"m 941 297 l 0 297 l 0 450 l 941 450 l 941 297 "},"=":{x_min:29.171875,x_max:798.609375,ha:828,o:"m 798 502 l 29 502 l 29 635 l 798 635 l 798 502 m 798 204 l 29 204 l 29 339 l 798 339 l 798 204 "},N:{x_min:0,x_max:833,ha:949,o:"m 833 0 l 617 0 l 206 695 l 206 0 l 0 0 l 0 1013 l 216 1013 l 629 315 l 629 1013 l 833 1013 l 833 0 "},\u03C1:{x_min:0,x_max:722,ha:810,o:"m 364 -17 q 271 0 313 -17 q 194 48 230 16 l 194 -278 l 0 -278 l 0 370 q 87 656 0 548 q 358 775 183 775 q 626 655 524 775 q 722 372 722 541 q 621 95 722 208 q 364 -17 520 -17 m 360 607 q 237 529 280 607 q 201 377 201 463 q 234 229 201 292 q 355 147 277 147 q 467 210 419 147 q 515 374 515 273 q 471 537 515 468 q 360 607 428 607 "},"2":{x_min:64,x_max:764,ha:828,o:"m 764 685 q 675 452 764 541 q 484 325 637 415 q 307 168 357 250 l 754 168 l 754 0 l 64 0 q 193 301 64 175 q 433 480 202 311 q 564 673 564 576 q 519 780 564 737 q 416 824 475 824 q 318 780 358 824 q 262 633 270 730 l 80 633 q 184 903 80 807 q 415 988 276 988 q 654 907 552 988 q 764 685 764 819 "},"\xAF":{x_min:0,x_max:775,ha:771,o:"m 775 958 l 0 958 l 0 1111 l 775 1111 l 775 958 "},Z:{x_min:0,x_max:804.171875,ha:906,o:"m 804 836 l 251 182 l 793 182 l 793 0 l 0 0 l 0 176 l 551 830 l 11 830 l 11 1013 l 804 1013 l 804 836 "},u:{x_min:0,x_max:668,ha:782,o:"m 668 0 l 474 0 l 474 89 q 363 9 425 37 q 233 -19 301 -19 q 61 53 123 -19 q 0 239 0 126 l 0 749 l 199 749 l 199 296 q 225 193 199 233 q 316 146 257 146 q 424 193 380 146 q 469 304 469 240 l 469 749 l 668 749 l 668 0 "},k:{x_min:0,x_max:688.890625,ha:771,o:"m 688 0 l 450 0 l 270 316 l 196 237 l 196 0 l 0 0 l 0 1013 l 196 1013 l 196 483 l 433 748 l 675 748 l 413 469 l 688 0 "},\u0397:{x_min:0,x_max:837,ha:950,o:"m 837 0 l 627 0 l 627 450 l 210 450 l 210 0 l 0 0 l 0 1013 l 210 1013 l 210 635 l 627 635 l 627 1013 l 837 1013 l 837 0 "},\u0391:{x_min:0,x_max:966.671875,ha:1043,o:"m 966 0 l 747 0 l 679 208 l 286 208 l 218 0 l 0 0 l 361 1013 l 600 1013 l 966 0 m 623 376 l 480 809 l 340 376 l 623 376 "},s:{x_min:0,x_max:681,ha:775,o:"m 681 229 q 568 33 681 105 q 340 -29 471 -29 q 107 39 202 -29 q 0 245 0 114 l 201 245 q 252 155 201 189 q 358 128 295 128 q 436 144 401 128 q 482 205 482 166 q 363 284 482 255 q 143 348 181 329 q 25 533 25 408 q 129 716 25 647 q 340 778 220 778 q 554 710 465 778 q 658 522 643 643 l 463 522 q 419 596 458 570 q 327 622 380 622 q 255 606 290 622 q 221 556 221 590 q 339 473 221 506 q 561 404 528 420 q 681 229 681 344 "},B:{x_min:0,x_max:835,ha:938,o:"m 674 547 q 791 450 747 518 q 835 304 835 383 q 718 75 835 158 q 461 0 612 0 l 0 0 l 0 1013 l 477 1013 q 697 951 609 1013 q 797 754 797 880 q 765 630 797 686 q 674 547 734 575 m 438 621 q 538 646 495 621 q 590 730 590 676 q 537 814 590 785 q 436 838 494 838 l 199 838 l 199 621 l 438 621 m 445 182 q 561 211 513 182 q 618 311 618 247 q 565 410 618 375 q 444 446 512 446 l 199 446 l 199 182 l 445 182 "},"\u2026":{x_min:0,x_max:819,ha:963,o:"m 206 0 l 0 0 l 0 207 l 206 207 l 206 0 m 512 0 l 306 0 l 306 207 l 512 207 l 512 0 m 819 0 l 613 0 l 613 207 l 819 207 l 819 0 "},"?":{x_min:1,x_max:687,ha:785,o:"m 687 734 q 621 563 687 634 q 501 454 560 508 q 436 293 436 386 l 251 293 l 251 391 q 363 557 251 462 q 476 724 476 653 q 432 827 476 788 q 332 866 389 866 q 238 827 275 866 q 195 699 195 781 l 1 699 q 110 955 1 861 q 352 1040 210 1040 q 582 963 489 1040 q 687 734 687 878 m 446 0 l 243 0 l 243 203 l 446 203 l 446 0 "},H:{x_min:0,x_max:838,ha:953,o:"m 838 0 l 628 0 l 628 450 l 210 450 l 210 0 l 0 0 l 0 1013 l 210 1013 l 210 635 l 628 635 l 628 1013 l 838 1013 l 838 0 "},\u03BD:{x_min:0,x_max:740.28125,ha:828,o:"m 740 749 l 473 0 l 266 0 l 0 749 l 222 749 l 373 211 l 529 749 l 740 749 "},c:{x_min:0,x_max:751.390625,ha:828,o:"m 751 282 q 625 58 725 142 q 384 -26 526 -26 q 107 84 215 -26 q 0 366 0 195 q 98 651 0 536 q 370 774 204 774 q 616 700 518 774 q 751 486 715 626 l 536 486 q 477 570 516 538 q 380 607 434 607 q 248 533 298 607 q 204 378 204 466 q 242 219 204 285 q 377 139 290 139 q 483 179 438 139 q 543 282 527 220 l 751 282 "},"\xB6":{x_min:0,x_max:566.671875,ha:678,o:"m 21 892 l 52 892 l 98 761 l 145 892 l 176 892 l 178 741 l 157 741 l 157 867 l 108 741 l 88 741 l 40 871 l 40 741 l 21 741 l 21 892 m 308 854 l 308 731 q 252 691 308 691 q 227 691 240 691 q 207 696 213 695 l 207 712 l 253 706 q 288 733 288 706 l 288 763 q 244 741 279 741 q 193 797 193 741 q 261 860 193 860 q 287 860 273 860 q 308 854 302 855 m 288 842 l 263 843 q 213 796 213 843 q 248 756 213 756 q 288 796 288 756 l 288 842 m 566 988 l 502 988 l 502 -1 l 439 -1 l 439 988 l 317 988 l 317 -1 l 252 -1 l 252 602 q 81 653 155 602 q 0 805 0 711 q 101 989 0 918 q 309 1053 194 1053 l 566 1053 l 566 988 "},\u03B2:{x_min:0,x_max:703,ha:789,o:"m 510 539 q 651 429 600 501 q 703 262 703 357 q 617 53 703 136 q 404 -29 532 -29 q 199 51 279 -29 l 199 -278 l 0 -278 l 0 627 q 77 911 0 812 q 343 1021 163 1021 q 551 957 464 1021 q 649 769 649 886 q 613 638 649 697 q 510 539 577 579 m 344 136 q 452 181 408 136 q 497 291 497 227 q 435 409 497 369 q 299 444 381 444 l 299 600 q 407 634 363 600 q 452 731 452 669 q 417 820 452 784 q 329 857 382 857 q 217 775 246 857 q 199 622 199 725 l 199 393 q 221 226 199 284 q 344 136 254 136 "},\u039C:{x_min:0,x_max:1019,ha:1132,o:"m 1019 0 l 823 0 l 823 818 l 617 0 l 402 0 l 194 818 l 194 0 l 0 0 l 0 1013 l 309 1013 l 509 241 l 708 1013 l 1019 1013 l 1019 0 "},\u038C:{x_min:.15625,x_max:1174,ha:1271,o:"m 676 -29 q 312 127 451 -29 q 179 505 179 277 q 311 883 179 733 q 676 1040 449 1040 q 1040 883 901 1040 q 1174 505 1174 733 q 1041 127 1174 277 q 676 -29 903 -29 m 676 154 q 890 266 811 154 q 961 506 961 366 q 891 745 961 648 q 676 857 812 857 q 462 747 541 857 q 392 506 392 648 q 461 266 392 365 q 676 154 540 154 m 314 1034 l 98 779 l 0 779 l 136 1034 l 314 1034 "},\u0389:{x_min:0,x_max:1248,ha:1361,o:"m 1248 0 l 1038 0 l 1038 450 l 621 450 l 621 0 l 411 0 l 411 1012 l 621 1012 l 621 635 l 1038 635 l 1038 1012 l 1248 1012 l 1248 0 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},"\u2022":{x_min:-27.78125,x_max:691.671875,ha:775,o:"m 691 508 q 588 252 691 358 q 331 147 486 147 q 77 251 183 147 q -27 508 -27 355 q 75 761 -27 655 q 331 868 179 868 q 585 763 479 868 q 691 508 691 658 "},"\xA5":{x_min:0,x_max:836,ha:931,o:"m 195 625 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 l 650 625 l 777 625 l 777 472 l 578 472 l 538 389 l 777 389 l 777 236 l 532 236 l 532 0 l 322 0 l 322 236 l 79 236 l 79 389 l 315 389 l 273 472 l 79 472 l 79 625 l 195 625 "},"(":{x_min:0,x_max:388.890625,ha:486,o:"m 388 -293 l 243 -293 q 70 14 130 -134 q 0 357 0 189 q 69 703 0 526 q 243 1013 129 856 l 388 1013 q 248 695 297 860 q 200 358 200 530 q 248 24 200 187 q 388 -293 297 -138 "},U:{x_min:0,x_max:813,ha:926,o:"m 813 362 q 697 79 813 187 q 405 -29 582 -29 q 114 78 229 -29 q 0 362 0 186 l 0 1013 l 210 1013 l 210 387 q 260 226 210 291 q 408 154 315 154 q 554 226 500 154 q 603 387 603 291 l 603 1013 l 813 1013 l 813 362 "},\u03B3:{x_min:.0625,x_max:729.234375,ha:815,o:"m 729 749 l 457 37 l 457 -278 l 257 -278 l 257 37 q 218 155 243 95 q 170 275 194 215 l 0 749 l 207 749 l 363 284 l 522 749 l 729 749 "},\u03B1:{x_min:-1,x_max:722,ha:835,o:"m 722 0 l 531 0 l 530 101 q 433 8 491 41 q 304 -25 375 -25 q 72 104 157 -25 q -1 372 -1 216 q 72 643 -1 530 q 308 775 158 775 q 433 744 375 775 q 528 656 491 713 l 528 749 l 722 749 l 722 0 m 361 601 q 233 527 277 601 q 196 375 196 464 q 232 224 196 288 q 358 144 277 144 q 487 217 441 144 q 528 370 528 281 q 489 523 528 457 q 361 601 443 601 "},F:{x_min:0,x_max:706.953125,ha:778,o:"m 706 837 l 206 837 l 206 606 l 645 606 l 645 431 l 206 431 l 206 0 l 0 0 l 0 1013 l 706 1013 l 706 837 "},"\xAD":{x_min:0,x_max:704.171875,ha:801,o:"m 704 297 l 0 297 l 0 450 l 704 450 l 704 297 "},":":{x_min:0,x_max:207,ha:304,o:"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 m 207 0 l 0 0 l 0 207 l 207 207 l 207 0 "},\u03A7:{x_min:0,x_max:894.453125,ha:978,o:"m 894 0 l 654 0 l 445 351 l 238 0 l 0 0 l 316 516 l 0 1013 l 238 1013 l 445 660 l 652 1013 l 894 1013 l 577 519 l 894 0 "},"*":{x_min:115,x_max:713,ha:828,o:"m 713 740 l 518 688 l 651 525 l 531 438 l 412 612 l 290 439 l 173 523 l 308 688 l 115 741 l 159 880 l 342 816 l 343 1013 l 482 1013 l 481 816 l 664 880 l 713 740 "},"\u2020":{x_min:0,x_max:809,ha:894,o:"m 509 804 l 809 804 l 809 621 l 509 621 l 509 0 l 299 0 l 299 621 l 0 621 l 0 804 l 299 804 l 299 1011 l 509 1011 l 509 804 "},"\xB0":{x_min:-1,x_max:363,ha:460,o:"m 181 808 q 46 862 94 808 q -1 992 -1 917 q 44 1118 -1 1066 q 181 1175 96 1175 q 317 1118 265 1175 q 363 991 363 1066 q 315 862 363 917 q 181 808 267 808 m 181 908 q 240 933 218 908 q 263 992 263 958 q 242 1051 263 1027 q 181 1075 221 1075 q 120 1050 142 1075 q 99 991 99 1026 q 120 933 99 958 q 181 908 142 908 "},V:{x_min:0,x_max:895.828125,ha:997,o:"m 895 1013 l 550 0 l 347 0 l 0 1013 l 231 1013 l 447 256 l 666 1013 l 895 1013 "},\u039E:{x_min:0,x_max:751.390625,ha:800,o:"m 733 826 l 5 826 l 5 1012 l 733 1012 l 733 826 m 681 432 l 65 432 l 65 617 l 681 617 l 681 432 m 751 0 l 0 0 l 0 183 l 751 183 l 751 0 "},"\xA0":{x_min:0,x_max:0,ha:853},\u03AB:{x_min:-.21875,x_max:836.171875,ha:914,o:"m 610 1046 l 454 1046 l 454 1215 l 610 1215 l 610 1046 m 369 1046 l 212 1046 l 212 1215 l 369 1215 l 369 1046 m 836 1012 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1012 l 208 1012 l 427 576 l 626 1012 l 836 1012 "},"0":{x_min:51,x_max:779,ha:828,o:"m 415 -26 q 142 129 242 -26 q 51 476 51 271 q 141 825 51 683 q 415 984 242 984 q 687 825 585 984 q 779 476 779 682 q 688 131 779 271 q 415 -26 587 -26 m 415 137 q 529 242 485 137 q 568 477 568 338 q 530 713 568 619 q 415 821 488 821 q 303 718 344 821 q 262 477 262 616 q 301 237 262 337 q 415 137 341 137 "},"\u201D":{x_min:0,x_max:469,ha:567,o:"m 192 834 q 137 692 192 751 q 0 626 83 634 l 0 697 q 101 831 101 723 l 0 831 l 0 1013 l 192 1013 l 192 834 m 469 834 q 414 692 469 751 q 277 626 360 634 l 277 697 q 379 831 379 723 l 277 831 l 277 1013 l 469 1013 l 469 834 "},"@":{x_min:0,x_max:1276,ha:1374,o:"m 1115 -52 q 895 -170 1015 -130 q 647 -211 776 -211 q 158 -34 334 -211 q 0 360 0 123 q 179 810 0 621 q 698 1019 377 1019 q 1138 859 981 1019 q 1276 514 1276 720 q 1173 210 1276 335 q 884 75 1062 75 q 784 90 810 75 q 737 186 749 112 q 647 104 698 133 q 532 75 596 75 q 360 144 420 75 q 308 308 308 205 q 398 568 308 451 q 638 696 497 696 q 731 671 690 696 q 805 604 772 647 l 840 673 l 964 673 q 886 373 915 490 q 856 239 856 257 q 876 201 856 214 q 920 188 895 188 q 1084 284 1019 188 q 1150 511 1150 380 q 1051 779 1150 672 q 715 905 934 905 q 272 734 439 905 q 121 363 121 580 q 250 41 121 170 q 647 -103 394 -103 q 863 -67 751 -103 q 1061 26 975 -32 l 1115 -52 m 769 483 q 770 500 770 489 q 733 567 770 539 q 651 596 695 596 q 508 504 566 596 q 457 322 457 422 q 483 215 457 256 q 561 175 509 175 q 671 221 625 175 q 733 333 718 268 l 769 483 "},\u038A:{x_min:0,x_max:619,ha:732,o:"m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 m 619 0 l 411 0 l 411 1012 l 619 1012 l 619 0 "},i:{x_min:14,x_max:214,ha:326,o:"m 214 830 l 14 830 l 14 1013 l 214 1013 l 214 830 m 214 0 l 14 0 l 14 748 l 214 748 l 214 0 "},\u0392:{x_min:0,x_max:835,ha:961,o:"m 675 547 q 791 450 747 518 q 835 304 835 383 q 718 75 835 158 q 461 0 612 0 l 0 0 l 0 1013 l 477 1013 q 697 951 609 1013 q 797 754 797 880 q 766 630 797 686 q 675 547 734 575 m 439 621 q 539 646 496 621 q 590 730 590 676 q 537 814 590 785 q 436 838 494 838 l 199 838 l 199 621 l 439 621 m 445 182 q 561 211 513 182 q 618 311 618 247 q 565 410 618 375 q 444 446 512 446 l 199 446 l 199 182 l 445 182 "},\u03C5:{x_min:0,x_max:656,ha:767,o:"m 656 416 q 568 55 656 145 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 191 l 0 749 l 200 749 l 200 369 q 216 222 200 268 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 749 l 656 749 l 656 416 "},"]":{x_min:0,x_max:349,ha:446,o:"m 349 -300 l 0 -300 l 0 -154 l 163 -154 l 163 866 l 0 866 l 0 1013 l 349 1013 l 349 -300 "},m:{x_min:0,x_max:1065,ha:1174,o:"m 1065 0 l 866 0 l 866 483 q 836 564 866 532 q 759 596 807 596 q 663 555 700 596 q 627 454 627 514 l 627 0 l 433 0 l 433 481 q 403 563 433 531 q 323 596 374 596 q 231 554 265 596 q 197 453 197 513 l 197 0 l 0 0 l 0 748 l 189 748 l 189 665 q 279 745 226 715 q 392 775 333 775 q 509 744 455 775 q 606 659 563 713 q 695 744 640 713 q 814 775 749 775 q 992 702 920 775 q 1065 523 1065 630 l 1065 0 "},\u03C7:{x_min:0,x_max:759.71875,ha:847,o:"m 759 -299 l 548 -299 l 379 66 l 215 -299 l 0 -299 l 261 233 l 13 749 l 230 749 l 379 400 l 527 749 l 738 749 l 500 238 l 759 -299 "},"8":{x_min:57,x_max:770,ha:828,o:"m 625 516 q 733 416 697 477 q 770 284 770 355 q 675 69 770 161 q 415 -29 574 -29 q 145 65 244 -29 q 57 273 57 150 q 93 413 57 350 q 204 516 130 477 q 112 609 142 556 q 83 718 83 662 q 177 905 83 824 q 414 986 272 986 q 650 904 555 986 q 745 715 745 822 q 716 608 745 658 q 625 516 688 558 m 414 590 q 516 624 479 590 q 553 706 553 659 q 516 791 553 755 q 414 828 480 828 q 311 792 348 828 q 275 706 275 757 q 310 624 275 658 q 414 590 345 590 m 413 135 q 527 179 487 135 q 564 279 564 218 q 525 386 564 341 q 411 436 482 436 q 298 387 341 436 q 261 282 261 344 q 300 178 261 222 q 413 135 340 135 "},\u03AF:{x_min:42,x_max:371.171875,ha:389,o:"m 242 0 l 42 0 l 42 748 l 242 748 l 242 0 m 371 1039 l 169 823 l 71 823 l 193 1039 l 371 1039 "},\u0396:{x_min:0,x_max:804.171875,ha:886,o:"m 804 835 l 251 182 l 793 182 l 793 0 l 0 0 l 0 176 l 551 829 l 11 829 l 11 1012 l 804 1012 l 804 835 "},R:{x_min:0,x_max:836.109375,ha:947,o:"m 836 0 l 608 0 q 588 53 596 20 q 581 144 581 86 q 581 179 581 162 q 581 215 581 197 q 553 345 581 306 q 428 393 518 393 l 208 393 l 208 0 l 0 0 l 0 1013 l 491 1013 q 720 944 630 1013 q 819 734 819 869 q 778 584 819 654 q 664 485 738 513 q 757 415 727 463 q 794 231 794 358 l 794 170 q 800 84 794 116 q 836 31 806 51 l 836 0 m 462 838 l 208 838 l 208 572 l 452 572 q 562 604 517 572 q 612 704 612 640 q 568 801 612 765 q 462 838 525 838 "},o:{x_min:0,x_max:764,ha:871,o:"m 380 -26 q 105 86 211 -26 q 0 371 0 199 q 104 660 0 545 q 380 775 209 775 q 658 659 552 775 q 764 371 764 544 q 658 86 764 199 q 380 -26 552 -26 m 379 141 q 515 216 466 141 q 557 373 557 280 q 515 530 557 465 q 379 607 466 607 q 245 530 294 607 q 204 373 204 465 q 245 217 204 282 q 379 141 294 141 "},"5":{x_min:59,x_max:767,ha:828,o:"m 767 319 q 644 59 767 158 q 382 -29 533 -29 q 158 43 247 -29 q 59 264 59 123 l 252 264 q 295 165 252 201 q 400 129 339 129 q 512 172 466 129 q 564 308 564 220 q 514 437 564 387 q 398 488 464 488 q 329 472 361 488 q 271 420 297 456 l 93 428 l 157 958 l 722 958 l 722 790 l 295 790 l 271 593 q 348 635 306 621 q 431 649 389 649 q 663 551 560 649 q 767 319 767 453 "},"7":{x_min:65.28125,x_max:762.5,ha:828,o:"m 762 808 q 521 435 604 626 q 409 0 438 244 l 205 0 q 313 422 227 234 q 548 789 387 583 l 65 789 l 65 958 l 762 958 l 762 808 "},K:{x_min:0,x_max:900,ha:996,o:"m 900 0 l 647 0 l 316 462 l 208 355 l 208 0 l 0 0 l 0 1013 l 208 1013 l 208 595 l 604 1013 l 863 1013 l 461 603 l 900 0 "},",":{x_min:0,x_max:206,ha:303,o:"m 206 5 q 150 -151 206 -88 q 0 -238 94 -213 l 0 -159 q 84 -100 56 -137 q 111 -2 111 -62 l 0 -2 l 0 205 l 206 205 l 206 5 "},d:{x_min:0,x_max:722,ha:836,o:"m 722 0 l 530 0 l 530 101 q 303 -26 449 -26 q 72 103 155 -26 q 0 373 0 214 q 72 642 0 528 q 305 775 156 775 q 433 743 373 775 q 530 656 492 712 l 530 1013 l 722 1013 l 722 0 m 361 600 q 234 523 280 600 q 196 372 196 458 q 233 220 196 286 q 358 143 278 143 q 489 216 442 143 q 530 369 530 280 q 491 522 530 456 q 361 600 443 600 "},"\xA8":{x_min:212,x_max:609,ha:933,o:"m 609 1046 l 453 1046 l 453 1216 l 609 1216 l 609 1046 m 369 1046 l 212 1046 l 212 1216 l 369 1216 l 369 1046 "},E:{x_min:0,x_max:761.109375,ha:824,o:"m 761 0 l 0 0 l 0 1013 l 734 1013 l 734 837 l 206 837 l 206 621 l 690 621 l 690 446 l 206 446 l 206 186 l 761 186 l 761 0 "},Y:{x_min:0,x_max:836,ha:931,o:"m 836 1013 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 "},'"':{x_min:0,x_max:357,ha:454,o:"m 357 604 l 225 604 l 225 988 l 357 988 l 357 604 m 132 604 l 0 604 l 0 988 l 132 988 l 132 604 "},"\u2039":{x_min:35.984375,x_max:791.671875,ha:828,o:"m 791 17 l 36 352 l 35 487 l 791 823 l 791 672 l 229 421 l 791 168 l 791 17 "},"\u201E":{x_min:0,x_max:483,ha:588,o:"m 206 5 q 150 -151 206 -88 q 0 -238 94 -213 l 0 -159 q 84 -100 56 -137 q 111 -2 111 -62 l 0 -2 l 0 205 l 206 205 l 206 5 m 483 5 q 427 -151 483 -88 q 277 -238 371 -213 l 277 -159 q 361 -100 334 -137 q 388 -2 388 -62 l 277 -2 l 277 205 l 483 205 l 483 5 "},\u03B4:{x_min:6,x_max:732,ha:835,o:"m 732 352 q 630 76 732 177 q 354 -25 529 -25 q 101 74 197 -25 q 6 333 6 174 q 89 581 6 480 q 323 690 178 690 q 66 864 201 787 l 66 1013 l 669 1013 l 669 856 l 348 856 q 532 729 461 789 q 673 566 625 651 q 732 352 732 465 m 419 551 q 259 496 321 551 q 198 344 198 441 q 238 208 198 267 q 357 140 283 140 q 484 203 437 140 q 526 344 526 260 q 499 466 526 410 q 419 551 473 521 "},\u03AD:{x_min:16.671875,x_max:652.78125,ha:742,o:"m 652 259 q 565 49 652 123 q 340 -25 479 -25 q 102 39 188 -25 q 16 197 16 104 q 45 299 16 250 q 134 390 75 348 q 58 456 86 419 q 25 552 25 502 q 120 717 25 653 q 322 776 208 776 q 537 710 456 776 q 625 508 625 639 l 445 508 q 415 585 445 563 q 327 608 386 608 q 254 590 293 608 q 215 544 215 573 q 252 469 215 490 q 336 453 280 453 q 369 455 347 453 q 400 456 391 456 l 400 308 l 329 308 q 247 291 280 308 q 204 223 204 269 q 255 154 204 172 q 345 143 286 143 q 426 174 398 143 q 454 259 454 206 l 652 259 m 579 1039 l 377 823 l 279 823 l 401 1039 l 579 1039 "},\u03C9:{x_min:0,x_max:945,ha:1051,o:"m 565 323 l 565 289 q 577 190 565 221 q 651 142 597 142 q 718 189 694 142 q 742 365 742 237 q 703 565 742 462 q 610 749 671 650 l 814 749 q 910 547 876 650 q 945 337 945 444 q 874 96 945 205 q 668 -29 793 -29 q 551 0 608 -29 q 470 78 495 30 q 390 0 444 28 q 276 -29 337 -29 q 69 96 149 -29 q 0 337 0 204 q 36 553 0 444 q 130 749 68 650 l 334 749 q 241 565 273 650 q 203 365 203 461 q 219 222 203 279 q 292 142 243 142 q 360 183 342 142 q 373 271 373 211 q 372 298 372 285 q 372 323 372 311 l 372 528 l 566 528 l 565 323 "},"\xB4":{x_min:0,x_max:132,ha:299,o:"m 132 604 l 0 604 l 0 988 l 132 988 l 132 604 "},"\xB1":{x_min:29,x_max:798,ha:828,o:"m 798 480 l 484 480 l 484 254 l 344 254 l 344 480 l 29 480 l 29 615 l 344 615 l 344 842 l 484 842 l 484 615 l 798 615 l 798 480 m 798 0 l 29 0 l 29 136 l 798 136 l 798 0 "},"|":{x_min:0,x_max:143,ha:240,o:"m 143 462 l 0 462 l 0 984 l 143 984 l 143 462 m 143 -242 l 0 -242 l 0 280 l 143 280 l 143 -242 "},\u03CB:{x_min:0,x_max:656,ha:767,o:"m 535 810 l 406 810 l 406 952 l 535 952 l 535 810 m 271 810 l 142 810 l 142 952 l 271 952 l 271 810 m 656 417 q 568 55 656 146 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 200 369 q 216 222 200 268 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 748 l 656 748 l 656 417 "},"\xA7":{x_min:0,x_max:633,ha:731,o:"m 633 469 q 601 356 633 406 q 512 274 569 305 q 570 197 548 242 q 593 105 593 152 q 501 -76 593 -5 q 301 -142 416 -142 q 122 -82 193 -142 q 43 108 43 -15 l 212 108 q 251 27 220 53 q 321 1 283 1 q 389 23 360 1 q 419 83 419 46 q 310 194 419 139 q 108 297 111 295 q 0 476 0 372 q 33 584 0 537 q 120 659 62 626 q 72 720 91 686 q 53 790 53 755 q 133 978 53 908 q 312 1042 207 1042 q 483 984 412 1042 q 574 807 562 921 l 409 807 q 379 875 409 851 q 307 900 349 900 q 244 881 270 900 q 218 829 218 862 q 324 731 218 781 q 524 636 506 647 q 633 469 633 565 m 419 334 q 473 411 473 372 q 451 459 473 436 q 390 502 430 481 l 209 595 q 167 557 182 577 q 153 520 153 537 q 187 461 153 491 q 263 413 212 440 l 419 334 "},b:{x_min:0,x_max:722,ha:822,o:"m 416 -26 q 289 6 346 -26 q 192 101 232 39 l 192 0 l 0 0 l 0 1013 l 192 1013 l 192 656 q 286 743 226 712 q 415 775 346 775 q 649 644 564 775 q 722 374 722 533 q 649 106 722 218 q 416 -26 565 -26 m 361 600 q 232 524 279 600 q 192 371 192 459 q 229 221 192 284 q 357 145 275 145 q 487 221 441 145 q 526 374 526 285 q 488 523 526 460 q 361 600 442 600 "},q:{x_min:0,x_max:722,ha:833,o:"m 722 -298 l 530 -298 l 530 97 q 306 -25 449 -25 q 73 104 159 -25 q 0 372 0 216 q 72 643 0 529 q 305 775 156 775 q 430 742 371 775 q 530 654 488 709 l 530 750 l 722 750 l 722 -298 m 360 601 q 234 527 278 601 q 197 378 197 466 q 233 225 197 291 q 357 144 277 144 q 488 217 441 144 q 530 370 530 282 q 491 523 530 459 q 360 601 443 601 "},\u03A9:{x_min:-.03125,x_max:1008.53125,ha:1108,o:"m 1008 0 l 589 0 l 589 199 q 717 368 670 265 q 764 580 764 471 q 698 778 764 706 q 504 855 629 855 q 311 773 380 855 q 243 563 243 691 q 289 360 243 458 q 419 199 336 262 l 419 0 l 0 0 l 0 176 l 202 176 q 77 355 123 251 q 32 569 32 459 q 165 908 32 776 q 505 1040 298 1040 q 844 912 711 1040 q 977 578 977 785 q 931 362 977 467 q 805 176 886 256 l 1008 176 l 1008 0 "},\u03CD:{x_min:0,x_max:656,ha:767,o:"m 656 417 q 568 55 656 146 q 326 -25 490 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 201 369 q 218 222 201 269 q 326 142 245 142 q 440 247 411 142 q 456 422 456 304 l 456 748 l 656 748 l 656 417 m 579 1039 l 378 823 l 279 823 l 401 1039 l 579 1039 "},z:{x_min:0,x_max:663.890625,ha:753,o:"m 663 0 l 0 0 l 0 154 l 411 591 l 25 591 l 25 749 l 650 749 l 650 584 l 245 165 l 663 165 l 663 0 "},"\u2122":{x_min:0,x_max:951,ha:1063,o:"m 405 921 l 255 921 l 255 506 l 149 506 l 149 921 l 0 921 l 0 1013 l 405 1013 l 405 921 m 951 506 l 852 506 l 852 916 l 750 506 l 643 506 l 539 915 l 539 506 l 442 506 l 442 1013 l 595 1012 l 695 625 l 794 1013 l 951 1013 l 951 506 "},\u03AE:{x_min:0,x_max:669,ha:779,o:"m 669 -278 l 469 -278 l 469 390 q 448 526 469 473 q 348 606 417 606 q 244 553 288 606 q 201 441 201 501 l 201 0 l 0 0 l 0 749 l 201 749 l 201 665 q 301 744 244 715 q 423 774 359 774 q 606 685 538 774 q 669 484 669 603 l 669 -278 m 495 1039 l 293 823 l 195 823 l 317 1039 l 495 1039 "},\u0398:{x_min:0,x_max:993,ha:1092,o:"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 133 883 0 733 q 497 1040 272 1040 q 861 883 722 1040 q 993 505 993 733 q 861 127 993 277 q 497 -29 722 -29 m 497 154 q 711 266 631 154 q 782 506 782 367 q 712 746 782 648 q 497 858 634 858 q 281 746 361 858 q 211 506 211 648 q 280 266 211 365 q 497 154 359 154 m 676 430 l 316 430 l 316 593 l 676 593 l 676 430 "},"\xAE":{x_min:3,x_max:1007,ha:1104,o:"m 507 -6 q 129 153 269 -6 q 3 506 3 298 q 127 857 3 713 q 502 1017 266 1017 q 880 855 740 1017 q 1007 502 1007 711 q 882 152 1007 295 q 507 -6 743 -6 m 502 934 q 184 800 302 934 q 79 505 79 680 q 184 210 79 331 q 501 76 302 76 q 819 210 701 76 q 925 507 925 331 q 820 800 925 682 q 502 934 704 934 m 782 190 l 639 190 q 627 225 632 202 q 623 285 623 248 l 623 326 q 603 411 623 384 q 527 439 584 439 l 388 439 l 388 190 l 257 190 l 257 829 l 566 829 q 709 787 654 829 q 772 654 772 740 q 746 559 772 604 q 675 497 720 514 q 735 451 714 483 q 756 341 756 419 l 756 299 q 760 244 756 265 q 782 212 764 223 l 782 190 m 546 718 l 388 718 l 388 552 l 541 552 q 612 572 584 552 q 641 635 641 593 q 614 695 641 672 q 546 718 587 718 "},"~":{x_min:0,x_max:851,ha:949,o:"m 851 968 q 795 750 851 831 q 599 656 730 656 q 406 744 506 656 q 259 832 305 832 q 162 775 193 832 q 139 656 139 730 l 0 656 q 58 871 0 787 q 251 968 124 968 q 442 879 341 968 q 596 791 544 791 q 691 849 663 791 q 712 968 712 892 l 851 968 "},\u0395:{x_min:0,x_max:761.546875,ha:824,o:"m 761 0 l 0 0 l 0 1012 l 735 1012 l 735 836 l 206 836 l 206 621 l 690 621 l 690 446 l 206 446 l 206 186 l 761 186 l 761 0 "},"\xB3":{x_min:0,x_max:467,ha:564,o:"m 467 555 q 393 413 467 466 q 229 365 325 365 q 70 413 134 365 q 0 565 0 467 l 123 565 q 163 484 131 512 q 229 461 190 461 q 299 486 269 461 q 329 553 329 512 q 281 627 329 607 q 187 641 248 641 l 187 722 q 268 737 237 722 q 312 804 312 758 q 285 859 312 837 q 224 882 259 882 q 165 858 189 882 q 135 783 140 834 l 12 783 q 86 930 20 878 q 230 976 145 976 q 379 931 314 976 q 444 813 444 887 q 423 744 444 773 q 365 695 402 716 q 439 640 412 676 q 467 555 467 605 "},"[":{x_min:0,x_max:347.21875,ha:444,o:"m 347 -300 l 0 -300 l 0 1013 l 347 1013 l 347 866 l 188 866 l 188 -154 l 347 -154 l 347 -300 "},L:{x_min:0,x_max:704.171875,ha:763,o:"m 704 0 l 0 0 l 0 1013 l 208 1013 l 208 186 l 704 186 l 704 0 "},\u03C3:{x_min:0,x_max:851.3125,ha:940,o:"m 851 594 l 712 594 q 761 369 761 485 q 658 83 761 191 q 379 -25 555 -25 q 104 87 208 -25 q 0 372 0 200 q 103 659 0 544 q 378 775 207 775 q 464 762 407 775 q 549 750 521 750 l 851 750 l 851 594 m 379 142 q 515 216 466 142 q 557 373 557 280 q 515 530 557 465 q 379 608 465 608 q 244 530 293 608 q 203 373 203 465 q 244 218 203 283 q 379 142 293 142 "},\u03B6:{x_min:0,x_max:622,ha:701,o:"m 622 -32 q 604 -158 622 -98 q 551 -278 587 -218 l 373 -278 q 426 -180 406 -229 q 446 -80 446 -131 q 421 -22 446 -37 q 354 -8 397 -8 q 316 -9 341 -8 q 280 -11 291 -11 q 75 69 150 -11 q 0 283 0 150 q 87 596 0 437 q 291 856 162 730 l 47 856 l 47 1013 l 592 1013 l 592 904 q 317 660 422 800 q 197 318 197 497 q 306 141 197 169 q 510 123 408 131 q 622 -32 622 102 "},\u03B8:{x_min:0,x_max:714,ha:817,o:"m 357 1022 q 633 833 534 1022 q 714 486 714 679 q 634 148 714 288 q 354 -25 536 -25 q 79 147 175 -25 q 0 481 0 288 q 79 831 0 679 q 357 1022 177 1022 m 510 590 q 475 763 510 687 q 351 862 430 862 q 233 763 272 862 q 204 590 204 689 l 510 590 m 510 440 l 204 440 q 233 251 204 337 q 355 131 274 131 q 478 248 434 131 q 510 440 510 337 "},\u039F:{x_min:0,x_max:995,ha:1092,o:"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 132 883 0 733 q 497 1040 270 1040 q 861 883 722 1040 q 995 505 995 733 q 862 127 995 277 q 497 -29 724 -29 m 497 154 q 711 266 632 154 q 781 506 781 365 q 711 745 781 647 q 497 857 632 857 q 283 747 361 857 q 213 506 213 647 q 282 266 213 365 q 497 154 361 154 "},\u0393:{x_min:0,x_max:703.84375,ha:742,o:"m 703 836 l 208 836 l 208 0 l 0 0 l 0 1012 l 703 1012 l 703 836 "}," ":{x_min:0,x_max:0,ha:375},"%":{x_min:0,x_max:1111,ha:1213,o:"m 861 484 q 1048 404 979 484 q 1111 228 1111 332 q 1048 51 1111 123 q 859 -29 979 -29 q 672 50 740 -29 q 610 227 610 122 q 672 403 610 331 q 861 484 741 484 m 861 120 q 939 151 911 120 q 967 226 967 183 q 942 299 967 270 q 861 333 912 333 q 783 301 811 333 q 756 226 756 269 q 783 151 756 182 q 861 120 810 120 m 904 984 l 316 -28 l 205 -29 l 793 983 l 904 984 m 250 984 q 436 904 366 984 q 499 730 499 832 q 436 552 499 626 q 248 472 366 472 q 62 552 132 472 q 0 728 0 624 q 62 903 0 831 q 250 984 132 984 m 249 835 q 169 801 198 835 q 140 725 140 768 q 167 652 140 683 q 247 621 195 621 q 327 654 298 621 q 357 730 357 687 q 329 803 357 772 q 249 835 301 835 "},P:{x_min:0,x_max:771,ha:838,o:"m 208 361 l 208 0 l 0 0 l 0 1013 l 450 1013 q 682 919 593 1013 q 771 682 771 826 q 687 452 771 544 q 466 361 604 361 l 208 361 m 421 837 l 208 837 l 208 544 l 410 544 q 525 579 480 544 q 571 683 571 615 q 527 792 571 747 q 421 837 484 837 "},\u0388:{x_min:0,x_max:1172.546875,ha:1235,o:"m 1172 0 l 411 0 l 411 1012 l 1146 1012 l 1146 836 l 617 836 l 617 621 l 1101 621 l 1101 446 l 617 446 l 617 186 l 1172 186 l 1172 0 m 313 1035 l 98 780 l 0 780 l 136 1035 l 313 1035 "},\u038F:{x_min:.4375,x_max:1189.546875,ha:1289,o:"m 1189 0 l 770 0 l 770 199 q 897 369 849 263 q 945 580 945 474 q 879 778 945 706 q 685 855 810 855 q 492 773 561 855 q 424 563 424 691 q 470 360 424 458 q 600 199 517 262 l 600 0 l 180 0 l 180 176 l 383 176 q 258 355 304 251 q 213 569 213 459 q 346 908 213 776 q 686 1040 479 1040 q 1025 912 892 1040 q 1158 578 1158 785 q 1112 362 1158 467 q 986 176 1067 256 l 1189 176 l 1189 0 m 314 1092 l 99 837 l 0 837 l 136 1092 l 314 1092 "},_:{x_min:61.109375,x_max:766.671875,ha:828,o:"m 766 -333 l 61 -333 l 61 -190 l 766 -190 l 766 -333 "},\u03AA:{x_min:-56,x_max:342,ha:503,o:"m 342 1046 l 186 1046 l 186 1215 l 342 1215 l 342 1046 m 101 1046 l -56 1046 l -56 1215 l 101 1215 l 101 1046 m 249 0 l 41 0 l 41 1012 l 249 1012 l 249 0 "},"+":{x_min:43,x_max:784,ha:828,o:"m 784 353 l 483 353 l 483 0 l 343 0 l 343 353 l 43 353 l 43 489 l 343 489 l 343 840 l 483 840 l 483 489 l 784 489 l 784 353 "},"\xBD":{x_min:0,x_max:1090,ha:1188,o:"m 1090 380 q 992 230 1090 301 q 779 101 886 165 q 822 94 784 95 q 924 93 859 93 l 951 93 l 973 93 l 992 93 l 1009 93 q 1046 93 1027 93 q 1085 93 1066 93 l 1085 0 l 650 0 l 654 38 q 815 233 665 137 q 965 376 965 330 q 936 436 965 412 q 869 461 908 461 q 806 435 831 461 q 774 354 780 409 l 659 354 q 724 505 659 451 q 870 554 783 554 q 1024 506 958 554 q 1090 380 1090 459 m 868 998 l 268 -28 l 154 -27 l 757 999 l 868 998 m 272 422 l 147 422 l 147 799 l 0 799 l 0 875 q 126 900 91 875 q 170 973 162 926 l 272 973 l 272 422 "},\u03A1:{x_min:0,x_max:771,ha:838,o:"m 208 361 l 208 0 l 0 0 l 0 1012 l 450 1012 q 682 919 593 1012 q 771 681 771 826 q 687 452 771 544 q 466 361 604 361 l 208 361 m 422 836 l 209 836 l 209 544 l 410 544 q 525 579 480 544 q 571 683 571 614 q 527 791 571 747 q 422 836 484 836 "},"'":{x_min:0,x_max:192,ha:289,o:"m 192 834 q 137 692 192 751 q 0 626 82 632 l 0 697 q 101 830 101 726 l 0 830 l 0 1013 l 192 1013 l 192 834 "},\u00AA:{x_min:0,x_max:350,ha:393,o:"m 350 625 l 245 625 q 237 648 241 636 q 233 672 233 661 q 117 611 192 611 q 33 643 66 611 q 0 727 0 675 q 116 846 0 828 q 233 886 233 864 q 211 919 233 907 q 168 931 190 931 q 108 877 108 931 l 14 877 q 56 977 14 942 q 165 1013 98 1013 q 270 987 224 1013 q 329 903 329 955 l 329 694 q 332 661 329 675 q 350 641 336 648 l 350 625 m 233 774 l 233 809 q 151 786 180 796 q 97 733 97 768 q 111 700 97 712 q 149 689 126 689 q 210 713 187 689 q 233 774 233 737 "},"\u0385":{x_min:57,x_max:584,ha:753,o:"m 584 810 l 455 810 l 455 952 l 584 952 l 584 810 m 521 1064 l 305 810 l 207 810 l 343 1064 l 521 1064 m 186 810 l 57 810 l 57 952 l 186 952 l 186 810 "},T:{x_min:0,x_max:809,ha:894,o:"m 809 831 l 509 831 l 509 0 l 299 0 l 299 831 l 0 831 l 0 1013 l 809 1013 l 809 831 "},\u03A6:{x_min:0,x_max:949,ha:1032,o:"m 566 0 l 385 0 l 385 121 q 111 230 222 121 q 0 508 0 340 q 112 775 0 669 q 385 892 219 875 l 385 1013 l 566 1013 l 566 892 q 836 776 732 875 q 949 507 949 671 q 838 231 949 341 q 566 121 728 121 l 566 0 m 566 285 q 701 352 650 285 q 753 508 753 419 q 703 658 753 597 q 566 729 653 720 l 566 285 m 385 285 l 385 729 q 245 661 297 717 q 193 516 193 604 q 246 356 193 427 q 385 285 300 285 "},j:{x_min:-45.828125,x_max:242,ha:361,o:"m 242 830 l 42 830 l 42 1013 l 242 1013 l 242 830 m 242 -119 q 180 -267 242 -221 q 20 -308 127 -308 l -45 -308 l -45 -140 l -24 -140 q 25 -130 8 -140 q 42 -88 42 -120 l 42 748 l 242 748 l 242 -119 "},\u03A3:{x_min:0,x_max:772.21875,ha:849,o:"m 772 0 l 0 0 l 0 140 l 368 526 l 18 862 l 18 1012 l 740 1012 l 740 836 l 315 836 l 619 523 l 298 175 l 772 175 l 772 0 "},"1":{x_min:197.609375,x_max:628,ha:828,o:"m 628 0 l 434 0 l 434 674 l 197 674 l 197 810 q 373 837 318 810 q 468 984 450 876 l 628 984 l 628 0 "},"\u203A":{x_min:36.109375,x_max:792,ha:828,o:"m 792 352 l 36 17 l 36 168 l 594 420 l 36 672 l 36 823 l 792 487 l 792 352 "},"<":{x_min:35.984375,x_max:791.671875,ha:828,o:"m 791 17 l 36 352 l 35 487 l 791 823 l 791 672 l 229 421 l 791 168 l 791 17 "},"\xA3":{x_min:0,x_max:716.546875,ha:814,o:"m 716 38 q 603 -9 658 5 q 502 -24 548 -24 q 398 -10 451 -24 q 239 25 266 25 q 161 12 200 25 q 77 -29 122 0 l 0 113 q 110 211 81 174 q 151 315 151 259 q 117 440 151 365 l 0 440 l 0 515 l 73 515 q 35 610 52 560 q 15 710 15 671 q 119 910 15 831 q 349 984 216 984 q 570 910 480 984 q 693 668 674 826 l 501 668 q 455 791 501 746 q 353 830 414 830 q 256 795 298 830 q 215 705 215 760 q 249 583 215 655 q 283 515 266 548 l 479 515 l 479 440 l 309 440 q 316 394 313 413 q 319 355 319 374 q 287 241 319 291 q 188 135 263 205 q 262 160 225 152 q 332 168 298 168 q 455 151 368 168 q 523 143 500 143 q 588 152 558 143 q 654 189 617 162 l 716 38 "},t:{x_min:0,x_max:412,ha:511,o:"m 412 -6 q 349 -8 391 -6 q 287 -11 307 -11 q 137 38 177 -11 q 97 203 97 87 l 97 609 l 0 609 l 0 749 l 97 749 l 97 951 l 297 951 l 297 749 l 412 749 l 412 609 l 297 609 l 297 191 q 315 152 297 162 q 366 143 334 143 q 389 143 378 143 q 412 143 400 143 l 412 -6 "},"\xAC":{x_min:0,x_max:704,ha:801,o:"m 704 93 l 551 93 l 551 297 l 0 297 l 0 450 l 704 450 l 704 93 "},\u03BB:{x_min:0,x_max:701.390625,ha:775,o:"m 701 0 l 491 0 l 345 444 l 195 0 l 0 0 l 238 697 l 131 1013 l 334 1013 l 701 0 "},W:{x_min:0,x_max:1291.671875,ha:1399,o:"m 1291 1013 l 1002 0 l 802 0 l 645 777 l 490 0 l 288 0 l 0 1013 l 215 1013 l 388 298 l 534 1012 l 757 1013 l 904 299 l 1076 1013 l 1291 1013 "},">":{x_min:36.109375,x_max:792,ha:828,o:"m 792 352 l 36 17 l 36 168 l 594 420 l 36 672 l 36 823 l 792 487 l 792 352 "},v:{x_min:0,x_max:740.28125,ha:828,o:"m 740 749 l 473 0 l 266 0 l 0 749 l 222 749 l 373 211 l 529 749 l 740 749 "},\u03C4:{x_min:.28125,x_max:618.734375,ha:699,o:"m 618 593 l 409 593 l 409 0 l 210 0 l 210 593 l 0 593 l 0 749 l 618 749 l 618 593 "},\u03BE:{x_min:0,x_max:640,ha:715,o:"m 640 -14 q 619 -157 640 -84 q 563 -299 599 -230 l 399 -299 q 442 -194 433 -223 q 468 -85 468 -126 q 440 -25 468 -41 q 368 -10 412 -10 q 333 -11 355 -10 q 302 -13 311 -13 q 91 60 179 -13 q 0 259 0 138 q 56 426 0 354 q 201 530 109 493 q 106 594 144 553 q 65 699 65 642 q 94 787 65 747 q 169 856 123 828 l 22 856 l 22 1013 l 597 1013 l 597 856 l 497 857 q 345 840 398 857 q 257 736 257 812 q 366 614 257 642 q 552 602 416 602 l 552 446 l 513 446 q 313 425 379 446 q 199 284 199 389 q 312 162 199 184 q 524 136 418 148 q 640 -14 640 105 "},"&":{x_min:-1,x_max:910.109375,ha:1007,o:"m 910 -1 l 676 -1 l 607 83 q 291 -47 439 -47 q 50 100 135 -47 q -1 273 -1 190 q 51 431 -1 357 q 218 568 104 505 q 151 661 169 629 q 120 769 120 717 q 201 951 120 885 q 382 1013 276 1013 q 555 957 485 1013 q 635 789 635 894 q 584 644 635 709 q 468 539 548 597 l 615 359 q 664 527 654 440 l 844 527 q 725 223 824 359 l 910 -1 m 461 787 q 436 848 461 826 q 381 870 412 870 q 325 849 349 870 q 301 792 301 829 q 324 719 301 757 q 372 660 335 703 q 430 714 405 680 q 461 787 461 753 m 500 214 l 318 441 q 198 286 198 363 q 225 204 198 248 q 347 135 268 135 q 425 153 388 135 q 500 214 462 172 "},\u039B:{x_min:0,x_max:894.453125,ha:974,o:"m 894 0 l 666 0 l 447 757 l 225 0 l 0 0 l 344 1013 l 547 1013 l 894 0 "},I:{x_min:41,x_max:249,ha:365,o:"m 249 0 l 41 0 l 41 1013 l 249 1013 l 249 0 "},G:{x_min:0,x_max:971,ha:1057,o:"m 971 -1 l 829 -1 l 805 118 q 479 -29 670 -29 q 126 133 261 -29 q 0 509 0 286 q 130 884 0 737 q 493 1040 268 1040 q 790 948 659 1040 q 961 698 920 857 l 736 698 q 643 813 709 769 q 500 857 578 857 q 285 746 364 857 q 213 504 213 644 q 285 263 213 361 q 505 154 365 154 q 667 217 598 154 q 761 374 736 280 l 548 374 l 548 548 l 971 548 l 971 -1 "},\u03B0:{x_min:0,x_max:655,ha:767,o:"m 583 810 l 454 810 l 454 952 l 583 952 l 583 810 m 186 810 l 57 809 l 57 952 l 186 952 l 186 810 m 516 1039 l 315 823 l 216 823 l 338 1039 l 516 1039 m 655 417 q 567 55 655 146 q 326 -25 489 -25 q 59 97 137 -25 q 0 369 0 192 l 0 748 l 200 748 l 201 369 q 218 222 201 269 q 326 142 245 142 q 439 247 410 142 q 455 422 455 304 l 455 748 l 655 748 l 655 417 "},"`":{x_min:0,x_max:190,ha:288,o:"m 190 654 l 0 654 l 0 830 q 55 970 0 909 q 190 1040 110 1031 l 190 969 q 111 922 134 952 q 88 836 88 892 l 190 836 l 190 654 "},"\xB7":{x_min:0,x_max:207,ha:304,o:"m 207 528 l 0 528 l 0 735 l 207 735 l 207 528 "},\u03A5:{x_min:-.21875,x_max:836.171875,ha:914,o:"m 836 1013 l 532 376 l 532 0 l 322 0 l 322 376 l 0 1013 l 208 1013 l 427 576 l 626 1013 l 836 1013 "},r:{x_min:0,x_max:431.9375,ha:513,o:"m 431 564 q 269 536 320 564 q 200 395 200 498 l 200 0 l 0 0 l 0 748 l 183 748 l 183 618 q 285 731 224 694 q 431 768 345 768 l 431 564 "},x:{x_min:0,x_max:738.890625,ha:826,o:"m 738 0 l 504 0 l 366 238 l 230 0 l 0 0 l 252 382 l 11 749 l 238 749 l 372 522 l 502 749 l 725 749 l 488 384 l 738 0 "},\u03BC:{x_min:0,x_max:647,ha:754,o:"m 647 0 l 477 0 l 477 68 q 411 9 448 30 q 330 -11 374 -11 q 261 3 295 -11 q 199 43 226 18 l 199 -278 l 0 -278 l 0 749 l 199 749 l 199 358 q 216 222 199 268 q 322 152 244 152 q 435 240 410 152 q 448 401 448 283 l 448 749 l 647 749 l 647 0 "},h:{x_min:0,x_max:669,ha:782,o:"m 669 0 l 469 0 l 469 390 q 449 526 469 472 q 353 607 420 607 q 248 554 295 607 q 201 441 201 501 l 201 0 l 0 0 l 0 1013 l 201 1013 l 201 665 q 303 743 245 715 q 425 772 362 772 q 609 684 542 772 q 669 484 669 605 l 669 0 "},".":{x_min:0,x_max:206,ha:303,o:"m 206 0 l 0 0 l 0 207 l 206 207 l 206 0 "},\u03C6:{x_min:-1,x_max:921,ha:990,o:"m 542 -278 l 367 -278 l 367 -22 q 99 92 200 -22 q -1 376 -1 206 q 72 627 -1 520 q 288 769 151 742 l 288 581 q 222 495 243 550 q 202 378 202 439 q 240 228 202 291 q 367 145 285 157 l 367 776 l 515 776 q 807 667 694 776 q 921 379 921 558 q 815 93 921 209 q 542 -22 709 -22 l 542 -278 m 542 145 q 672 225 625 145 q 713 381 713 291 q 671 536 713 470 q 542 611 624 611 l 542 145 "},";":{x_min:0,x_max:208,ha:306,o:"m 208 528 l 0 528 l 0 735 l 208 735 l 208 528 m 208 6 q 152 -151 208 -89 q 0 -238 96 -212 l 0 -158 q 87 -100 61 -136 q 113 0 113 -65 l 0 0 l 0 207 l 208 207 l 208 6 "},f:{x_min:0,x_max:424,ha:525,o:"m 424 609 l 300 609 l 300 0 l 107 0 l 107 609 l 0 609 l 0 749 l 107 749 q 145 949 107 894 q 328 1019 193 1019 l 424 1015 l 424 855 l 362 855 q 312 841 324 855 q 300 797 300 827 q 300 773 300 786 q 300 749 300 761 l 424 749 l 424 609 "},"\u201C":{x_min:0,x_max:468,ha:567,o:"m 190 631 l 0 631 l 0 807 q 55 947 0 885 q 190 1017 110 1010 l 190 947 q 88 813 88 921 l 190 813 l 190 631 m 468 631 l 278 631 l 278 807 q 333 947 278 885 q 468 1017 388 1010 l 468 947 q 366 813 366 921 l 468 813 l 468 631 "},A:{x_min:0,x_max:966.671875,ha:1069,o:"m 966 0 l 747 0 l 679 208 l 286 208 l 218 0 l 0 0 l 361 1013 l 600 1013 l 966 0 m 623 376 l 480 810 l 340 376 l 623 376 "},"6":{x_min:57,x_max:771,ha:828,o:"m 744 734 l 544 734 q 500 802 533 776 q 425 828 466 828 q 315 769 359 828 q 264 571 264 701 q 451 638 343 638 q 691 537 602 638 q 771 315 771 449 q 683 79 771 176 q 420 -29 586 -29 q 134 123 227 -29 q 57 455 57 250 q 184 865 57 721 q 452 988 293 988 q 657 916 570 988 q 744 734 744 845 m 426 128 q 538 178 498 128 q 578 300 578 229 q 538 422 578 372 q 415 479 493 479 q 303 430 342 479 q 264 313 264 381 q 308 184 264 240 q 426 128 352 128 "},"\u2018":{x_min:0,x_max:190,ha:289,o:"m 190 631 l 0 631 l 0 807 q 55 947 0 885 q 190 1017 110 1010 l 190 947 q 88 813 88 921 l 190 813 l 190 631 "},\u03CA:{x_min:-55,x_max:337,ha:389,o:"m 337 810 l 208 810 l 208 952 l 337 952 l 337 810 m 74 810 l -55 810 l -55 952 l 74 952 l 74 810 m 242 0 l 42 0 l 42 748 l 242 748 l 242 0 "},\u03C0:{x_min:.5,x_max:838.890625,ha:938,o:"m 838 593 l 750 593 l 750 0 l 549 0 l 549 593 l 287 593 l 287 0 l 88 0 l 88 593 l 0 593 l 0 749 l 838 749 l 838 593 "},\u03AC:{x_min:-1,x_max:722,ha:835,o:"m 722 0 l 531 0 l 530 101 q 433 8 491 41 q 304 -25 375 -25 q 72 104 157 -25 q -1 372 -1 216 q 72 643 -1 530 q 308 775 158 775 q 433 744 375 775 q 528 656 491 713 l 528 749 l 722 749 l 722 0 m 361 601 q 233 527 277 601 q 196 375 196 464 q 232 224 196 288 q 358 144 277 144 q 487 217 441 144 q 528 370 528 281 q 489 523 528 457 q 361 601 443 601 m 579 1039 l 377 823 l 279 823 l 401 1039 l 579 1039 "},O:{x_min:0,x_max:994,ha:1094,o:"m 497 -29 q 133 127 272 -29 q 0 505 0 277 q 131 883 0 733 q 497 1040 270 1040 q 860 883 721 1040 q 994 505 994 733 q 862 127 994 277 q 497 -29 723 -29 m 497 154 q 710 266 631 154 q 780 506 780 365 q 710 745 780 647 q 497 857 631 857 q 283 747 361 857 q 213 506 213 647 q 282 266 213 365 q 497 154 361 154 "},n:{x_min:0,x_max:669,ha:782,o:"m 669 0 l 469 0 l 469 452 q 442 553 469 513 q 352 601 412 601 q 245 553 290 601 q 200 441 200 505 l 200 0 l 0 0 l 0 748 l 194 748 l 194 659 q 289 744 230 713 q 416 775 349 775 q 600 700 531 775 q 669 509 669 626 l 669 0 "},"3":{x_min:61,x_max:767,ha:828,o:"m 767 290 q 653 51 767 143 q 402 -32 548 -32 q 168 48 262 -32 q 61 300 61 140 l 250 300 q 298 173 250 219 q 405 132 343 132 q 514 169 471 132 q 563 282 563 211 q 491 405 563 369 q 343 432 439 432 l 343 568 q 472 592 425 568 q 534 701 534 626 q 493 793 534 758 q 398 829 453 829 q 306 789 344 829 q 268 669 268 749 l 80 669 q 182 909 80 823 q 410 986 274 986 q 633 916 540 986 q 735 719 735 840 q 703 608 735 656 q 615 522 672 561 q 727 427 687 486 q 767 290 767 369 "},"9":{x_min:58,x_max:769,ha:828,o:"m 769 492 q 646 90 769 232 q 384 -33 539 -33 q 187 35 271 -33 q 83 224 98 107 l 282 224 q 323 154 286 182 q 404 127 359 127 q 513 182 471 127 q 563 384 563 248 q 475 335 532 355 q 372 315 418 315 q 137 416 224 315 q 58 642 58 507 q 144 877 58 781 q 407 984 239 984 q 694 827 602 984 q 769 492 769 699 m 416 476 q 525 521 488 476 q 563 632 563 566 q 521 764 563 709 q 403 826 474 826 q 297 773 337 826 q 258 649 258 720 q 295 530 258 577 q 416 476 339 476 "},l:{x_min:41,x_max:240,ha:363,o:"m 240 0 l 41 0 l 41 1013 l 240 1013 l 240 0 "},"\xA4":{x_min:40.265625,x_max:727.203125,ha:825,o:"m 727 792 l 594 659 q 620 552 620 609 q 598 459 620 504 l 725 331 l 620 224 l 491 352 q 382 331 443 331 q 273 352 322 331 l 144 224 l 40 330 l 167 459 q 147 552 147 501 q 172 658 147 608 l 40 794 l 147 898 l 283 759 q 383 776 330 776 q 482 759 434 776 l 620 898 l 727 792 m 383 644 q 308 617 334 644 q 283 551 283 590 q 309 489 283 517 q 381 462 335 462 q 456 488 430 462 q 482 554 482 515 q 455 616 482 588 q 383 644 429 644 "},\u03BA:{x_min:0,x_max:691.84375,ha:779,o:"m 691 0 l 479 0 l 284 343 l 196 252 l 196 0 l 0 0 l 0 749 l 196 749 l 196 490 l 440 749 l 677 749 l 416 479 l 691 0 "},"4":{x_min:53,x_max:775.21875,ha:828,o:"m 775 213 l 660 213 l 660 0 l 470 0 l 470 213 l 53 213 l 53 384 l 416 958 l 660 958 l 660 370 l 775 370 l 775 213 m 474 364 l 474 786 l 204 363 l 474 364 "},p:{x_min:0,x_max:722,ha:824,o:"m 415 -26 q 287 4 346 -26 q 192 92 228 34 l 192 -298 l 0 -298 l 0 750 l 192 750 l 192 647 q 289 740 230 706 q 416 775 347 775 q 649 645 566 775 q 722 375 722 534 q 649 106 722 218 q 415 -26 564 -26 m 363 603 q 232 529 278 603 q 192 375 192 465 q 230 222 192 286 q 360 146 276 146 q 487 221 441 146 q 526 371 526 285 q 488 523 526 458 q 363 603 443 603 "},"\u2021":{x_min:0,x_max:809,ha:894,o:"m 299 621 l 0 621 l 0 804 l 299 804 l 299 1011 l 509 1011 l 509 804 l 809 804 l 809 621 l 509 621 l 509 387 l 809 387 l 809 205 l 509 205 l 509 0 l 299 0 l 299 205 l 0 205 l 0 387 l 299 387 l 299 621 "},\u03C8:{x_min:0,x_max:875,ha:979,o:"m 522 142 q 657 274 620 163 q 671 352 671 316 l 671 748 l 875 748 l 875 402 q 806 134 875 240 q 525 -22 719 -1 l 525 -278 l 349 -278 l 349 -22 q 65 135 152 -1 q 0 402 0 238 l 0 748 l 204 748 l 204 352 q 231 240 204 295 q 353 142 272 159 l 353 922 l 524 922 l 522 142 "},\u03B7:{x_min:0,x_max:669,ha:779,o:"m 669 -278 l 469 -278 l 469 390 q 448 526 469 473 q 348 606 417 606 q 244 553 288 606 q 201 441 201 501 l 201 0 l 0 0 l 0 749 l 201 749 l 201 665 q 301 744 244 715 q 423 774 359 774 q 606 685 538 774 q 669 484 669 603 l 669 -278 "}},cssFontWeight:"bold",ascender:1216,underlinePosition:-100,cssFontStyle:"normal",boundingBox:{yMin:-333,xMin:-162,yMax:1216,xMax:1681},resolution:1e3,original_font_information:{postscript_name:"Helvetiker-Bold",version_string:"Version 1.00 2004 initial release",vendor_url:"http://www.magenta.gr",full_font_name:"Helvetiker Bold",font_family_name:"Helvetiker",copyright:"Copyright (c) Magenta ltd, 2004.",description:"",trademark:"",designer:"",designer_url:"",unique_font_identifier:"Magenta ltd:Helvetiker Bold:22-10-104",license_url:"http://www.ellak.gr/fonts/MgOpen/license.html",license_description:`Copyright (c) 2004 by MAGENTA Ltd. All Rights Reserved.\r
\r
Permission is hereby granted, free of charge, to any person obtaining a copy of the fonts accompanying this license ("Fonts") and associated documentation files (the "Font Software"), to reproduce and distribute the Font Software, including without limitation the rights to use, copy, merge, publish, distribute, and/or sell copies of the Font Software, and to permit persons to whom the Font Software is furnished to do so, subject to the following conditions: \r
\r
The above copyright and this permission notice shall be included in all copies of one or more of the Font Software typefaces.\r
\r
The Font Software may be modified, altered, or added to, and in particular the designs of glyphs or characters in the Fonts may be modified and additional glyphs or characters may be added to the Fonts, only if the fonts are renamed to names not containing the word "MgOpen", or if the modifications are accepted for inclusion in the Font Software itself by the each appointed Administrator.\r
\r
This License becomes null and void to the extent applicable to Fonts or Font Software that has been modified and is distributed under the "MgOpen" name.\r
\r
The Font Software may be sold as part of a larger software package but no copy of one or more of the Font Software typefaces may be sold by itself. \r
\r
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL MAGENTA OR PERSONS OR BODIES IN CHARGE OF ADMINISTRATION AND MAINTENANCE OF THE FONT SOFTWARE BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM OTHER DEALINGS IN THE FONT SOFTWARE.`,manufacturer_name:"Magenta ltd",font_sub_family_name:"Bold"},descender:-334,familyName:"Helvetiker",lineHeight:1549,underlineThickness:50};var _h={type:"change"},Yf={type:"start"},vh={type:"end"},Pl=new Pi,yh=new cn,Kg=Math.cos(70*un.DEG2RAD),Ft=new L,dn=2*Math.PI,mt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xf=1e-6,Il=class extends na{constructor(e,t=null){super(e,t),this.state=mt.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:qi.ROTATE,TWO:qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Ht,this._lastTargetPosition=new L,this._quat=new Ht().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wr,this._sphericalDelta=new Wr,this._scale=1,this._panOffset=new L,this._rotateStart=new ue,this._rotateEnd=new ue,this._rotateDelta=new ue,this._panStart=new ue,this._panEnd=new ue,this._panDelta=new ue,this._dollyStart=new ue,this._dollyEnd=new ue,this._dollyDelta=new ue,this._dollyDirection=new L,this._mouse=new ue,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jg.bind(this),this._onPointerDown=$g.bind(this),this._onPointerUp=Qg.bind(this),this._onContextMenu=a2.bind(this),this._onMouseWheel=n2.bind(this),this._onKeyDown=i2.bind(this),this._onTouchStart=r2.bind(this),this._onTouchMove=s2.bind(this),this._onMouseDown=e2.bind(this),this._onMouseMove=t2.bind(this),this._interceptControlDown=o2.bind(this),this._interceptControlUp=l2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_h),this.update(),this.state=mt.NONE}update(e=null){let t=this.object.position;Ft.copy(t).sub(this.target),Ft.applyQuaternion(this._quat),this._spherical.setFromVector3(Ft),this.autoRotate&&this.state===mt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=dn:n>Math.PI&&(n-=dn),r<-Math.PI?r+=dn:r>Math.PI&&(r-=dn),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Ft.setFromSpherical(this._spherical),Ft.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ft),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ft.length();a=this._clampDistance(o*this._scale);let c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new L(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Ft.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Pl.origin.copy(this.object.position),Pl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Pl.direction))<Kg?this.object.lookAt(this.target):(yh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Pl.intersectPlane(yh,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Xf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xf||this._lastTargetPosition.distanceToSquared(this.target)>Xf?(this.dispatchEvent(_h),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?dn/60*this.autoRotateSpeed*e:dn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ft.setFromMatrixColumn(t,0),Ft.multiplyScalar(-e),this._panOffset.add(Ft)}_panUp(e,t){this.screenSpacePanning===!0?Ft.setFromMatrixColumn(t,1):(Ft.setFromMatrixColumn(t,0),Ft.crossVectors(this.object.up,Ft)),Ft.multiplyScalar(e),this._panOffset.add(Ft)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Ft.copy(r).sub(this.target);let s=Ft.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(dn*this._rotateDelta.x/t.clientHeight),this._rotateUp(dn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ue,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function $g(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function jg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Qg(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vh),this.state=mt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function e2(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=mt.DOLLY;break;case Ui.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}break;case Ui.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=mt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=mt.PAN}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Yf)}function t2(i){switch(this.state){case mt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case mt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case mt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function n2(i){this.enabled===!1||this.enableZoom===!1||this.state!==mt.NONE||(i.preventDefault(),this.dispatchEvent(Yf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(vh))}function i2(i){this.enabled!==!1&&this._handleKeyDown(i)}function r2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case qi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=mt.TOUCH_ROTATE;break;case qi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=mt.TOUCH_PAN;break;default:this.state=mt.NONE}break;case 2:switch(this.touches.TWO){case qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=mt.TOUCH_DOLLY_PAN;break;case qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=mt.TOUCH_DOLLY_ROTATE;break;default:this.state=mt.NONE}break;default:this.state=mt.NONE}this.state!==mt.NONE&&this.dispatchEvent(Yf)}function s2(i){switch(this._trackPointer(i),this.state){case mt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case mt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case mt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case mt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=mt.NONE}}function a2(i){this.enabled!==!1&&i.preventDefault()}function o2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function l2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ua=new L;function Cn(i,e,t,n,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;ua.copy(e),ua[n]=0,ua.normalize();let l=.5*a/(a+o),u=1-ua.angleTo(i)/c;return Math.sign(ua[t])===1?u*l:o/(a+o)+l+l*(1-u)}var es=class i extends Jn{constructor(e=1,t=1,n=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new L,l=new L,u=new L(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,x=f.length/6,g=new L,m=.5/a;for(let p=0,S=0;p<f.length;p+=3,S+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[p+0]=u.x*Math.sign(c.x)+l.x*s,f[p+1]=u.y*Math.sign(c.y)+l.y*s,f[p+2]=u.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/x)){case 0:g.set(1,0,0),h[S+0]=Cn(g,l,"z","y",s,n),h[S+1]=1-Cn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),h[S+0]=1-Cn(g,l,"z","y",s,n),h[S+1]=1-Cn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),h[S+0]=1-Cn(g,l,"x","z",s,e),h[S+1]=Cn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),h[S+0]=1-Cn(g,l,"x","z",s,e),h[S+1]=1-Cn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),h[S+0]=1-Cn(g,l,"x","y",s,e),h[S+1]=1-Cn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),h[S+0]=Cn(g,l,"x","y",s,e),h[S+1]=1-Cn(g,l,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Mh(){let i=new wn(768,512),e=new ir({color:16777215}),t={value:0},n={value:0},r={value:new et},s=new fi,a=new cn(new L(0,1,0)),o={value:new bt(1,0,0,0)},c=new zt,l=new Et(new On(1200,1200),e);l.rotation.x=-Math.PI/2,l.receiveShadow=!0,(()=>{let sk=new Et(new On(2400,2400),e);sk.position.z=-26;l.add(sk)})(),e.onBeforeCompile=h=>{Object.assign(h.uniforms,{beach:t,lightCycle:o,clock:n,mirrorTex:{value:i.texture},mirrorMatrix:r}),h.vertexShader=`varying vec3 wPos;
`+h.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
wPos=(modelMatrix*vec4(position,1.)).xyz;`),h.fragmentShader=`
  varying vec3 wPos;
  uniform float clock,beach;
  uniform vec4 lightCycle;
  uniform sampler2D mirrorTex;
  uniform mat4 mirrorMatrix;
  float hash(vec2 p) {
    vec3 p3=fract(vec3(p.xyx)*.1031);
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
  }
  `+h.fragmentShader.replace("#include <color_fragment>",`
    vec2 p=wPos.xz;
    vec2 u=vec2(p.x*.88-p.y*.47,p.y*.88+p.x*.47);
    float t=clock;
    float soft=noise(p*.18+t*.041);
    float waves=noise(u*vec2(.68,4.)+vec2(.21*t,soft*2.+.55*t));
    float fine=noise(u*vec2(1.8,10.)+vec2(.21*t,-.48*t)+waves);
    float swell=noise(.063*p);
    float v=waves*.54+fine*.46;
    float shore=1.-smoothstep(.0,36.,p.y+swell*10.+soft*3.);
    vec3 sea=mix(vec3(.009,.268,.48),vec3(.014,.647,.58),clamp(shore*.94+swell*.36,0.,1.));
    sea*=.72+.27*soft+.28*v+.12*swell;
    if(lightCycle.w>1.5){
      // Reuse the wave noise for grazing, broken streaks without a mirror render.
      float depth=max(p.y-cameraPosition.z,1.);
      float side=(p.x-cameraPosition.x)/depth;
      float ripple=(waves-.5)*.19+(fine-.5)*.09;
      float lane=side+ripple;
      float reach=1.-smoothstep(58.,320.,depth);
      float crest=smoothstep(.46,.84,v);
      vec3 lamp=vec3(.014,.46,.83)*exp(-abs(lane+.105)*13.)
               +vec3(.15,.075,.55)*exp(-abs(lane-.15)*12.)
               +vec3(.24,.64,.89)*exp(-abs(lane)*26.);
      vec3 night=mix(vec3(.002,.008,.036),vec3(.009,.032,.093),v);
      night+=lamp*(.06+1.3*crest*crest)*reach;
      night+=vec3(.047,.104,.21)*smoothstep(.6,.9,fine)*reach;
      gl_FragColor=vec4(night,1.);
      #include <colorspace_fragment>
      return;
    }
    vec4 proj=mirrorMatrix*vec4(wPos,1.);
    vec2 uv=proj.xy/proj.w*.5+.5;
    uv+=vec2(waves-.5,v-.5)*vec2(.023,.092)+.007*(soft-.5);
    vec4 re=texture2D(mirrorTex,uv);
    sea=mix(sea,re.rgb*.7+sea*.13,re.a*clamp(.46+v*.2,.0,.73));
    float froth=1.-smoothstep(.02,.56,abs(p.y-.62-.5*soft));
    if(beach==0.&&abs(p.x+2.5)<12.)froth=max(froth,1.-smoothstep(.03,.52,abs(p.y+.56*wPos.y/.34-.92-.44*soft)));
    if(beach<0.)froth=0.; if(beach>.5&&p.y>0.){
      float x=p.x;
      float w=beach<1.5 ? 5.7+5.6*(1.-cos((x+8.)*.035)) :
       beach<2.5 ? 6.+9.5*exp(-(x+28.)*(x+28.)/441.)+6.7*exp(-(x-65.)*(x-65.)/625.) :
       6.4+3.2*(1.+sin(x*.058))+3.8*exp(-(x-25.)*(x-25.)/121.);
      float d=p.y+1.35*(wPos.y-.03)-w;
      froth=1.-smoothstep(.05,1.38,abs(d-.34-.79*soft+.35*sin(t+p.x*.55)));
      froth+=.38*(1.-smoothstep(.03,.61,abs(d-2.61-soft*1.48+sin(t+p.x*.39))));
      sea=mix(vec3(.14,.77,.69),sea,smoothstep(0.,8.,d));
    }
    sea+=vec3(.63,.87,.94)*(smoothstep(.768,.96,v)*.78+froth*(.27+.39*fine));
    float day=lightCycle.x,glow=lightCycle.y,morning=lightCycle.z;
    float view=lightCycle.w;
    vec3 twilight=mix(vec3(.34,.092,.146),vec3(.26,.16,.29),morning);
    float across=mix(p.x+11.-22.*morning+.22*(p.y-34.),(p.x-cameraPosition.x)*85./max(14.,p.y-cameraPosition.z),view);
    float band=abs(across+4.7*(waves-.5)+2.2*(soft-.5));
    float streak=exp(-.089*band);
    sea=mix(sea*vec3(.09,.11,.25),sea,day);
    sea=mix(sea,twilight*(.62+.55*v)+vec3(.74,.21,.05)*streak*.58,glow*.84);
    diffuseColor.rgb=sea;
  `).replace("#include <opaque_fragment>",`
    float shine=smoothstep(.51,.84,v)*exp(-.16*band);
    outgoingLight+=glow*vec3(1.,.55,.14)*(shine*1.8+.09*streak);
    outgoingLight+=re.rgb*re.a*(1.-day)*.46;
    #include <opaque_fragment>
  `)};let u=-10,f="";function d(h,x,g,m){n.value=m;if(o.value.w>1.5)return;let p=g.matrixWorld.elements.join()+g.zoom+g.right+l.position.y.toFixed(2);if(f===p&&m-u<(window.__droneGrp&&window.__droneGrp.visible?.5:.13))return;f=p,u=m;let S=l.position.y,_=g.isPerspectiveCamera?c:s;_.copy(g),_.position.y=2*S-g.position.y;let y=g.getWorldDirection(new L);y.y*=-1,_.up.set(0,-1,0),_.lookAt(y.add(_.position)),_.updateMatrixWorld(),r.value.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),a.constant=-S+.02,l.visible=!1,h.clippingPlanes=[a],h.setRenderTarget(i),h.render(x,_),h.setRenderTarget(null),l.visible=!0,h.clippingPlanes=[]}return{mesh:l,reflect:d,beach:t,cycle:o}}function Sh(i,e){
 const t=new zt(53,1,.3,1800),n={value:0},r={value:0};
 const skyUniforms={
  lightCycle:e,cloud:r,storm:{value:0},seconds:{value:0},
  sunDir:{value:new _t(0,0,1)},moonDir:{value:new _t(0,-1,0)},
  moonLight:{value:new _t(1,0,0)},meteor:{value:new _t(-2,0,0)}
 };
 const s=new Et(new nr(1300,48,28),new gn({side:Xt,depthWrite:false,uniforms:skyUniforms,
 vertexShader:`
 varying vec3 ray;
 void main(){
  ray=position;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`
 varying vec3 ray;
 uniform vec4 lightCycle;
 uniform vec3 sunDir,moonDir,moonLight,meteor;
 uniform float seconds,cloud,storm;
 float hash21(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 float field(vec2 p){
  vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),u.x),
    mix(hash21(i+vec2(0,1)),hash21(i+1.),u.x),u.y);
 }
 float billow(vec2 p){
  mat2 m=mat2(1.67,1.28,-1.28,1.67);
  float f=.53*field(p);p=m*p+5.3;
  f+=.27*field(p);p=m*p-8.;
  f+=.135*field(p);return f+.065*field(m*p);
 }
 float stars(vec2 p,float rate){
  vec2 i=floor(p),q=fract(p)-.18-.64*vec2(hash21(i+13.),hash21(i+71.));
  float h=hash21(i),b=.63+.37*sin(seconds*(1.3+2.3*h)+h*530.);
  float radius=max(fwidth(p.x)*.68,.024+.035*hash21(i+7.));
  return step(rate,h)*b*(1.-smoothstep(.0,radius,length(q)));
 }
 void main(){
  vec3 d=normalize(ray);
  float h=max(d.y,0.),day=lightCycle.x,glow=lightCycle.y;
  float night=1.-smoothstep(-.21,-.015,sunDir.y);
  float ds=length(d-sunDir),dm=length(d-moonDir);
  float above=smoothstep(-.004,.003,d.y);
  vec3 horizon=mix(vec3(.026,.05,.116),vec3(.65,.84,.98),day);
  vec3 zenith=mix(vec3(.002,.006,.026),vec3(.035,.29,.74),day);
  vec3 flame=mix(vec3(1.,.19,.054),vec3(1.,.44,.19),lightCycle.z);
  horizon=mix(horizon,flame,glow*(.44+.56*exp(-ds)));
  vec3 c=mix(horizon,zenith,smoothstep(-.04,.68,h));
  c+=glow*vec3(.33,.049,.084)*exp(-abs(h-.12)*9.);
  vec2 starPlane=d.xz/(1.+h);
  float spark=stars(starPlane*66.,.84)+.43*stars(starPlane*119.+4.8,.85);
  c+=vec3(.84,.9,1.)*spark*night*smoothstep(.018,.17,h);
  if(meteor.x>=0.&&meteor.x<1.){
   vec2 radial=normalize(meteor.yz);
   vec2 axis=.6*radial+.8*vec2(-radial.y,radial.x);
   vec2 q=(starPlane-meteor.yz)*mat2(axis,vec2(-axis.y,axis.x));
   float tail=meteor.x*.26-q.x;
   float trail=exp(-abs(q.y)*820.)*exp(-max(tail,0.)*39.)*smoothstep(-.002,.001,tail);
   c+=vec3(.67,.84,1.)*night*above*sin(meteor.x*3.14159)*(trail*2.+exp(-length(vec2(tail,q.y))*450.)*3.);
  }
  c+=vec3(1.,.54,.21)*exp(-ds*12.)*above*(.25+glow);
  c+=vec3(1.,.78,.42)*exp(-ds*38.)*above;
  c=mix(c,mix(vec3(2.,1.96,1.63),vec3(2.,.87,.23),glow),
    above*(1.-smoothstep(.029,.032,ds)));
  if(dm<.28&&moonDir.y>-.04){
   vec3 east=normalize(cross(vec3(0.,1.,0.),moonDir));
   vec3 up=cross(moonDir,east);
   vec2 q=vec2(dot(d,east),dot(d,up))/.031;
   float z=sqrt(max(0.,1.-dot(q,q)));
   float lit=smoothstep(-.028,.028,dot(vec3(q,z),moonLight));
   float rock=.49+.35*field(q*4.)+.16*field(q*17.)+.12*z;
   float phase=.5+.5*moonLight.z;
   c+=vec3(.21,.31,.53)*exp(-dm*22.)*phase*night*above;
   c=mix(c,vec3(1.29,1.23,1.08)*rock,lit*(1.-smoothstep(.94,1.,length(q)))*above*(.2+.8*night));
  }
  vec2 p=d.xz/(h+.15)*1.39+seconds*vec2(.009,.0035)*(1.+storm*2.);
  float f=billow(p),edge=.79-.59*cloud;
  float mask=smoothstep(edge-.08,edge+.12,f)*smoothstep(.0,.105,h);
  mask=max(mask,storm*.92);
  vec3 shade=mix(vec3(.42,.58,.74),vec3(.045,.069,.114),storm);
  vec3 top=mix(vec3(1.,.99,.94),vec3(.27,.32,.4),storm);
  vec3 bank=mix(top,shade,smoothstep(edge-.06,edge+.27,f));
  bank=mix(vec3(.019,.029,.062)+.036*bank,bank,day);
  bank=mix(bank,flame*.64+vec3(.39,.18,.18),glow*(1.-storm)*.72);
  c=mix(c,bank,mask);
  c=mix(c,vec3(.16,.21,.28)*(.13+.87*day),storm*.48);
  if(lightCycle.w>1.5)c*=vec3(.23,.31,.48);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`}));
 let lastMinute='',nextMeteor=0,shoot=-100,cruising=false,aim=null;
 const rad=Math.PI/180;
 function updateSky(region,date,hour,wx,time,ride,manual){
  if(!manual)s.scale.setScalar(1);cruising=ride;s.visible=!!a||ride||manual;
  if(!s.visible){aim=null;return}
  const U=skyUniforms;
  const key=region+date+':'+Math.floor(hour*60);
  if(key!==lastMinute&&window.Astronomy){
   const A=window.Astronomy,[lat,lon]=ba[region],obs=new A.Observer(lat,lon,6);
   const when=new Date(Date.parse(date+'T00:00:00+09:00')+hour*3600000);
   function horizontal(body,v){
    const eq=A.Equator(body,when,obs,true,true);
    const hor=A.Horizon(when,obs,eq.ra,eq.dec,'normal');
    // The postcard map faces out to sea. Local north rotates with the coastline.
    const bearing=({busan:180,haeundae:150,sokcho:90,jeju:0,yeosu:180,mokpo:225})[region]??270;
    const az=(hor.azimuth-bearing)*rad,alt=hor.altitude*rad;
    v.set(-Math.sin(az)*Math.cos(alt),Math.sin(alt),Math.cos(az)*Math.cos(alt))
   }
   const sun=U.sunDir.value,moon=U.moonDir.value;
   horizontal('Sun',sun);horizontal('Moon',moon);
   const right=new _t(0,1,0).cross(moon).normalize(),up=moon.clone().cross(right);
   const phase=A.Illumination('Moon',when).phase_fraction;
   U.moonLight.value.set(sun.dot(right),sun.dot(up),0).normalize().multiplyScalar(2*Math.sqrt(phase*(1-phase)));
   U.moonLight.value.z=2*phase-1;
   lastMinute=key
  }
  U.seconds.value=time;
  U.storm.value=wx.rain?.91:wx.snow?.64:wx.fog?.55:Math.max(0,((wx.cloud||0)-.64)*1.5);
  r.value=Math.min(1,Math.max(wx.cloud||0,U.storm.value));
  if(time>=nextMeteor){
   if(nextMeteor&&U.sunDir.value.y<-.12&&r.value<.76){
    shoot=time;
    const forward=(manual?freeCamera:t).getWorldDirection(new _t);
    const theta=Math.atan2(forward.z,forward.x)+Math.random()*.26-.13;
    const radius=.61+Math.random()*.13;
    U.meteor.value.set(0,Math.cos(theta)*radius+Math.sin(theta)*.105,Math.sin(theta)*radius-Math.cos(theta)*.105)
   }
   nextMeteor=time+17+Math.random()*29
  }
  U.meteor.value.x=(time-shoot)/1.14
 }
 // Orbit controls continue to drive the map camera. Above the old tilt limit
 // use its heading and zoom with a perspective lens, keeping the eye over water.
 const freeCamera=new zt(60,1,.24,3200);
 function horizon(map,target,phi,azimuth){
  const aspect=(map.right-map.left)/(map.top-map.bottom);
  const blend=un.smoothstep(phi,1.12,1.68);
  const halfHeight=(map.top-map.bottom)/(2*map.zoom);
  const lens=(aspect<.8?71:aspect>2?47:58)*Math.PI/360/Math.sqrt(Math.max(1,map.zoom/.55));
  const invDistance=(.055+.945*blend)*Math.tan(lens)/halfHeight;
  const distance=1/invDistance;
  const fov=2*Math.atan(halfHeight*invDistance)*180/Math.PI;
  const radius=(1-blend)*distance+blend*92;
  const horizontal=radius*Math.sin(Math.min(phi,Math.PI/2));
  const eye=freeCamera.position;
  eye.set(target.x+horizontal*Math.sin(azimuth),
    Math.max(0,target.y)+(1-blend)*Math.max(0,distance*Math.cos(phi))+blend*16,
    target.z+horizontal*Math.cos(azimuth));
  freeCamera.fov=fov;freeCamera.aspect=aspect;
  freeCamera.near=Math.max(.24,distance-410);
  freeCamera.far=distance+1750;
  freeCamera.updateProjectionMatrix();
  freeCamera.lookAt(eye.x-Math.sin(phi)*Math.sin(azimuth),
    eye.y-Math.cos(phi),eye.z-Math.sin(phi)*Math.cos(azimuth));
  freeCamera.updateMatrixWorld();
  s.position.copy(eye);s.scale.setScalar(Math.max(1,(distance+510)/1300));
  return freeCamera
 }
 function deck(eye,yaw,pitch){
  const target=aim&&skyUniforms[aim].value;
  const dir=target&&target.y>-.034?target:null;
  const tilt=dir?Math.min(1.48,Math.asin(dir.y)+.14):.105+pitch;
  const heading=dir?Math.atan2(-dir.z,dir.x):yaw;
  t.position.copy(eye);
  t.lookAt(eye.x+Math.cos(heading)*Math.cos(tilt),eye.y+Math.sin(tilt),eye.z-Math.sin(heading)*Math.cos(tilt));
  t.updateMatrixWorld();s.position.copy(eye);return t
 }
 if(document.body.dataset.coast==='incheon'){
  const btn=document.createElement('button');
  btn.id='cruiseSkyView';btn.hidden=true;document.body.appendChild(btn);
  btn.onclick=()=>{aim=aim?null:btn.dataset.target};
  window.addEventListener('pointerdown',ev=>{if(cruising&&ev.target!==btn)aim=null},true);
  const refresh=()=>{
   const target=skyUniforms.sunDir.value.y>-.031?'sunDir':skyUniforms.moonDir.value.y>-.031&&skyUniforms.moonLight.value.z>-.998?'moonDir':'';
   btn.hidden=!cruising||!window.__mgCruiseStart||!target;
   if(!btn.hidden){
    if(aim)aim=target;btn.dataset.target=target;
    const label=aim?'항로 보기':target==='sunDir'?'해 보기':'달 보기';
    if(btn.textContent!==label)btn.textContent=label
   }else aim=null
  };
  setInterval(refresh,250)
 }
s.visible=!1,s.renderOrder=-1,i.add(s);let a="",o;function c(f){t.aspect=f,t.fov=f<.7?66:f>2?44:53,t.updateProjectionMatrix()}function l(f,d){a=f,o=d,s.visible=!!a}function u(f,d,h){if(!a)return null;
 if(a==="drone-sea"){
  const tan=Math.tan(t.fov*Math.PI/360),angle=Math.atan(.57*tan);
  const height=Math.max(110,102/t.aspect),dist=height/(2*tan);
  const shoreZ=o==="haeundae"?85:43;
  t.position.set(-6,5.6,shoreZ);t.lookAt(-6,5.6+Math.tan(angle),shoreZ+1);
  const fleet=window.__droneGrp;
  if(fleet){
   const y=.092*height,cs=Math.cos(angle),sn=Math.sin(angle);
   fleet.position.set(-6,5.6+dist*sn+y*cs,shoreZ+dist*cs-y*sn);
   fleet.rotation.set(angle,Math.PI,0,"YXZ");
  }
  n.value=h+(t.position.y-f)/600;r.value=d;s.position.copy(t.position);t.updateMatrixWorld();return t
 }
 if(a==="gondola"){
  window.WolmiPark.frame(t);
  n.value=h+(t.position.y-f)/600;r.value=d;s.position.copy(t.position);t.updateMatrixWorld();return t
 }
 let x=a==="night",g=o==="busan"?6:o==="haeundae"?-6:o==="incheon"?6:0,m=o==="incheon"?14:o==="masian"?9:4;return x?(t.position.set(13,17,t.aspect<.75?99:79),t.lookAt(0,4,7)):(t.position.set(g,o==="busan"?11:5,m),t.lookAt(g,t.position.y-9,m+100)),n.value=h+(t.position.y-f)/600,r.value=d,s.position.copy(t.position),t.updateMatrixWorld(),t}return{frame:u,set:l,resize:c,updateSky,deck,horizon,get active(){return!!a}}}var c2={busan:{sail:{x:-3,z:29.9,half:11,r:5,speed:2.65,phase:.11,dir:1},motor:{x:2,z:60,half:16,r:7.8,speed:4.85,phase:.89,dir:-1}},haeundae:{sail:{x:-5,z:57,half:17,r:8.2,speed:2.94,phase:.09,dir:1},motor:{x:5,z:33.8,half:11,r:7.2,speed:4.48,phase:.4,dir:-1}}};function f2(i,e){let{x:t,z:n,half:r,r:s,speed:a,phase:o,dir:c}=c2[i][e?"sail":"motor"],l=[];for(let S of[1,-1]){for(let _=0;_<8;_++)l.push(new L(t+S*r*(_/4-1),0,n-S*s));for(let _=0;_<8;_++){let y=Math.PI*_/8;l.push(new L(t+S*(r+s*Math.sin(y)),0,n-S*s*Math.cos(y)))}}c<0&&l.reverse();let u=new Hr(l,!0),f=640;u.arcLengthDivisions=f;let d=u.getSpacedPoints(f),h=u.getLength()/f,x=S=>d[(S+f)%f],g=Array.from({length:f},(S,_)=>x(_+9).clone().sub(x(_-9)).normalize()),m=[],p=0;for(let S=0;S<f;S++){let _=g[(S+f-14)%f],y=g[(S+14)%f],T=un.clamp((_.x*y.z-_.z*y.x)*s/(h*28),-1,1),A=1-.39*Math.abs(T);m.push({time:p,turn:T,throttle:A}),p+=h/(a*A)}return(S,_)=>{let y=un.euclideanModulo(S+o*p,p),T=0,A=f;for(;A-T>1;){let P=T+A>>1;m[P].time<=y?T=P:A=P}let E=T,R=A%f,b=(y-m[E].time)/((m[A]?.time??p)-m[E].time),v=(P,U)=>P+(U-P)*b;return _.x=v(d[E].x,d[R].x),_.z=v(d[E].z,d[R].z),_.dx=v(g[E].x,g[R].x),_.dz=v(g[E].z,g[R].z),_.turn=v(m[E].turn,m[R].turn),_.throttle=v(m[E].throttle,m[R].throttle),_}}function u2(i,e,t,n,r){let s=e.scale.x,a=t?5.7:6.3,o=new Pt,c=[],l=[],u=t?812:329,f=()=>(u=Math.imul(1664525,u)+1013904223>>>0)/4294967296;for(let _ of[-1,1,0]){let y=_?170:t?90:210;for(let T=0;T<y;T++){let A=l.length*5;for(let E=1;E<=4;E++)c.push(A,A+E,A+E%4+1);l.push({side:_,phase:(T+f())/y,spread:f()-.5,width:.16+f()*.41,length:.33+f()*.72,opacity:.52+f()*.46})}}let d=(_,y)=>{let T=new Dt(new Float32Array(l.length*5*y),y);return o.setAttribute(_,T.setUsage(pi)),T},h=d("position",3),x=d("color",4);o.setIndex(c);let g=new Zn({vertexColors:!0,transparent:!0,depthWrite:!1,side:An});g.forceSinglePass=!0;let m=new Et(o,g);m.name=e.name+"-wake",m.frustumCulled=!1;let p={};function S(_,y){m.position.y=y+.045,g.color.setRGB(1-r.value*.68,1-r.value*.47,1-r.value*.32);let T=0;for(let A of l){let E=(_/a+A.phase)%1,R=A.side;n(_-E*a,p);let b=Math.sin(_*2.6+43*A.phase)*.12,v=E*p.throttle*p.throttle,P=R?R*(1.26+v*(t?3.2:5.4))+A.spread*(.66+1.5*v):A.spread*(1.95+v*3),U=s*(P+b),O=s*(R?4.05:4.9)+v*2.5,B=p.x-p.dx*O-p.dz*U,X=p.z-p.dz*O+p.dx*U,k=A.length*(1+.5*E),ne=A.width*(t?.86:1.18),G=p.dx+R*.21*p.dz,he=p.dz-R*.21*p.dx,Ae=un.smoothstep(X,21.4,24.3)*(i==="busan"?un.smoothstep(Math.abs(X-43),6,9):1)*A.opacity*(1-E*E)*(1-E*.56)*p.throttle*(R?1:t?.46:.88);h.setXYZ(T,B,0,X),h.setXYZ(T+1,B+k*G,0,X+k*he),h.setXYZ(T+2,B-ne*he,0,X+ne*G),h.setXYZ(T+3,B-k*G,0,X-k*he),h.setXYZ(T+4,B+ne*he,0,X-ne*G),x.setXYZW(T,.94,1,1,Ae);for(let Be=1;Be<=4;Be++)x.setXYZW(T+Be,.43,.88,1,0);T+=5}h.needsUpdate=x.needsUpdate=!0}return{mesh:m,update:S}}function bh(i,e,t,n){let r=f2(i,t),s=u2(i,e,t,r,n),a={};function o(c,l){r(c,a);let u=(t?.042:.025)*Math.sin(1.52*c+a.z*.23);e.position.set(a.x,l+.074*Math.sin(1.81*c+a.x*.13),a.z),e.rotation.set(u-a.turn*(t?.068:.105),-Math.atan2(a.dz,a.dx),.016*Math.cos(c*1.31)+(t?0:.035*a.throttle),"YXZ"),s.update(c,l)}return{move:o,mesh:s.mesh}}function wh(i){let e={},t=0,n=2350,r=new Float32Array(n*6),s=new Float32Array(n*3),a=Float32Array.from({length:n*4},()=>Math.random()),o=new Pt,c=new Pt;o.setAttribute("position",new Dt(r,3).setUsage(pi)),c.setAttribute("position",new Dt(s,3).setUsage(pi));let l=new Us(o,new Or({color:12576255,transparent:!0,opacity:.37,depthWrite:!1})),u=new qs(c,new Br({size:2.25,sizeAttenuation:!1,transparent:!0,opacity:.61,depthWrite:!1}));u.material.onBeforeCompile=h=>h.fragmentShader=h.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
 if(distance(gl_PointCoord,vec2(.5))>.48) discard;`),l.frustumCulled=u.frustumCulled=!1,i.add(l,u);function f(h){e=h,l.visible=!!h.rain,u.visible=!!h.snow,t=(h.fog?.54:(h.dust||0)*.37)*((h.rain||h.snow)?.62:1),i.fog=t>.01?new Is(h.fog?13163235:13482903,108,108+112/t):null}f({});const dawnMist=new Is(0xc8d8e0,136,560);
 function d(h,x,dawn){
  if(t<=.01){
   const density=dawn.z*dawn.y;
   if(density>.08){dawnMist.far=136+320/density;i.fog=dawnMist}
   else if(i.fog===dawnMist)i.fog=null
  }
  if(!l.visible&&!u.visible)return;let g=l.visible,m=Math.min(g?2050:1680,Math.floor((g?1280:1040)+Math.sqrt(Math.max(0,e.precip||0))*306)),p=e.dir*Math.PI/180,S=Math.min(8,e.wind*.19),_=-Math.sin(p)*S,y=Math.cos(p)*S,T=(E,R)=>E-R*Math.floor(E/R),A=g?o:c;for(let E=0;E<m;E++){let R=E*4,b=a[R+3]+.64,v=T(a[R]*182+_*h*b,182)-91+(g?0:Math.sin(h*b+123*E)*1.17),P=T(a[R+1]*150+y*h*b,150)-64,U=T(a[R+2]*56-(g?31:3.1)*h*b,56)+(P<0?0:x);if(g){let O=E*6;r[O]=v,r[O+1]=U,r[O+2]=P,r[O+3]=v-_*.032,r[O+4]=U+1.06*b,r[O+5]=P-y*.032}else s[E*3]=v,s[E*3+1]=U,s[E*3+2]=P}A.attributes.position.needsUpdate=!0,A.setDrawRange(0,m*(g?2:1))}return{set:f,animate:d}}var d2=new Rl().parse(gh),st=Math.PI,Yt=2*st,_t=L,Dl=213;function J(){return Dl=Math.imul(1664525,Dl)+1013904223>>>0,Dl/4294967296}var xt=i=>i[Math.floor(J()*i.length)],ie=16775657,ht=3426650,ql=2503744,mi=12023110,yt=15545639,Ct=16758831,Bi=1668547,jt=3629176,Ol=new Jn,xi=new Ys(1,1),sn=new Bs(1),Gt=new ci(1,1,1,12),We=new nr(1,12,8),Jf=new Js({roughness:.89}),h2={};function Pn(i,e){return h2[i]??=e()}var Oi,da,ts,Fl,Kf={value:0};Jf.onBeforeCompile=i=>{i.uniforms.night=Kf,i.fragmentShader=`uniform float night;
`+i.fragmentShader.replace("#include <emissivemap_fragment>",`
  #include <emissivemap_fragment>
  vec3 c=diffuseColor.rgb;
  if(distance(c,vec3(.0382,.117,.188))<.003||distance(c,vec3(.082,.227,.314))<.01) {
    totalEmissiveRadiance+=vec3(.87,.48,.14)*night;
  }
  if(distance(c,vec3(1.,.679,.188))<.01||distance(c,vec3(1.,.905,.558))<.01||distance(c,vec3(.965,.905,.665))<.015)
    totalEmissiveRadiance+=vec3(2.,1.38,.54)*night;
  if(distance(c,vec3(1.,.527,.029))<.01)totalEmissiveRadiance+=c*night;
 `)};
const surfaceWeather={value:new _t()},lampPoints={value:Array.from({length:16},()=>new _t(500,0,500))};
const plainCoast=Jf.onBeforeCompile;
Jf.onBeforeCompile=shader=>{
 plainCoast(shader);
 shader.uniforms.surfaceWeather=surfaceWeather;
 shader.uniforms.lampPoints=lampPoints;
 const vary='varying vec4 coastTop;\n';
 shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 coastTop=vec4(0.);
 #ifdef USE_INSTANCING
 mat4 worldPart=modelMatrix*instanceMatrix;
 vec3 upPart=normalize(worldPart[1].xyz);
 float span=max(length(worldPart[0].xyz),length(worldPart[2].xyz));
 coastTop=vec4((worldPart*vec4(position,1.)).xyz,step(1.05,span)*smoothstep(.72,.96,normal.y*upPart.y));
 #endif
 `);
 shader.fragmentShader=vary+'uniform vec3 surfaceWeather;uniform vec3 lampPoints[16];\n'+shader.fragmentShader.replace('#include <color_fragment>',`
 #include <color_fragment>
 float rainGloss=0.;
 vec2 groundPt=coastTop.xz;
 if(coastTop.w>.01 && coastTop.y>-.16 && surfaceWeather.x+surfaceWeather.y>.001){
   vec2 drift=groundPt*.68;
   drift+=vec2(sin(drift.y*1.38),cos(drift.x*1.27));
   float pattern=.52+.18*sin(drift.x)*cos(drift.y)+.13*cos(drift.y*2.1+drift.x)+.095*sin(drift.x*3.15-drift.y*2.17);
   rainGloss=coastTop.w*surfaceWeather.x*(.39+.61*pattern);
   diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.43,.53,.67)+vec3(.012,.022,.036),rainGloss);
   float cover=surfaceWeather.y*(coastTop.y>1.?1.:.63);
   float powder=cover*smoothstep(.24,.78,pattern+cover*.46);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.935,1.),powder*coastTop.w);
 }
 `).replace('#include <roughnessmap_fragment>',`
 #include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.18,rainGloss);
 `).replace('#include <opaque_fragment>',`
 if(rainGloss>.01 && coastTop.y<.95){
  vec3 eye=normalize(vec3(viewMatrix[0].z,viewMatrix[1].z,viewMatrix[2].z));
  vec2 dir=normalize(eye.xz+vec2(.0001));
  float flicker=sin(groundPt.y*8.+sin(groundPt.x*4.)+surfaceWeather.z*1.5);
  float lights=0.;
  if(night>.001) for(int k=0;k<16;k++){
   vec2 off=groundPt-lampPoints[k].xz;
   float along=dot(dir,off),crossway=dot(vec2(-dir.y,dir.x),off)+.17*flicker;
   float dy=along-clamp(lampPoints[k].y*length(eye.xz)/max(.35,eye.y),.4,6.);
   lights+=1./(1.+crossway*crossway*1.9+dy*dy*.16+max(-along,0.)*4.);
  }
  outgoingLight+=rainGloss*(vec3(.039,.062,.097)*(.85+.18*sin(groundPt.x*.77+sin(groundPt.y)))+vec3(1.,.54,.19)*lights*(.12*smoothstep(0.,.18,night)+1.29*night)*(.86+.14*flicker));
 }
 #include <opaque_fragment>
 `)
};
function weatherLamps(root){
 const points=[],matrix=new et;
 root.updateMatrixWorld(true);
 root.traverse(m=>{
  if(!m.isInstancedMesh||![0,1,3].includes(m.geometry.userData.coastLight))return;
  for(let j=0;j<m.count;j++){
   m.getMatrixAt(j,matrix);
   const p=new _t().setFromMatrixPosition(matrix.premultiply(m.matrixWorld));
   if(p.y>1.6&&p.y<8&&Math.abs(p.z)<54&&Math.abs(p.x)<96)points.push(p)
  }
 });
 points.sort((a,b)=>Math.abs(a.z+4)-Math.abs(b.z+4));
 const chosen=[];
 for(const p of points){
  if(chosen.every(q=>q.distanceTo(p)>7))chosen.push(p);
  if(chosen.length===16)break
 }
 lampPoints.value.forEach((v,j)=>chosen[j]?v.copy(chosen[j]):v.set(500,0,500))
}
function winterSpot(id){
 return id==='sihwa'?[-35,.17,12]:['busan','sokcho','haeundae'].includes(id)?[4,.04,2.2]:[id==='incheon'?14:-6,.02,-3.7]
}
function snowGames(root,frames){
 const scene=new ft;scene.name='snow-games';scene.position.fromArray(winterSpot(root.name));root.add(scene);
 const snow=0xf6fcff,dark=0x283749,red=0xdc4047;
 function part(parent,x,y,z,draw){
  const g=new ft;parent.add(g);g.position.set(x,y,z);It(g,draw);return g
 }
 const ball=(c,x,y,z,r)=>ae(We,c,x,y,z,r,r,r);
 const man=part(scene,3.5,0,0,()=>ball(snow,0,.68,0,.73));
 const head=part(scene,3.5,1.62,0,()=>{
  ball(snow,0,0,0,.51);
  for(let d of [-1,1]){
   ball(dark,d*.17,.08,.475,.056);
   it(0x75442c,.41*d,-.54,0,1.03*d,-.18,.02,.048);
   it(0x75442c,.87*d,-.28,.02,.89*d,-.07,.01,.036)
  }
  ae(We,0xff7c23,0,-.04,.6,.081,.084,.24);
  De(red,0,-.41,0,.52,.17);W(red,.23,-.69,.57,.21,.6,.13);
  De(dark,0,.41,0,.56,.087);De(dark,0,.62,0,.365,.39);
  for(let j=0;j<2;j++)ball(dark,0,-.82-.24*j,.72,.066)
 });
 function kid(x,c,dir){
  const g=part(scene,x,0,0,()=>{
   for(let d of [-1,1]){De(dark,d*.14,.31,0,.118,.51);W(0x754638,d*.14,.12,.045,.25,.21,.38)}
   ae(We,c,0,.74,0,.34,.41,.32);De(0xffecaf,0,1.02,0,.305,.125);
   ball(0xf2bd93,0,1.28,0,.29);
   for(let d of [-1,1])ball(dark,d*.109,1.28,.268,.038);
   ball(c,0,1.47,0,.307);De(snow,0,1.405,0,.322,.104);ball(snow,0,1.8,0,.108);
   it(c,-.29,.91,0,-.39,.7,.29,.099);ball(dark,-.39,.7,.29,.11)
  });
  g.rotation.y=dir*1.23;
  const arm=part(g,.303,.94,0,()=>{De(c,0,-.19,0,.108,.39);ball(dark,0,-.415,0,.118)});
  return {g,arm}
 }
 const pair=[kid(-5,0xeb5453,1),kid(.6,0x3384cf,-1)],builder=kid(5.22,0xf9ad26,-1);
 const shot=part(scene,0,0,0,()=>ball(snow,0,0,0,.163));
 const burst=part(scene,0,0,0,()=>{for(let j=0;j<9;j++)ball(snow,.52*Math.cos(j*2.4),Math.sin(j*2.4)*.55,.24*Math.cos(j),.064)});
 const clamp=v=>Math.min(1,Math.max(0,v));
 frames.push(t=>{
  scene.visible=!!window.__wxSnow;if(!scene.visible)return;
  const phase=t%4.8,who=phase<2.4?0:1,u=phase%2.4,k=clamp((u-.65)/.89),sign=who?-1:1;
  pair.forEach(({g,arm},j)=>{
   arm.rotation.x=j===who?-.18-2.55*Math.sin(st*clamp(u/1.31)):-.48;
   g.position.y=j!==who?.24*Math.sin(st*clamp((u-1.23)/.58)):0;
   g.rotation.z=j!==who?.28*Math.sin(st*clamp((u-1.27)/.48)):0
  });
  shot.visible=k>0&&k<1;shot.position.set(-2.2+sign*(k-.5)*5.16,1.36+6.4*k*(1-k),-.15);
  burst.visible=u>1.54&&u<1.9;burst.position.set(-2.2+sign*2.58,1.38,.03);burst.scale.setScalar(clamp((u-1.54)/.36));
  const q=(t+6)%17,roll=clamp(q/5),lift=clamp((q-5)/2.2),fade=1-clamp((q-16)/1);
  man.scale.setScalar((.36+.64*roll)*fade);man.position.x=2.15+1.35*roll;
  builder.g.position.x=man.position.x+1.18+.7*lift;
  builder.g.rotation.x=.46*(1-lift);builder.arm.rotation.x=-1.13-.91*Math.sin(st*lift)-.23*Math.sin(t*4);
  head.visible=q>5;head.position.set(3.5+.75*(1-lift),.76+.86*lift+.32*Math.sin(st*lift),.26*(1-lift));head.scale.setScalar(fade)
 })
}

// Keep the daylight colours. Batch lit instances by geometry and night tint.
// Kf is shared with the sun cycle and the drone show.
const lightShapes=new WeakMap(),nightSurfaces=[
 [1.05,.55,.17],[.53,.32,.145],[.42,.68,.96],[1.85,1.29,.58],[.11,.28,.55],[.94,.17,.055],[.19,.235,.315]
].map((rgb,index)=>{
 const mat=new Js({roughness:.85});
 mat.customProgramCacheKey=()=>'coastal-emission-'+index;
 mat.onBeforeCompile=shader=>{
  shader.uniforms.night=Kf;
  shader.fragmentShader='uniform float night;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>',
  '#include <emissivemap_fragment>\n totalEmissiveRadiance+=night*vec3('+rgb.map(c=>c.toFixed(3)).join(',')+');');
 };
 return mat;
});
function lightShape(geo,tint){
 if(tint<0)return geo;
 let list=lightShapes.get(geo);
 if(!list){list=[];lightShapes.set(geo,list)}
 if(!list[tint]){let copy=geo.clone();copy.userData={coastLight:tint};list[tint]=copy}
 return list[tint];
}
function litBox(tint,...params){ae(lightShape(Ol,tint),...params)}
function ae(i,e,t,n,r,s,a,o,c=0,l=0,u=0){let f=new et().compose(new _t(t,n,r),new Ht().setFromEuler(new rn(c,l,u)),new _t(s,a,o));Oi.has(i)||Oi.set(i,[]),Oi.get(i).push([f,new ze(e)])}function It(i,e){let t=Oi,n=da;da=i,Oi=new Map,e(),Oi.forEach((r,s)=>{let a=new er(s,nightSurfaces[s.userData.coastLight]||Jf,r.length);r.forEach(([o,c],l)=>{a.setMatrixAt(l,o),a.setColorAt(l,c)}),a.receiveShadow=a.castShadow=!0,a.computeBoundingSphere(),i.add(a)}),Oi=t,da=n}var W=(...i)=>ae(Ol,...i),De=(i,e,t,n,r,s,a=12)=>ae(a===12?Gt:Pn("n"+a,()=>new ci(1,1,1,a)),i,e,t,n,r,s,r);function it(i,e,t,n,r,s,a,o=.045){let c=new _t(r-e,s-t,a-n),l=new Ht().setFromUnitVectors(new _t(0,1,0),c.clone().normalize()),u=new rn().setFromQuaternion(l);ae(Gt,i,(e+r)/2,(t+s)/2,(n+a)/2,o,c.length(),o,u.x,u.y,u.z)}function jn(i,e,t,n,r,s,a=0,o=0){ae(Pn("ring"+r+","+s,()=>new Zs(r,s,7,r>1?64:18)),i,e,t,n,1,1,1,a,o)}function ha(i,e,t,n,r,s,a,o=24){ae(Pn("t"+r+","+s+","+o,()=>new ci(r,s,1,o)),i,e,t,n,1,a,1)}function pa(i,e,t,n,r,s,a,o="#fffcf3",c=0){let l=document.createElement("canvas");l.width=512,l.height=Math.round(512*s/r);let u=l.getContext("2d");u.fillStyle=a,u.fillRect(0,0,512,l.height),u.fillStyle=o,u.font="900 "+l.height*.73+"px Pretendard, Malgun Gothic, sans-serif",u.textAlign="center",u.textBaseline="middle",u.fillText(i,256,l.height*.53,472);let f=new kr(l);f.colorSpace=tn,f.anisotropy=8;let d=new Et(new On(r,s),new Zn({map:f,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));d.name="sign-"+i;d.position.set(e,t,n),d.rotation.y=c,da.add(d),ts.push(d)}function Bl(i,e,t,n,r,s=.45){Fl.push([i,e,t,n,r,s])}function p2(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,"#ffffff"),n.addColorStop(.46,"#ffffff90"),n.addColorStop(1,"#ffffff00"),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new Zn({map:new kr(e),transparent:!0,opacity:.55,color:2437960,depthWrite:!1}),s=new er(new On,r,Fl.length);Fl.forEach(([a,o,c,l,u],f)=>s.setMatrixAt(f,new et().makeRotationX(-st/2).scale(new _t(l,u,1)).setPosition(a,o+.018,c))),i.add(s),ts.push(s)}var SZ=(()=>{let m=new URLSearchParams(location.search).get("season");if(["spring","summer","autumn","winter"].includes(m))return m;let mo=new Date().getMonth()+1;return mo>=3&&mo<=5?"spring":mo>=6&&mo<=8?"summer":mo>=9&&mo<=11?"autumn":"winter"})();function Rn(i,e,t,n,r=!1){
 // Reserve planted setbacks around the fixed landmark footprints.
 const zones=shoreClearance[da?.name];
 if(zones&&zones.some(([x,z,w,d])=>Math.abs(i-x)<w+n*.52&&Math.abs(t-z)<d+n*.52)){
  const saved=Oi;
  Oi=new Map;
  try{drawShoreTree(i,e,t,n,r)}finally{Oi=saved}
  return
 }
 drawShoreTree(i,e,t,n,r)
}
function drawShoreTree(i,e,t,n,r){
 let s=n*(1.3+J()*.4);if(De(7885626,i,e+s*.48,t,.095*n,s),r){for(let a=0;a<3;a++)ha([2254157,2849116,4756320][a],i,e+s*(.7+.32*a),t,.03,n*(.82-a*.13),s*1.09,9);SZ==="winter"&&ha(16777215,i,e+s*1.42,t,.02,n*.42,s*.62,9)}else if(SZ==="winter"){for(let o=0;o<7;o++){let c=o*2.4+J()*.6,l=n*(.55+J()*.5),y0=e+s*(.72+J()*.28);it(7885626,i,y0,t,i+Math.cos(c)*l,y0+n*(.8+J()*.55),t+Math.sin(c)*l,.05*n);it(9013642,i+Math.cos(c)*l*.55,y0+n*.5,t+Math.sin(c)*l*.55,i+Math.cos(c+.8)*l*1.2,y0+n*1.25,t+Math.sin(c+.8)*l*1.2,.028*n);it(9013642,i+Math.cos(c)*l*.8,y0+n*.85,t+Math.sin(c)*l*.8,i+Math.cos(c-.6)*l*1.05,y0+n*1.45,t+Math.sin(c-.6)*l*1.05,.02*n)}ae(We,16777215,i,e+s*.99,t,n*.34,n*.13,n*.34)}else{let a=xt(SZ==="spring"?[[16750901,16764126,16742503],[16744563,16755988,16684390],[16764126,16750901,16731437]]:SZ==="autumn"?[[15105570,14159872,15844367],[13142592,15105570,15496704],[14159872,15844367,16753920]]:[[2389834,4692044,10143815],[2519371,4428613,7977282],[4554804,8432955,11061579]]);for(let o=0;o<10;o++){let c=o*2.4,l=n*(o<6?.56:.32),u=n*(.49+J()*.29);ae(o%3?xi:sn,a[o<3?0:o<7?1:2],i+Math.cos(c)*l,e+s+n*(.05+o*.098),t+Math.sin(c)*l,u,u*1.13,u,0,c,c)}}Bl(i,e,t,3*n,2.5*n)}function Ah(i,e){De(ht,i,2.4,e,.085,4.8),De(ht,i,.39,e,.15,.78),it(ht,i,4.7,e,i,5.1,e+.7,.09),ae(We,ht,i,5.08,e+.91,.28,.17,.51),ae(lightShape(We,3),16774341,i,5.01,e+.91,.26,.16,.48)}function Ul(i,e,t,n=0,r=1){for(let s=i;s<=e+.05;s+=1.8)De(ht,s,n+r/2,t,.058,r);for(let s=1;s<=3;s++)W(s==3?8544587:ht,(e+i)/2,n+s*r/3,t,e-i,.055,.065)}function Eh(i,e){for(let t=0;t<4;t++)W(mi,i,.49,e+t*.17,2.36,.11,.145);for(let t=0;t<3;t++)W(mi,i,.75+t*.17,e,2.36,.145,.1,-.12);for(let t of[-.88,.88])W(ht,i+t,.55,e,.09,1.1,.1),W(ht,i+t,.23,e+.48,.1,.48,.1);Bl(i,.01,e+.3,3,1.2)}function $f(i,e){De(ie,i,1.33,e,.04,2.66);let t=xt([yt,173979,Ct,3312082]);for(let n=0;n<12;n++)ae(Pn("slice",()=>new ci(.03,1.42,.68,1,1,!0,0,Yt/12+.005)),n%2?ie:t,i,2.45,e,1,1,1,0,n*Yt/12);De(mi,i,1,e,.71,.09);for(let n=0;n<3;n++){let r=n*Yt/3;De(mi,i+Math.cos(r),.28,e+Math.sin(r),.27,.56)}}var Nl=[];function vn(i,e,t,n=1,r=0,s=1){if(i||t){Nl.push({x:i,y:e,z:t,dir:n,s,phase:r*Yt+Nl.length*1.37});return}let a=xt([yt,ie,ie,1473228,3159364,4832165,Ct,16744514,14964857]),o=xt([3164257,3555401,4221345,10843216]),c=xt([15376759,16433297,13074780]),l=xt([3419433,3483945,6308147]);function u(f,d,h,x,g,m,p,S,_=0){ae(f,d,i+h*s*n,e+x*s,t+g*s,m*s,p*s,S*s,0,0,_*n)}for(let f of[-1,1]){let d=r*f;u(Gt,o,d*.145,.46,f*.125,.108,.78,.11,-d*.41),u(Ol,ie,.05+d*.29,.105,f*.125,.335,.17,.21),u(Gt,a,-d*.11,1.12,f*.286,.093,.38,.094,-d*.53),u(Gt,c,-d*.213,.89,f*.291,.079,.29,.078,-d*.55)}u(We,a,0,1.09,0,.266,.425,.316),u(Gt,a,0,.993,0,.25,.396,.296),u(We,c,0,1.627,0,.233,.266,.228),u(We,l,-.04,1.728,0,.241,.216,.237),J()<.35&&u(Gt,xt([yt,ie,Ct]),.05,1.802,0,.32,.057,.27),J()<.32&&u(We,o,-.23,1.145,0,.15,.268,.21),(i||t)&&Bl(i,e,t,1.15,.86)}function Zf(i,e,t=1){let n=xt([ie,ie,yt,2462911,3163997,16365853,16249834]),r=J()>.77,s=r?3.45:2.63,a=r?1:.69,o=(c,l,u,f,d,h)=>ae(Pn("round",()=>new es(1,1,1,2,.13)),c,i+t*l,t*u,e,t*f,t*d,t*h);o(n,0,.693,4.43,.81,1.97),o(jt,-.14,1.13+a*.4,s,a,1.84),o(n,-.14,1.11+a*.86,s*.91,.172,1.82),W(n,i-.3*t,(1.08+a*.45)*t,e,.15*t,a*t,1.87*t);for(let c of[-1,1]){W(c>0?16512213:11676703,i+2.19*c*t,.742*t,e,.079*t,.18*t,1.61*t);for(let l of[-1,1])ae(Gt,ql,i+1.34*c*t,.415*t,e+.91*l*t,.406*t,.276*t,.406*t,st/2),ae(Gt,12370622,i+1.34*c*t,.415*t,e+1.06*l*t,.203*t,.018*t,.203*t,st/2)}}function Ch(i,e,t,n,r,s){let a=xt([15783852,16775388,11850960,16235651,14056016,14802899,15722966,11848150]),o=xt([3965336,4350841,13853501,15626566,4692353,4285580]),c=xt([15421492,754561,2586028,16162339]),l=n*3.47+.48;W(a,i,l*.5,e-4.55,t,l,9.1);for(let d=0;d<n;d++){let h=1.64+3.47*d,x=Math.round(t/2.45);for(let g=0;g<x;g++){let m=i-t/2+t/x*(g+.5);W(ie,m,h,e+.04,t/x-.29,d?2.05:2.95,.16),litBox(d?1:0,xt([jt,4026497,5342104,3498360]),m,h,e+.15,t/x-.54,d?1.77:2.7,.13),W(ie,m,h,e+.23,.062,d?1.85:2.77,.08),d&&W(ie,m,h-1,e+.18,t/x-.1,.135,.48)}for(let g=0;g<3;g++)W(ie,i+t/2+.05,h,e-1.7-g*2.8,.14,2,1.85),litBox(1,jt,i+t/2+.13,h,e-1.7-g*2.8,.08,1.77,1.64);d&&d%2===1&&r%3&&(W(ie,i,h-1.12,e+.67,t+.3,.22,1.52),Ul(i-t*.48,i+t*.48,e+1.33,h-1,.83))}if(J()<.44){for(let d of[-1,1])W(o,i,l+.53,e-4.55+d*2.4,t+.77,.42,5.27,d*.32);W(o,i,l+1.31,e-4.55,t+.87,.36,.38);SZ==="winter"&&W(16777215,i,l+1.56,e-4.55,t+.95,.16,.5);for(let d=0;d<t;d+=.5)W(o,i-t/2+d,l+.72,e-2.14,.063,.18,5,.32)}else{W(11188140,i,l,e-4.6,t+.3,.36,9.46);SZ==="winter"&&W(16777215,i,l+.24,e-4.6,t+.44,.14,9.6);for(let d of[-1,1])W(ie,i,l+.3,e-4.6+d*4.65,t+.39,.55,.18),W(ie,i+d*t/2,l+.3,e-4.6,.18,.55,9.37);W(ie,i+1.3,l+1.02,e-6,3,2,2.7),De(7450290,i-1.6,l+1,e-5,1,1.9),De(ie,i-1.6,l+2,e-5,1.07,.11)}if(e<-30)return;shopDetails(i,e,t,r);let u=Math.floor(t/.76);for(let d=0;d<u;d++)W(d%2?ie:c,i-t/2+(d+.5)*t/u,2.66,e+1.06,t/u+.009,.18,2.02,.21);let f=["\uBC14\uB2E4\uD69F\uC9D1","OCEAN","\uC870\uAC1C\uAD6C\uC774","\uBB3C\uACB0\uC0C1\uD68C","COFFEE",s+" \uC218\uC0B0","\uC18C\uAE08\uBE75","\uBC14\uB2E4\uC57D\uAD6D","\uD56D\uAD6C\uC2DD\uB2F9","CAFE","\uD574\uBB3C\uCE7C\uAD6D\uC218","FISH MARKET"];s==="태안"&&(f=["대하구이","꽃게탕","꽃지 카페","방포항 수산","솔숲 카페","해루질 장비","칼국수","안면도 카페"]);s==="강화"&&(f=["강화 인삼","순무김치","동막 카페","갯벌체험장","장화 대여","밴댕이회","강화 카페","칼국수"]);s==="안산"&&(f=["조개구이","대부포도 카페","방아머리 횟집","구봉도 카페","탄도항 수산","포도밭 카페","해루질 장비","칼국수"]);s==="화성"&&(f=["칼국수","조개구이","제부도 카페","매바위 횟집","바닷길 카페","해상케이블카","서신 수산","소금빵 카페"]);s==="제주"&&(f=["해녀탈의장","흑돼지","고기국수","감귤 카페","갈치조림","오메기떡","한라봉 주스","돌하르방 기념품"]);s==="부산"&&(f=["밀면","돼지국밥","씨앗호떡","광안리 카페","어묵","회센터","부산 소주","해운대 카페"]);s==="속초"&&(f=["속초 어시장","대게","닭강정","물회","아바이순대","오징어순대","속초 카페","홍게"]);s==="목포"&&(f=["근대역사관","홍어","낙지","민어회","목포 카페","케이블카","쑥꿀레","유달산 카페"]);s==="여수"&&(f=["낭만포차","돌산갓김치","서대회","여수 밤바다 카페","해상케이블카","간장게장","하모샤브","돌문어"]);s==="인천"&&(f=["차이나타운","짜장면","짬뽕","공갈빵","월미도 카페","인천 수산","탕후루","개항장 카페"]);// Keep storefront lettering clear of the balcony slab, railings and sloped canopy.
const ledge=n>1&&r%3!==0?1.46:.52;
W(0x253d52,i,3.62,e+ledge-.12,t*.95,1.36,.24);
W(0xfff2d4,i,3.62,e+ledge,t*.94,1.26,.034);
pa(f[r%f.length],i,3.62,e+ledge+.041,t*.927,1.18,xt(["#126760","#205693","#a93d25","#25394e"])),Bl(i,0,e,t*1.5,6)}function wheelLamps(radius,depth,count){
 for(let j=0;j<count;j++){
  let a=Yt*j/count;
  let mode=[2,3,5,3][Math.floor(j/(count/12))%4];
  ae(lightShape(We,mode),0xfff2dc,radius*Math.cos(a),radius*Math.sin(a),depth,.139,.139,.139);
 }
}
function m2(i,e,t){let n=new ft;n.name="wolmi-wheel",n.position.set(e,10.9,t),i.add(n);for(let s of[-1,1])for(let a of[-1,1])it(ie,e+s*5,0,t+a*2.25,e,11,t+a*1.1,.37);De(15064528,e,.45,t,6,.9),It(n,()=>{for(let s of[-.94,.94]){wheelLamps(8.06,s*1.095,96);for(let a of[8.03,9.11,5.15])jn(ie,0,0,s,a,.099);for(let a=0;a<18;a++){let o=Yt*a/18,c=o+Yt/36;it(ie,0,0,s,9.1*Math.cos(o),9.1*Math.sin(o),s,.066);for(let l of[-1,1])it(16760907,8*Math.cos(o),8*Math.sin(o),s,9.1*Math.cos(o+l*Yt/36),9.1*Math.sin(o+l*Yt/36),s,.074)}}ae(Gt,yt,0,0,0,1.48,2.74,1.48,st/2),ae(Gt,Ct,0,0,0,.88,2.91,.88,st/2)});let r=[];for(let s=0;s<18;s++){let a=new ft,o=[yt,Ct,Bi,43127,16283442,15221858][s%6],c=Yt*s/18;a.position.set(9.1*Math.cos(c),9.1*Math.sin(c),0),n.add(a),It(a,()=>{De(o,0,-1.41,0,.95,.66),De(jt,0,-.65,0,.9,.89),De(o,0,-.17,0,1.01,.19);for(let l=0;l<6;l++)De(ie,.89*Math.cos(l*st/3),-.65,.89*Math.sin(l*st/3),.05,.97)}),r.push(a)}let last=0;
return s=>{
 const dt=s-last;last=s;
 n.rotation.z+=dt*(n.userData.riding?(n.userData.paused?0:.107):.036);
 r.forEach(a=>a.rotation.z=-n.rotation.z)
}}function wolmiLight(x,z){
 const white=0xfffdf5,steel=0x8396aa;
 W(0xbecbd3,x,.31,z,6.7,.5,5.6);
 ae(We,0x206195,x,1,z,3.2,.8,2.38);
 ae(We,0x8f302b,x,1.56,z,3.55,.79,2.46);
 ae(We,white,x,2.12,z,3.58,.24,2.51);
 for(let j=-2;j<=2;j++)ae(We,0x44abcf,x+j,.94,z+2.21-j*j*.12,.33,.44,.11,0,0,-.6);
 De(white,x,6.15,z,.64,8.4,24);
 // Three open, curved sails around a central mast.
 for(let j=0;j<3;j++){
  let theta=j*Yt/3+.24;
  const sail=Pn('wolmi-sail',()=>{
 let geo=new On(1,1,16,32),pos=geo.getAttribute('position');
 for(let row=0;row<=32;row++)for(let col=0;col<=16;col++){
 let u=1-row/32,a=col*Yt/16,r=2.36-1.25*u+.35*Math.sin(st*u),w=.32+1.15*(1-u)**3+.27*Math.cos(2*st*u);
 pos.setXYZ(row*17+col,r+.24*Math.cos(a),8.15*u,w*Math.sin(a))}
 geo.computeVertexNormals();return geo});
 ae(sail,white,x,2.1,z,1,1,1,0,-theta,0);
 }
 De(white,x,10.26,z,2.26,.32,36);
 for(let k=0;k<28;k++){let a=k*Yt/28;De(steel,x+2.16*Math.cos(a),10.92,z+2.16*Math.sin(a),.032,1.03)}
 for(let y of [10.8,11.4])jn(steel,x,y,z,2.16,.042,st/2);
 De(white,x,11,z,1,1.26,24);ae(lightShape(Gt,3),0xcbe6e8,x,12,z,.96,1.04,.96);
 for(let k=0;k<8;k++)De(steel,x+.97*Math.cos(k*st/4),12,z+.97*Math.sin(k*st/4),.025,1.1);
 ae(We,white,x,12.54,z,1.03,.79,1.03);De(white,x,13.45,z,.08,.57);
 for(let s of [-1,1]){
  W(white,x+s*2.6,2,6,.18,3.8,.21);
  for(let k=1;k<14;k++)De(steel,x+3.7*s,.68,k,.044,1.1);
  it(steel,x+3.7*s,1.2,1,x+3.7*s,1.2,13,.06);
 }
 W(white,x,3.85,6,5.4,.3,.26);
}
function coastDetails(root,updates,key){
 const group=new ft;group.name='local-detail-'+key;root.add(group);
 const cream=0xfff3d6,wood=0x754533,glass=0x355875,stone=0x47474b;
 It(group,()=>{
 switch(key){
 case 'incheon':wolmiMuseum();wolmiCraneStage();
 for(let j=-1;j<=1;j++){
 let x=57+j*4.1,y=j?7.1:9.6;
 W(0xbb372c,x,y,-10.8,4.1,.78,1.4);
 litBox(4,0x1f558b,x,y-.08,-10,3.1,.55,.15);
 for(let s of [-1,1]){
 litBox(0,0xffdf92,x+s*1.23,y+.52,-10.8,2.66,.075,2,0,0,-s*.26);W(0x274c48,x+s*1.23,y+.73,-10.8,2.75,.34,2,0,0,-s*.26);
 it(0xe7ac4c,x+s*2.42,y+.46,-9.8,x+s*2.85,y+.9,-9.8,.1);
 De(0xc34232,x+s*2,y/2,-10.85,.21,y);
 }}
 break;
 case 'sokcho':
 for(let j=0;j<9;j++){let a=j*Yt/9;ae(sn,stone,-45+Math.cos(a)*4,-2,19+Math.sin(a)*4,3.4,3.4,3.6,.15,j)}
 W(cream,-45,1.8,19,9,.6,9);W(cream,-45,1.42,9,3.4,.52,15);
 for(let s of [-1,1]){
 for(let z=2;z<=16;z+=2)De(cream,-45+1.5*s,1.96,z,.1,1.33);
 it(0x236e78,-45+1.5*s,2.61,2,-45+1.5*s,2.61,16,.09);
 for(let h of [-1,1]){De(0xad3f32,-45+3*s,4.1,19+3*h,.31,4.2);
 it(0x265358,-45,8,19,-45+s*5.1,6.75,19+h*5.1,.29)}
 }
 litBox(1,0xffe3b3,-45,5.83,19,8.41,.17,8.41);W(0x218779,-45,6.2,19,8.7,.65,8.7);
 ae(Pn('pavilion-roof',()=>new ci(.87,6.98,1,4)),0x243a45,-45,7.72,19,1,2.6,1,0,st/4);
 for(let s of [-1,1]){
 for(let j=-10;j<=10;j++){
 let pos=j*.48;
 it(0x405763,-45+pos,6.52,19+s*4.85,-45+pos*.12,9.04,19+s*.62,.051);
 it(0x405763,-45+s*4.85,6.52,19+pos,-45+s*.62,9.04,19+pos*.12,.051)}
 W(0x2e695d,-45+s*4.6,6.34,19,.43,.43,9.45);
 W(0x2e695d,-45,6.34,19+s*4.6,9.45,.43,.43);
 for(let j=-3;j<=3;j++){De(cream,-45+j,2.65,19+s*4,.09,1.1);De(cream,-45+s*4,2.65,19+j,.09,1.1)}
 W(cream,-45+s*4,3.21,19,.23,.21,8);
 if(s>0)W(cream,-45,3.21,19+4,8,.21,.23)}
 for(let j=0;j<12;j++){let a=j*Yt/12;ae(sn,0x48464a,-45+Math.cos(a)*4.2,-6,19+Math.sin(a)*4.2,3.6,6.8,3.5,0,j)}
 De(0x4d4945,-45,-5.2,19,5.5,13.6,12);

 De(0xc49a48,-45,9.4,19,.16,1.2);break;
 case 'ganghwa':
 for(let k=0;k<21;k++){
 let a=-.9+k*.09;
 for(let j=0;j<5;j++){let b=a+(j%2)*.04;
 W((k+j)%3?0x90897e:0x797776,-38+Math.sin(b)*14,j+.52,16-Math.cos(b)*8.38,1.26,.94,.42,0,b*.6)}
 if(k%4===2)W(0x383639,-38+Math.sin(a)*14,4.47,16-Math.cos(a)*8.64,.65,.61,.32,0,a*.6)}
 break;
 case 'masian':case 'yeosu':case 'sokcho':case 'busan':{
 let x={masian:54,yeosu:57,sokcho:56,busan:51}[key],z={masian:-14.7,yeosu:-11.95,sokcho:-17.2,busan:-18}[key];
 if(key==='busan'){W(0xa7bcc7,x,4,z-3.2,18,8,6);for(let j=0;j<3;j++)W(glass,x,2+j*2.24,z-.12,17.6,1.63,.2)}
 for(let j=-2;j<=2;j++){
 let a=x+j*3.12;
 W(key==='masian'?0xf9b443:key==='yeosu'?0xe14134:j%2?0x2a928a:0xffb439,a,2.85,z,3.06,.18,2.6,.19);
 W(wood,a,.71,z+.63,2.65,1.32,1);
 for(let h=-1;h<=1;h++){
 if(key==='masian'){De(0xf48327,a+h*.68,1.75,z+.64,.21,.72);W(0xf48327,a+h*.68,1.5,z+.8,.42,.27,.59)}
 else if(key==='yeosu'){De(0xedd9b6,a+h*.78,1.45,z+.54,.25,.12);De(0xd93427,a+h*.78,.43,z+1.8,.33,.83)}
 else W(h?0x4fb0bf:0xb6e0ed,a+h*.82,1.55,z+.65,.78,.44,.76);
 }}
 break}
 case 'mokpo':
 W(0xa24833,54,10.4,-20.1,5,3,1.4);
 W(cream,54,11.94,-20,5.4,.3,1.8);
 W(glass,54,10.45,-19.35,1.5,1.93,.15);
 W(wood,54,1.86,-19.8,2.2,3.72,.44);
 for(let s of [-1,1]){
 W(0x893c2f,54+s*5.2,11.1,-24,1,4,1);
 W(cream,54+s*5.2,13.15,-24,1.3,.38,1.3);
 for(let x of [1.66,2.1])De(cream,54+s*x,2.54,-17.77,.15,4.7);
 }
 W(0x37454c,54,4.88,-18.8,5.5,.43,3.6);
 for(let j=0;j<5;j++)W(0xc4b7a0,54,.14+j*.2,-15.3-j*.48,5,.25+j*.4,.57);
 for(let x of [49.5,52.5,55.5,58.5])for(let y of [2.4,6.4]){
 litBox(0,glass,x,y,-19.62,1.27,2.24,.18);W(cream,x,y,-19.5,.1,2.3,.09);W(cream,x,y+.28,-19.5,1.35,.12,.09)}
 break;
 case 'jeju':
 for(let k=0;k<9;k++)ae(sn,stone,-43+k*.45,-4+k*1.27,13,6-k*.44,2.4,4-k*.26,.2,k);
 ae(sn,0x393a3b,-41,6.4,13,4.5,1.35,2.6,0,.2,.17);
 for(let k=0;k<12;k++)ae(sn,stone,-50+k,-2,12+Math.sin(k)*2,2.3,2,1.8);
 for(let x of [40,61]){ae(We,0xbe893e,x,3.94,-24,5.6,1.82,4.62);
 for(let j=-3;j<=3;j++)it(wood,x+j,5.55-j*j*.05,-24,x+j*1.3,4,-19.6+j*j*-.2,.045)}
 break;
 case 'haeundae':
 for(let k=0;k<16;k++){let a=k*Yt/16;it(cream,-27+6*Math.cos(a),1.2,13+6*Math.sin(a),-27+7.72*Math.cos(a),7,13+7.72*Math.sin(a),.102)}
for(let x=20;x<=62;x+=6)De(cream,x,2.45,3,.27,5);
 for(let z of [2.4,3.6])W(0x536c71,41,5, z,43,.23,.21);
 W(cream,60,5,3,7,.4,4);W(0x32778d,60,8.7,3,7,.37,4);
 for(let x of [57,63])for(let z of [1.3,4.7])De(cream,x,6.84,z,.16,3.6);
 break;
 case 'jebudo':
 W(0xbdb6a1,40,-2.6,7,3.75,5,16);
 for(let s of [-1,1]){for(let k=0;k<15;k++)De(wood,40+s*1.76,.52,k,.077,1.25);
 for(let y of [.6,1.1])it(wood,40+s*1.76,y,0,40+s*1.76,y,14,.068)}
 for(let z of [3,8,12]){ha(0x544d43,40,.34,z,.59,.37,.78);ae(We,0xeaba56,40,.84,z,.55,.32,.55)}
 for(let j=0;j<6;j++)ae(sn,0x77695d,-48+j*.36,-3+j*1.39,21,4-j*.5,2.3,3-j*.3,0,j);
 break;
 case 'anmyeondo':
 for(let j=0;j<14;j++)ae(sn,0x345535,-24+Math.cos(j)*2,4.76+Math.sin(j*3),27+Math.sin(j)*1.6,1.8,1.53,1.45);
 for(let j=0;j<12;j++)for(let s of [-1,1])it(0x999896,38+j*1.8,-1.4,14,38+j*1.8+s*.81,.27,15,.45);
 break;
 }
 });
 if(key==='haeundae')for(let j=0;j<3;j++){
 let car=new ft;root.add(car);let color=[0xf44235,0xffb915,0x399752][j];
 It(car,()=>{W(color,0,.58,0,3.3,.98,2.15);litBox(1,glass,0,1.64,0,3.2,1.22,2.1);W(color,0,2.38,0,3.38,.32,2.22);
 for(let x of [-1.54,0,1.54])W(cream,x,1.59,0,.13,1.28,2.16)});
 updates.push(t=>car.position.set(40+j*5+13*Math.sin(.14*t),5.16,3))}
}
function setGesture(d,t){
 let phase=t+d.phase,period=d.period,cycle=Math.floor(phase/period),q=phase-cycle*period;
 let idle=q<6?Math.sin(Math.PI*Math.min(1,q/1.25,(6-q)/1.25)/2)**2:0;
 let h=d.phase+(cycle*(period-6)+Math.max(0,q-6))*d.speed/(d.range||1);
 let x=d.range?Math.cos(h):0,walk=q<6?0:Math.abs(x),beat=t*d.speed*6.3+d.phase;
 d.step=Math.sin(beat)*walk;d.lift=Math.cos(beat)*walk;d.arm=d.step;
 let type=(d.role+cycle)%6;
 d.gesture=window.__wxRain?0:idle;d.action=type;
 let m=d.range?Math.tanh(x*9):1;
 d.pose.makeRotationY((1-m)*st/2+idle*(type===2?.75*Math.sin(q):-.5));
 d.pose.setPosition(d.x+d.range*Math.sin(h),d.y+.034*Math.abs(d.lift)+(type===4?idle*.31*Math.max(0,Math.sin(q*5)):0),d.z);
}
function gestureLimb(d,g,side,p,o,t){
 let w=d.gesture,s=d.s,kind=d.action;
 if(!w)return 0;
 if(kind===3){
 let bend=w*.39*s;
 if(g===0){o.y-=bend*.47;o.x+=bend*.43}
 else if(g!==1){o.y-=bend;o.x+=bend*(p.y/s-.6)}
 }
 if(g===4&&p.y>1.4*s){o.y+=w*s*.04*Math.sin(t*3+d.phase);o.x+=w*s*.05}
 if(g!==2&&g!==3)return 0;
 let theta=[2.43+.48*Math.sin(t*5),1.83,1.48,1+.45*Math.sin(t*4),2.55,1.96][kind];
 if(side<0&&(kind===0||kind===2||kind===5))theta=.18;
 let fore=theta+(kind===1?.69:kind===5&&side>0?1.04:0);
 o.x+=s*w*(.19*Math.sin(theta)+(g===3?.15*Math.sin(fore):0));
 o.y+=s*w*(.19*(1-Math.cos(theta))+(g===3?.15*(1-Math.cos(fore)):0));
 return w*(g===3?fore:theta);
}
function wolmiMuseum(){
 const white=0xf4f6f6,blue=0x235479;
 W(0xdddcd4,-52,.15,-23,33,.32,15);
 W(white,-52,6.2,-25,30,12,8);
 for(let j=0;j<80;j++){
 let u=(j+.5)/80,x=-67+30*u,bulge=Math.sin(Math.PI*u)**2,z=-20.5+4.6*bulge;
 W(white,x,6.6,z-3,.39,12.9,6);
 for(let k=0;k<6;k++){
 let y=1.48+k*1.91+Math.sin(u*6.28-1.5)*(.4+.15*k);
 litBox(k%3===0?2:4,blue,x,y,z+.05,.405,1.35,.22);
 W(white,x,y+.83,z+.23,.405,.41,.53);
 if(j%2===0)W(0x8da6b8,x,y,z+.2,.045,1.33,.08);
 }
 for(let s of [-1,1]){
 let edge=s<0?u:1-u,top=1+9.9*(1-Math.sin(1.57*Math.min(1,edge*3.35)));
 if(edge<.31)W(white,x,top/2,z+.5,.404,top,.8);
 }
 }
 pa('국립인천해양박물관',-52,2.65,-15.35,12.4,1.64,'#184b68');
}
function wolmiCraneStage(){
 const x=-40,z=7.4,ivory=0xf7f6ef,trim=0xd6dadc;
 // Shore-facing open stage and the rounded apron below the folded roof.
 W(0x90999f,x,-4.96,z-.5,16,10,14);
 W(0xe7dfd3,x,.09,z-.5,16.1,.27,14);
 W(ivory,x,2.46,z+3.35,12.6,4.62,.44);
 W(0x8e5c42,x,.53,z+.93,11.7,.63,5.38);
 for(let j=-18;j<=18;j++){
  const depth=1.24-.0029*j*j;
  if(j%6===0)litBox(0,0xf9dfc2,x+j*.31,.5,z-1.79-depth,.21,.08,.06);
  W(j%2?0x84513b:0x925e42,x+j*.31,.53,z-1.72-depth/2,.313,.63,depth+.09);
 }
 W(0x233242,x,2.68,z+3.06,5.9,2.72,.16);
 litBox(4,0x226283,x,2.68,z+2.95,5.62,2.46,.1);
 pa("WOLMIDO",x,2.68,z+2.88,4.68,1.03,"#226283","#ffffff",st);
 litBox(1,0xfdeacc,x,4.79,z-3.57,13.73,.09,.055);
 W(ivory,x,4.84,z+.25,13.8,.44,7.58);
 for(let side of [-1,1]){
  W(ivory,x+6.15*side,2.5,z+.47,.74,4.72,6.32);
  W(trim,x+6.15*side,2.58,z-2.78,.81,4.95,.38);
  De(ivory,x+6.63*side,2.45,z-3.28,.1,4.7);
  for(let j=0;j<5;j++)De(trim,x+7.82*side,.76,z+2.2+j*1.15,.046,1.1);
  it(trim,x+7.82*side,1.3,z+2.2,x+7.82*side,1.3,z+6.8,.055);
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){
   let a=x+side*(1.58+1.87*j),b=z-4.16-i*1.39+j*j*.103;
   W(ivory,a,.47,b,1.55,.53,.65);W(0x8a5b40,a,.78,b,1.6,.12,.69);
  }
 }
 for(let j=-2;j<=2;j++)litBox(3,0xfff6de,x+j*2.55,4.57,z-3.33,1.28,.13,.21);
 // Shared ridges, flat normals and separate reverse faces keep the folds crisp from both shores.
 const folded=Pn("wolmi-origami",()=>{
  const p=[],geo=new Pt;
  const tri=(a,b,c)=>p.push(...a,...b,...c,...c,...b,...a);
  const panel=(a,b,c,d)=>{tri(a,b,c);tri(a,c,d)};
  const breast=[0,5,-2.16],rump=[0,5,2.22],peak=[0,7.02,.38],throat=[0,12.82,-5.1],chin=[0,11.92,-5.36],beak=[0,11.61,-7.34],tail=[0,13.11,4.99];
  for(let s of [-1,1]){
   const A=[s*1.52,5.03,-1.84],B=[s*1.68,5.03,1.96],C=[s*2.34,5.65,.2];
   tri(breast,peak,A);tri(rump,B,peak);tri(peak,A,C);tri(peak,C,B);
   const edge=[s*6.22,7.28,-1.96],ridge=[s*6.67,8.09,.05],back=[s*6.28,7.42,1.59],tip=[s*10.96,7.28,.63];
   panel(A,edge,ridge,C);panel(C,ridge,back,B);tri(edge,tip,ridge);tri(back,ridge,tip);
   tri(A,B,C);tri(A,edge,tip);tri(B,tip,back);const low=[s*4.6,5.97,.33];tri(A,tip,low);tri(B,low,tip);tri(A,low,B);
   const neck=[s*.74,12.38,-4.5],heel=[s*1.09,6.19,-.78],head=[s*.61,12.87,-5.24];
   panel(breast,A,neck,throat);panel(A,heel,chin,neck);
   tri(peak,heel,chin);tri(heel,peak,A);
   tri(throat,head,beak);tri(head,neck,beak);tri(chin,beak,neck);tri(neck,head,throat);
   const fold=[s*.83,10.22,4.74];
   tri(rump,B,fold);tri(rump,fold,tail);tri(fold,B,peak);tri(peak,tail,fold);
  }
  geo.setAttribute('position',new dt(p,3));geo.computeVertexNormals();return geo;
 });
 ae(lightShape(folded,6),0xfafcff,x,0,z,1,1,1);
 for(let side of [-1,1]){
  it(0xbcc2c8,x+.5*side,10.79,z-3.93,x+6.66*side,8.05,z,.019);
  it(0xbcc2c8,x+.52*side,10.82,z+4.29,x+6.66*side,8.05,z,.019);
 }
}
function divers(root,updates){
 for(let k=0;k<3;k++){
 const float=new ft,person=new ft,black=0x17222b;
 root.add(float,person);
 It(float,()=>{
 ae(We,0xff741b,0,0,0,1.26,.89,1.26);jn(0x264842,0,0,0,1.25,.055,st/2);for(let j=0;j<8;j++){let a=j*Yt/8;it(0x31594d,1.29*Math.cos(a),0,1.29*Math.sin(a),.92*Math.cos(a),.69,.92*Math.sin(a),.039)}
 for(let j=0;j<8;j++){
 let a=j*Yt/8,x=Math.cos(a),z=Math.sin(a);
 it(0x294f47,x*1.25,0,z*1.25,x*.42,-1.86,z*.42,.042);
 it(0x294f47,x*1.25,0,z*1.25,0,.93,0,.038)}
 for(let j=1;j<=4;j++)jn(0x37594d,0,-j*.39,0,1.26-j*.17,.04,st/2);
 });
 It(person,()=>{
 ae(We,black,0,.78,0,.69,.8,.72);ae(We,0xd09a79,0,.73,.44,.51,.56,.39);
 ae(We,black,0,-.62,0,.76,1.18,.55);
 ae(We,0x8abcce,0,.88,.81,.47,.38,.13);jn(0xeeeee8,0,.88,.87,.44,.068);
 for(let side of [-1,1]){
 it(black,side*.52,-.1,0,side*1.02,-.49,.56,.18);
 it(black,side*1.02,-.49,.56,side*.95,.32,1.11,.155);
 ae(We,0xf4e8d1,side*.95,.32,1.15,.18,.21,.23);
 it(black,side*.29,-1.48,0,side*.5,-2.84,-.43,.22);
 W(0x2c6473,side*.51,-3.12,-.78,.55,.21,1.13,.6)}
 });
 updates.push((t,y)=>{
 let c=Math.sin(t*.39+k*2.1),d=Math.min(1,Math.max(0,(-.18-c)*1.58));d=d*d*(3-2*d);
 let x=-8+9*k+Math.sin(t*.18+k)*2.4,z=24+4*k+Math.cos(t*.15+k)*1.6;
 float.position.set(x,y+.24+Math.sin(t*1.6+k)*.13,z);float.rotation.z=.13*Math.sin(t+k);
 person.position.set(x+2.23+d*1.9,y+.12-4.1*d+.14*Math.cos(t*1.6+k),z+Math.sin(t*.63+k)*.45);
 person.rotation.set(.14+2.35*d,-.72+.38*Math.sin(t*.61+k),.14*Math.cos(t+k))});
 }}
function littleStories(root,updates,key){
 // Pairs share a clock so that a pose, the shutter and a wave happen in sequence.
 const tidal=['ganghwa','daebudo','masian','anmyeondo','jebudo'].includes(key);
 const pier=key==='incheon',ball=['busan','haeundae','sokcho'].includes(key);
 const [x,y,z]=pier?[22,.14,6.85]:ball?[-14,.04,3.4]:tidal?[-15,regionalFlat(key)(-15,12),12]:[4,0,-1.46];
 const party=new ft;root.add(party);party.position.set(x,y,z);if(pier)party.rotation.y=1.57;
 const people=[],skin=0xe3a87b;
 for(let j=0;j<2;j++){
 let actor=new ft,body=new ft;party.add(actor);actor.add(body);
 actor.position.x=j?2.35:-2.35;actor.rotation.y=(j?-1:1)*1.35;
 actor.scale.setScalar(j?.99:1.22);
 let color=j?0xf8bc34:0x2b89bb;
 It(actor,()=>{for(let s of [-1,1]){De(0x33485b,s*.15,.44,0,.125,.73);W(0xfff4d8,s*.15,.09,.06,.26,.18,.44)}});
 It(body,()=>{ae(We,color,0,1.06,0,.39,.49,.32);ae(We,skin,0,1.72,0,.32,.34,.32);
 ae(We,0x45322d,0,1.86,-.06,.34,.26,.32);
 De(color,0,2,0,.36,.16);W(color,0,1.97,.26,.47,.07,.44);
 for(let s of [-1,1])ae(We,0x202429,s*.112,1.72,.3,.026,.038,.027);
 });
 let arms=[];
 for(let s of [-1,1]){
 let arm=new ft;body.add(arm);arm.position.set(.35*s,1.32,0);
 It(arm,()=>{De(color,0,-.2,0,.119,.43);De(skin,0,-.53,0,.09,.31);ae(We,skin,0,-.72,0,.112,.123,.11);
 if(!ball&&!tidal&&!j&&s===1){W(0x273545,0,-.78,0,.52,.13,.32);ae(We,0x7fbccc,0,-.87,0,.1,.07,.1)}
 if(tidal&&s===1){it(0x967252,0,-.68,0,0,-1.16,.29,.045);W(0x899099,0,-1.16,.33,.23,.05,.18)}});
 arms.push(arm)}
 people.push({body,arms})
 }
 let prop=new ft;party.add(prop);
 It(prop,()=>{
 if(ball){ae(We,0xff663a,0,0,0,.46,.46,.46);jn(0xffffff,0,0,0,.46,.052);jn(0xffffff,0,0,0,.46,.053,st/2)}
 else if(tidal){ha(0xff6232,0,.31,0,.43,.32,.61);jn(0xfff9d6,0,.63,0,.44,.05,st/2);ae(We,0x724332,0,.62,0,.34,.07,.34)}
 else ae(We,0xfffce5,-1.4,1.95,-.18,.21,.21,.21)
 });
 updates.push((t,sea)=>{
 if(tidal)party.visible=sea===undefined||sea<y+.3;
 let q=(t+key.length)%19;
 let ease=(a,b)=>{let v=Math.min(1,Math.max(0,(q-a)/(b-a)));return v*v*(3-2*v)};
 let hold=ease(1,3)-ease(8,10),greet=ease(11,12)-ease(15,16);
 for(let j=0;j<2;j++){
 let {body,arms}=people[j],wave=2.5+.39*Math.sin(5*t+j);
 if(tidal){let lean=.45+.35*Math.sin(1.8*t+j*2);body.rotation.x=lean;body.position.z=-.65*lean;body.position.y=.22*lean;
 arms[1].rotation.x=-lean-.62-.38*Math.sin(4*t+j);arms[0].rotation.x=-lean-.32}
 else if(ball){let f=q%4/4;let lift=q<16?Math.max(0,1-4*Math.abs(f-(j?.5:Math.round(f)))):0;
 for(let a of arms)a.rotation.x=-.52-1.36*lift}
 else{arms[0].rotation.x=-hold*(j?.2:1.92);arms[1].rotation.x=-(j?wave:1.92)*hold-greet*wave;body.rotation.z=j?.14*hold:0}
 }
 if(ball){let f=q%4/4,u=f<.5?f*2:2-f*2;prop.position.set(q<16?u*3.1-1.55:-1.55,1.58+(q<16?9*u*(1-u):0),0);prop.rotation.x=t*2}
 else if(!tidal)prop.visible=q>6&&q<6.31;
 })
}

function jf(i,e,t){De(11908522,i,.38,e,3.2,.77,32),De(ie,i,.81,e,3.12,.13,32),ha(t,i,4.61,e,1.43,2.12,7.56,32),De(t,i,1.33,e,2.27,.89,32);for(let n of[2,6.86,8.25])De(t,i,n,e,2.19-n*.083,.13,32);De(ie,i,5.54,e,1.696,1.52,32),W(ht,i,1.97,e+2.03,1.05,2.24,.27);for(let n=0;n<4;n++){let r=n*st/2;W(jt,i+1.68*Math.sin(r),5.57,e+1.68*Math.cos(r),.47,.75,.1,0,r)}ha(t,i,8.61,e,2.19,1.43,.59),De(t,i,8.97,e,2.28,.25,32);for(let n=0;n<16;n++){let r=n*Yt/16;De(t,i+2.15*Math.sin(r),9.54,e+2.15*Math.cos(r),.051,.98),n%2===0&&De(ht,i+1.12*Math.sin(r),10.36,e+1.12*Math.cos(r),.066,1.75)}for(let n of[9.5,10])jn(t,i,n,e,2.16,.063,st/2);De(t,i,9.38,e,1.37,.67,24),ae(lightShape(Gt,3),16766840,i,10.41,e,1.13,1.46,1.13),De(t,i,11.23,e,1.54,.22,24),ha(t,i,11.76,e,.18,1.52,.87),De(ht,i,12.84,e,.059,1.79),ae(We,t,i,12.27,e,.27,.27,.27)}function x2(i){let e=i.id==="sokcho",t=i.id==="jeju",n=i.id==="mokpo"?30:t?17:22,r=t?14:16;for(let s=-110;s<110;s+=2.3)W(xt([9473666,9737354,11249819]),s,-4.99,.12,2.27,9.93,.41),W(15656660,s,-.06,.23,2.26,.26,.55),s%7<2&&W(5397330,s,-5.71,.29,2.25,6.26,.17);for(let s=-90;s<=92;s+=3.6)s>=-48&&s<=-32||s>=-15&&s<11||(jn(ql,s,-1.67,.56,.58,.169),it(ht,s,-.08,.56,s,-1.24,.56,.059),De(ht,s,.21,-.19,.16,.42),De(ht,s,.4,-.19,.21,.11));Ul(-96,-48,.05),Ul(-32,-15,.05),Ul(10,17.2,.05),Ul(26,100,.05);for(let s=0;s<25;s++)W(s<6?14076341:s<14?10654848:7565150,-2.5,-.16-s*.34,.57+s*.56,24,.36,1.15),W(s<6?15985108:12760733,-2.5,-.025-s*.34,1.082+s*.56,24,.072,.099);for(let s of[-14.4,-6.6,1.55,9.4]){for(let a=0;a<8;a++)De(12699846,s,.46-a*1.02,.48+1.68*a,.068,1.12);it(15198174,s,1,.48,s,-6.14,12.24,.085)}for(let s=-1;s<22;s++)if(W(10460044,n,-5,s,7.88,10,1.01),W(14868176,n,.045,s,7.96,.18,.976),s%2===0)for(let a of[-1,1])W(s%4?Ct:ht,n+a*3.76,.27,s,.36,.28,1.93);for(let s=0;s<120;s++){let a=J()*Yt,o=n+Math.cos(a)*(4+J()*2.35),c=r+Math.sin(a)*5.45;c<r&&Math.abs(o-n)<4||ae(sn,xt(t?[3949383,4672847]:[8620426,10000787,11710626,7305079]),o,-1-J()*5,c,1+J(),1.5+J(),1.28,J(),a,a)}for(let s=0;s<210;s++){let a=(J()<.5?1:-1)*(30+J()*53);ae(sn,xt(t?[3423552,4409673]:[6516339,10264470,8753037]),a,-1.5-J()*6,J()*6,1+J()*2,1.8+J(),1.62,J(),J(),J())}i.id==="incheon"?wolmiLight(n,r):jf(n,r,t||e?ie:yt),vn(n+1,.14,10.55,1,.8);for(let s=0;s<2;s++){let a=n+s*4-2;vn(a,.15,20,1,0),it(ql,a,1.35,20,a+1.9,3.44,23.7,.039),it(ie,a+1.9,3.44,23.7,a+1.9,-7,25.4,.013)}for(let s=0;s<20;s++)De(s%2?yt:ie,11.2,1.65-s*.51,2,.251,.51),W(ht,11.38,1.65-s*.51,2.19,.3,.06,.21);De(Ct,11.2,2,2,.31,.23)}function zn(i,e,t,n,r,s,a){let o=new ft;i.add(o),o.scale.setScalar(s),It(o,()=>{for(let c=0;c<3;c++){let l=[-.42,.27,.67][c],u=[12793895,a,ie][c],f=[.88,.985,1][c],d=Pn("hull",()=>{let h=new Wn;return h.moveTo(-4.54,-1.88),h.lineTo(1,-1.88),h.quadraticCurveTo(4,-1.84,5.9,0),h.quadraticCurveTo(4,1.84,1,1.88),h.lineTo(-4.54,1.88),h.closePath(),new Ii(h,{depth:1,bevelEnabled:!1})});ae(d,u,0,l,0,f,f,[.89,.74,.22][c],st/2)}W(11651002,-.16,.71,0,8.38,.12,3.31),W(ie,.81,1.67,0,3.33,1.95,2.95);for(let c of[-1,1]){W(jt,.87,2,1.5*c,2.99,.87,.095);for(let l of[-1,1])W(ie,.82+l*.5,2,1.57*c,.1,.91,.07);for(let l=-4;l<=3;l+=1.6)jn(ql,l,.31,1.89*c,.32,.092),De(ie,l,1.06,c*1.77,.037,.81);W(ie,-.71,1.47,c*1.76,7.38,.074,.07),it(ie,3,1.47,c*1.76,5.69,1.47,0,.052)}W(jt,2.52,2,0,.09,.87,2.62),W(ie,2.58,2,0,.09,.93,.14),W(a,.81,2.73,0,3.99,.24,3.33),W(ie,.8,2.89,0,3.26,.11,2.94),De(ht,.66,4.13,.08,.069,2.55),De(ie,.62,3.28,0,.31,.63),W(ie,.65,4.46,0,1.79,.13,.14),W(yt,.19,5.06,0,.9,.49,.077);for(let c=0;c<3;c++)W(c%2?Ct:2526652,-3+c*.65,1.05,.26,.58,.57,1.36);jn(16732201,-.66,1.77,1.64,.46,.115);for(let c=0;c<4;c++)ae(We,16087849,-3.6+c*.58,.99,-1.1,.31,.31,.31)}),e.push((c,l)=>{o.position.set(t,l+Math.sin(c*1.52+t)*.072,n+.19*Math.sin(c*.64)),o.rotation.set(.032*Math.sin(c*1.53),r,.021*Math.cos(c*1.29))})}
/* 행복크루즈 뉴코스모스호: 3층 유람선 + 탑승 항해 */
function wc(i,e){let o=new ft;i.add(o);o.name="wolmi-cruise";o.scale.setScalar(1.32);
const RED=0xd7263d,DARK=0x22303c;
It(o,()=>{
 let hull=Pn("cruise-hull",()=>{let h=new Wn;return h.moveTo(-6.6,-2.25),h.lineTo(2.6,-2.25),h.quadraticCurveTo(5.6,-2.1,7.7,0),h.quadraticCurveTo(5.6,2.1,2.6,2.25),h.lineTo(-6.6,2.25),h.closePath(),new Ii(h,{depth:1,bevelEnabled:!1})});
 ae(hull,0x8c1d2f,0,-.55,0,.94,.96,.62,st/2);
 ae(hull,RED,0,-.18,0,.985,.995,.3,st/2);
 ae(hull,ie,0,.28,0,1,1,.78,st/2);
 ae(hull,0xe8eef2,0,.78,0,.99,.99,.2,st/2);
 /* 1층 객실 */
 W(ie,-.5,1.62,0,9.8,1.55,4.15);
 for(let c of[-1,1]){W(jt,-.5,1.86,2.12*c,9.3,.66,.14);for(let k=0;k<8;k++)W(ie,-4.55+k*1.16,1.86,2.14*c,.1,.7,.05);W(RED,-.5,2.46,2.1*c,9.85,.15,.07);jn(0xff7a1a,-3.9,1.15,2.16*c,.34,.11);jn(0xff7a1a,2.9,1.15,2.16*c,.34,.11)}
 W(jt,4.42,1.86,0,.09,.66,3.4);
 pa("행복크루즈",-.5,1.12,2.13,5.4,.8,"#fff9e9","#c8102e");
 pa("행복크루즈",-.5,1.12,-2.13,5.4,.8,"#fff9e9","#c8102e",Math.PI);
 /* 2층 객실 */
 W(ie,-.8,3.18,0,8.4,1.45,3.75);
 for(let c of[-1,1]){W(jt,-.8,3.42,1.92*c,7.9,.62,.14);for(let k=0;k<7;k++)W(ie,-4.25+k*1.15,3.42,1.94*c,.1,.66,.05);W(RED,-.8,3.97,1.9*c,8.45,.14,.07)}
 W(jt,3.42,3.42,0,.09,.62,3.0);
 /* 3층 야외 전망덱 */
 W(0xe8eef2,-1,4.02,0,7.9,.2,4.0);
 for(let c of[-1,1]){W(ie,-1,4.78,1.96*c,7.9,.09,.09);W(ie,-1,4.42,1.96*c,7.9,.05,.05);for(let k=0;k<9;k++)De(ie,-4.75+k*.94,4.42,1.96*c,.04,.72)}
 W(ie,-4.92,4.78,0,.09,.09,3.95);for(let k=0;k<5;k++)De(ie,-4.92,4.42,-1.6+k*.8,.04,.72);
 /* 조타실 + 빨간 지붕 */
 W(ie,2.35,4.62,0,2.3,1.15,3.1);W(jt,3.52,4.82,0,.09,.55,2.7);
 for(let c of[-1,1])W(jt,2.35,4.82,1.56*c,2.0,.55,.08);
 W(RED,2.35,5.3,0,2.65,.18,3.45);
 /* 굴뚝·마스트·깃발 */
 De(RED,-3.7,4.85,0,.56,1.75);De(DARK,-3.7,5.82,0,.58,.28);
 De(ie,3.85,5.9,0,.07,2.7);W(RED,4.28,7.05,0,.85,.45,.05);
 De(ie,-5.6,4.9,0,.06,1.7);
 /* 전망덱 승객 */
 for(let k=0;k<7;k++){let px=-4.3+k*1.05,pz=(k%2?1.15:-1.15);ae(We,[0xff6b6b,0x4da6ff,0xffd76e,0x3ddc84][k%4],px,4.62,pz,.3,.42,.3);ae(We,0xf2c49b,px,5.02,pz,.24,.24,.24)}
 /* 구명보트 */
 for(let c of[-1,1]){W(0xff8c42,-.6,4.18,2.14*c,2.6,.42,.5);W(ie,-.6,4.44,2.14*c,2.3,.14,.42)}
});
// 영종도 해안과 영종대교
const isl=new ft;i.add(isl);isl.name="yeongjong";
const lamps=[];
It(isl,()=>{
 ae(We,0x6f9c8e,-6,.4,243,30,7.5,19);
 W(0x7aa79b,205,-1.6,38,95,2.6,78);
 for(let [hx,hy,hz,sx,sy] of [[185,1.2,58,44,6.5],[215,1.6,30,52,8],[198,1,8,40,5.5]])
  ae(We,0x6f9c8e,hx,hy,hz,sx,sy,26);
 const glow=(a,b,w,m=1,gap=0)=>lamps.push([a,b,w,m,gap]);
 for(let j=0;j<13;j++){
  const x=-144+17*j;
  ae(We,0x537e81,x,0,259,32,10+7*Math.sin(j*1.4)**2,21);
  ae(We,0x669883,x,0,246,24,5+4*Math.cos(j)**2,14);
 }
 W(0x98ada7,-40,-1,237,222,5,12);
 W(0xe5d3ae,-40,1.62,231,222,.34,2);
 for(let j=0;j<40;j++){
  const x=-139+j*5,h=3+((j*13)%7)+8*Math.pow(Math.cos(j*.25),8),z=235+j%3;
  W([0xcadce1,0xffecd3,0x8eb3c8][j%3],x,1.6+h/2,z,3.8,h,4);
  W(0x607f91,x,1.8+h,z,2.6,.42,3);
  for(let y=2.6;y<h+1;y+=1.6){
   W(0x577993,x,y,z-2,3,.65,.12);
   for(let c=-1;c<=1;c++)if(Math.sin(j*43+y*9+c*4)>.12)
    glow([x+c-.32,y,z-2.1],[x+c+.32,y,z-2.1],.18,(j+c)%4?1:2);
  }
 }
 pa("영종도",-38,21,232,18,4,"#eaf6f3","#176b5e",Math.PI);
 glow([-150,1.96,230],[69,1.96,230],.09,1,4);
 // Local longitudinal axis follows the shipping channel.
 const p=(u,y,d=0)=>[85+(u+d)*Math.SQRT1_2,y,150+(d-u)*Math.SQRT1_2];
 for(const y of [4,6])W(0xb7ccda,...p(8,y),256,.65,5,0,Math.PI/4);
 for(let u=-118;u<=136;u+=14)W(0x90a9ba,...p(u,.5),1.6,7,4,0,Math.PI/4);
 for(const side of [-1,1]){
  const d=side*2.4;
  glow(p(-120,6.4,d),p(136,6.4,d),.12,1,4);
  glow(p(-120,4,d),p(136,4,d),.16,0);
  for(let u=-120;u<136;u+=3)it(0x839eb4,...p(u,4,d),...p(u+3,6,d),.13);
  for(const u of [-32,32]){
   W(0xddeaf1,...p(u,10,d),1.7,24,1.35,0,Math.PI/4);
   W(0xe2eef0,...p(u,20),1.7,1,6,0,Math.PI/4);
   glow(p(u,4,d+side*.72),p(u,22,d+side*.72),.27,2,3);
  }
  const cable=u=>p(u,Math.abs(u)<=32?9+13*(u/32)**2:6.5+15.5*((72-Math.abs(u))/40)**2,d);
  for(let u=-72;u<72;u+=2){
   it(0xf6f4ec,...cable(u),...cable(u+2),.18);
   glow(cable(u),cable(u+2),.21,2,2);
   if(u%4===0)it(0xe7eff4,...cable(u),...p(u,6,d),.085);
  }
 }
});
bridgeLights(isl,e,'yeongjong',line=>lamps.forEach(args=>line(...args)));
isl.traverse(o=>{o.frustumCulled=false});
// 영종대교 상판 차량 양방향 통행 (우측통행, 승선 중에도 보임)
{const bp=(u,d)=>[85+(u+d)*Math.SQRT1_2,6.33,150+(d-u)*Math.SQRT1_2];
for(let k=0;k<16;k++){let dir=k%2?1:-1,car=new ft;isl.add(car);It(car,()=>Zf(0,0,.8));car.rotation.y=dir>0?Math.PI/4:-3*Math.PI/4;car.traverse(o=>{o.frustumCulled=false});
let off=k*16.3+(k%3)*4,sp=11+(k%4)*1.8;
e.push(t=>{let u=((off+t*sp*dir)%264+264)%264-126;car.position.set(...bp(u,dir*1.15))})}}

const DOCK=[-27,35],PTS=[DOCK,[-42,48],[-52,68],[-30,86],[8,92],[42,84],[58,60],[52,38],[18,28],DOCK];
function cat(p){let n=PTS.length-1,f=Math.min(.9999,Math.max(0,p))*n,k=Math.floor(f),u=f-k;
 let p0=PTS[Math.max(0,k-1)],p1=PTS[k],p2=PTS[k+1],p3=PTS[Math.min(n,k+2)],out=[0,0];
 for(let a=0;a<2;a++){out[a]=.5*((2*p1[a])+(-p0[a]+p2[a])*u+(2*p0[a]-5*p1[a]+4*p2[a]-p3[a])*u*u+(-p0[a]+3*p1[a]-3*p2[a]+p3[a])*u*u*u)}
 return out}
e.push((t,h)=>{
 let start=window.__mgCruiseStart,pr=start?(Date.now()-start)/96000:-1;
 if(pr>=0&&pr<1){
  let u=pr-Math.sin(pr*Math.PI*2)/(Math.PI*2)*.32;
  let [x,z]=cat(u),[x2,z2]=cat(Math.min(1,u+.004));
  o.position.set(x,h+.12+Math.sin(t*1.4)*.06,z);
  o.rotation.set(Math.sin(t*1.3)*.012,-Math.atan2(z2-z,x2-x),Math.cos(t*1.1)*.014);
  window.__mgCruiseSailing=true;
 }else{
  if(pr>=1){window.__mgCruiseStart=null;window.__mgCruiseSailing=false;window.__mgCruiseDone&&window.__mgCruiseDone()}
  o.position.set(DOCK[0],h+.12+Math.sin(t*1.4)*.06,DOCK[1]+Math.sin(t*.5)*.15);
  o.rotation.set(Math.sin(t*1.3)*.01,-.32,Math.cos(t*1.1)*.012);
 }
})}
function g2(i,e,t,n,r,s){return Pn(i+r,()=>{let a=new Pt,o=[],c=[];for(let u=0;u<=8;u++){let f=r+(s-r)*u/8;for(let d=0;d<=8;d++){let h=d/8,x=t*(1-f);if(o.push(n*(.14+x*h),1.75+e*f+.34*h*(1-f),x*(.19*Math.sin(st*h)+.18*h)),u*d){let g=u*9+d;c.push(g-10,g-9,g,g-10,g,g-1,g,g-9,g-10,g-1,g,g-10)}}}a.setAttribute("position",new dt(o,3)),a.setIndex(c);let l=a.toNonIndexed();return l.computeVertexNormals(),l})}function Ll(i,e,t,n,r,s){let a=new ft;i.add(a),a.scale.setScalar(n),a.name=r?"sailing-yacht":"motor-yacht";let o=Pn("yacht-hull",()=>{let l=new Wn;return l.moveTo(-5,-1.35),l.bezierCurveTo(-2.7,-1.9,3.6,-2,6.2,0),l.bezierCurveTo(3.6,2,-2.7,1.9,-5,1.35),l.closePath(),new Ii(l,{depth:1,bevelThickness:.09,bevelSize:.08,bevelSegments:2})});It(a,()=>{for(let[l,u,f,d,h]of[[1324120,.14,.94,.84,.68],[ie,.79,1,1,.71],[s,.49,1.01,1.014,.15],[13803885,.86,.92,.81,.07]])ae(o,l,0,u,0,f,d,h,st/2);W(mi,-5.34,.36,0,.9,.12,2.4);for(let l of[-1,1]){for(let u=0;u<5;u++){let f=u*1.69-4.44;De(ie,f,1.24,l*1.49,.029,.8),ae(We,1388102,f+.3,.62,l*(1.47+.26*Math.sin(u*.69)),.21,.11,.079)}it(ie,-4.44,1.64,l*1.49,2.32,1.64,l*1.49,.036),it(ie,2.32,1.64,l*1.49,5.95,1.43,0,.039),ae(We,l<0?16732986:3529384,2.32,1.64,l*1.49,.115,.09,.09)}if(r){W(ie,-.33,1.15,0,4,.63,2.12),W(jt,-.33,1.38,0,3.71,.32,2.17),De(ht,0,7.44,0,.069,13.16),it(ht,-4.45,1.79,.77,0,1.73,0,.07);for(let[l,u,f,d]of[["main",12,4.4,-1],["jib",10.2,5.12,1]])for(let[h,x,g]of[[0,.09,s],[.09,.51,ie],[.51,.56,s],[.56,.93,ie],[.93,1,s]])ae(g2(l,u,f,d,h,x),g,0,0,0,1,1,1);it(ie,0,13.81,0,5.9,1.44,0,.028),it(ie,0,13.81,0,-4.76,1.3,0,.028),W(yt,-.5,13.91,0,1,.44,.052),ae(xi,16774341,0,14.2,0,.11,.13,.11)}else{let l=Pn("flybridge",()=>new es(1,1,1,3,.16));ae(l,ie,-.42,1.33,0,6.8,1,2.65),ae(l,jt,-.67,2.02,0,5.4,1.02,2.52),W(jt,2.02,1.99,0,.17,1.3,2.42,0,0,.7),ae(l,ie,-1,2.62,0,6.21,.23,2.88),ae(l,ie,-1.47,2.92,0,3.49,.57,2.25),ae(l,2442850,-.76,3.4,0,2.56,.52,2.16);for(let u of[-1,1])W(ie,-2.54,3.74,u*.91,.15,2.2,.16,0,0,-.39),W(ie,-.22,2.1,u*1.28,.15,1,.09,0,0,.28),W(16774341,-1.09,2.47,u*1.29,4.68,.048,.05);ae(l,s,-1.43,4.56,0,3.93,.21,2.68),De(ie,-1.81,4.93,0,.29,.61),W(ie,-1.81,5.33,0,1.31,.14,.18),ae(l,ie,3.68,1.06,0,1.57,.27,1.66)}});let c=bh(t,a,r,Kf);i.add(c.mesh),ts.push(c.mesh),e.push(c.move)}function msc(i,e,n){if(n==="jeju"){divers(i,e)}else if(n==="busan"){let g=new ft;g.name="bukhangi";g.scale.setScalar(1.7);i.add(g);let tl=new ft;tl.position.set(-2.9,0,0);g.add(tl);It(g,()=>{ae(We,0x5b7d94,.2,0,0,3.1,.82,.78);ae(We,0xe8f1f6,.55,-.36,0,2.45,.52,.66);ae(We,0x4d6f88,-.35,1,0,.62,1.05,.13,0,0,-.42);ae(We,0x4d6f88,.75,-.42,1.12,1.25,.12,.72,.5,0,-.35);ae(We,0x4d6f88,.75,-.42,-1.12,1.25,.12,.72,-.5,0,-.35);ae(We,0x111111,2.62,.2,.5,.11,.11,.11);ae(We,0x111111,2.62,.2,-.5,.11,.11,.11);for(let k=0;k<4;k++){W(0x3d5a70,1.95-k*.22,.05,.76,.07,.62,.05);W(0x3d5a70,1.95-k*.22,.05,-.76,.07,.62,.05)}for(let k=0;k<7;k++)W(0xffffff,3.02,-.45,-.42+k*.14,.3,.36,.08)});It(tl,()=>{ae(We,0x4d6f88,-.55,.62,0,.62,1.25,.12,0,0,.5);ae(We,0x4d6f88,-.45,-.5,0,.55,.85,.12,0,0,-.45)});e.push((t,y)=>{let p=t%42,on=p<15,a=-2.4+(on?p/15:0)*4.8,vx=-Math.sin(a)*27,vz=Math.cos(a)*11,edge=on?Math.min(1,Math.min(p,15-p)/1.6):0;g.visible=edge>0;g.position.set(Math.cos(a)*27,y-.5-(1-edge)*3.2+Math.sin(t*1.1)*.13,32+Math.sin(a)*11);g.rotation.set(0,Math.atan2(-vz,vx),Math.sin(t*2.4)*.04);tl.rotation.y=Math.sin(t*3.2)*.38})}else if(n==="mokpo"){let g=new ft;g.name="daegae";g.scale.setScalar(1.55);i.add(g);let bd=new ft;g.add(bd);It(bd,()=>{ae(We,0xd94f2a,0,.95,0,1.9,.78,1.35);ae(We,0xe8641e,0,1.28,0,1.55,.55,1.05);ae(We,0xf2a65a,0,.62,.55,1.45,.42,.8);for(let k=-3;k<=3;k++)ae(We,0xb23a1d,k*.42,1.62,-.1,.16,.2,.16);for(let sd of[-1,1]){it(0xb23a1d,sd*.42,1.35,.95,sd*.5,2.05,1.25,.09);ae(We,0xffffff,sd*.5,2.18,1.3,.21,.24,.21);ae(We,0x111111,sd*.5,2.22,1.48,.1,.12,.08);ae(We,0xffb3a0,sd*1.15,.85,1.05,.24,.16,.12)}});let claws=[],legs=[];for(let sd of[-1,1]){let c=new ft;c.position.set(sd*1.55,.85,.75);g.add(c);let up=new ft;up.position.set(sd*.75,.28,.55);c.add(up);It(c,()=>{it(0xc7431f,0,0,0,sd*.75,.28,.55,.3);ae(We,0xd94f2a,sd*.95,.32,.72,.62,.5,.78);it(0xe8641e,sd*1.05,.12,.95,sd*1.3,-.28,1.75,.24)});It(up,()=>{it(0xf2782e,0,0,0,sd*.42,.62,.95,.22)});claws.push([c,up,sd]);for(let k=0;k<4;k++){let l=new ft;l.position.set(sd*1.55,.62,.55-k*.42);g.add(l);It(l,()=>{it(0xc7431f,0,0,0,sd*1.25,.42,-.15-k*.08,.17);it(0xe8641e,sd*1.25,.42,-.15-k*.08,sd*2.15,-.62,-.35-k*.16,.13)});legs.push([l,sd,k])}}e.push((t,y)=>{let ph=t*.32,dir=Math.cos(ph),sp=Math.abs(dir);g.position.set(13+Math.sin(ph)*11,y+.05+Math.abs(Math.sin(t*7))*.1*sp,35);g.rotation.set(0,dir*.14,Math.sin(t*7)*.045*sp);bd.position.y=Math.sin(t*7)*.06*sp;bd.rotation.z=Math.sin(t*3.5)*.03;for(let[c,up,sd]of claws){let snap=Math.max(0,Math.sin(t*1.4+sd))>0.86?1:0;c.rotation.z=sd*(.12+Math.sin(t*2.1+sd*2)*.14+snap*.3);c.rotation.x=-.1+Math.sin(t*1.7+sd)*.1;up.rotation.z=sd*(snap?-.15:.5+Math.sin(t*2.6+sd)*.18)}for(let[l,sd,k]of legs){l.rotation.y=sd*Math.sin(t*7+k*1.7+(sd>0?0:st))*.34*sp;l.rotation.z=sd*Math.max(0,Math.sin(t*7+k*1.7+(sd>0?st:0)))*.16*sp}})}else if(n==="yeosu"){let g=new ft;g.name="dolmun";g.scale.setScalar(1.95);i.add(g);let bd=new ft;g.add(bd);It(bd,()=>{ae(We,0x8e5bb5,0,1.1,0,1.45,1.55,1.45);ae(We,0x995b9f,0,2,0,1.17,.87,1.12);
for(let p=0;p<23;p++){let a=p*2.4,r=.32+.84*(p%5)/5;ae(We,0xba82bc,r*Math.cos(a),2.83-r*r*.4,r*Math.sin(a),.1,.06,.085)}
for(let side of [-1,1])ae(We,0xffffff,.62*side-.055,1.39,1.45,.053,.064,.03);
jn(0x673661,0,.8,1.4,.17,.06);ae(We,0xffffff,.62,1.3,1.18,.34,.42,.2);ae(We,0xffffff,-.62,1.3,1.18,.34,.42,.2);ae(We,0x111111,.62,1.3,1.36,.15,.21,.1);ae(We,0x111111,-.62,1.3,1.36,.15,.21,.1);ae(We,0xffb3c9,1.05,.78,.95,.24,.16,.14);ae(We,0xffb3c9,-1.05,.78,.95,.24,.16,.14)});let tn=[];for(let k=0;k<8;k++){let a=k/8*st*2,l=new ft;l.position.set(Math.cos(a)*.95,.35,Math.sin(a)*.95);l.rotation.y=-a;g.add(l);It(l,()=>{let px=0,py=0;for(let j=1;j<=14;j++){
 let u=j/14,arc=(u-.64)*6.3,nx=u<=.64?u*3.6:2.304+.63*Math.sin(arc),ny=u<=.64?-.48*Math.sin(u/.64*st):.63*(1-Math.cos(arc)),r=.37-.29*u;
 it(j%2?0x894b95:0x9054a0,px,py,0,nx,ny,0,r);
 ae(We,0x9054a0,nx,ny,0,r,r,r);
 for(let side of [-1,1])ae(We,0xf6c5c4,nx,ny-r*.74,side*r*.5,r*.37,r*.29,r*.35);
 px=nx;py=ny}});tn.push([l,k])}let rip=[];for(let k=0;k<3;k++){let rm=new er(new Zs(1,.045,7,48),new Zn({color:0xeaf7ff,transparent:!0,opacity:0}),1);rm.rotation.x=st/2;rm.visible=!1;i.add(rm);rip.push(rm)}
let bub=new er(We,new Zn({color:0xdff4ff,transparent:!0,opacity:.75}),18),bm=new et,bq=new Ht;bub.visible=!1;i.add(bub);
e.push((t,y)=>{let ph=(t+3.8)%18,sm;if(ph<3)sm=ph/3;else if(ph<8)sm=1;else if(ph<12.5)sm=1-(ph-8)/4.5;else sm=0;let e2=sm*sm*(3-2*sm),diving=(ph>=8&&ph<12.5)||ph<3;g.visible=sm>0;let gx=26+Math.sin(t*.13)*6;g.position.set(gx,y-6.4+e2*7+Math.sin(t*.9)*.12*e2,46);g.rotation.y=Math.sin(t*.3)*.35;g.rotation.z=Math.sin(t*1.4)*.05*e2;g.scale.setScalar(1.95*(.82+.18*e2));let pu=1+Math.sin(t*2.4)*.07*e2;bd.scale.set(pu,1+(pu-1)*1.4,pu);for(let[l,k]of tn){l.rotation.z=Math.sin(t*2.2-k*.9)*.2*e2-.06;l.rotation.x=Math.cos(t*1.8-k*.9)*.12*e2}
let act=diving&&e2>.02&&e2<.98;rip.forEach((rm,k)=>{rm.visible=act;if(!act)return;let rp=((t*.55+k/3)%1);rm.position.set(gx,y+.08,46);rm.scale.setScalar(1.6+rp*5.5);rm.material.opacity=.55*(1-rp)});
bub.visible=act;if(act){for(let k=0;k<18;k++){let bp=((t*.8+k/18)%1),bx=gx+Math.sin(k*2.7)*1.8,bz=46+Math.cos(k*2.7)*1.8,bs=.1+bp*.16;bm.compose(new _t(bx,y-.7+bp*.75,bz),bq,new _t(bs,bs,bs));bub.setMatrixAt(k,bm)}bub.instanceMatrix.needsUpdate=!0}})}}function htl(i,n){let g=new ft;g.name="nolHotel";let hp={masian:[-12,-30],daebudo:[-12,-30],jebudo:[-12,-30],anmyeondo:[-12,-30],ganghwa:[-12,-30],incheon:[-28,-27],mokpo:[-34,-27],yeosu:[-34,-28],jeju:[-40,-27],busan:[-40,-24],haeundae:[-40,-24],sokcho:[-40,-24]}[n]||[-40,-16];g.position.set(hp[0],0,hp[1]);i.add(g);let h={busan:26,haeundae:30,jeju:16,sokcho:20,mokpo:15,yeosu:18,incheon:17,masian:13,daebudo:12,jebudo:11,anmyeondo:12,ganghwa:11}[n]||16,c={busan:0xe8eef4,haeundae:0xdfe9f2,jeju:0xf3ead9,sokcho:0xe9f0e8,mokpo:0xf0e6da,yeosu:0xe6eef6,incheon:0xe8ecf2,masian:0xf2ead8,daebudo:0xf0e8d8,jebudo:0xe6f0e8,anmyeondo:0xf5ecd9,ganghwa:0xeaf0e2}[n]||0xe8eef4;g.userData.h=h;It(g,()=>{hotelDetails(h);W(0xd8cfc0,0,.5,1,15,1,13);W(c,0,h/2+1,0,11,h,9);W(0xbfd9ea,0,h/2+1,4.56,9.6,h-3,.14);W(0xbfd9ea,0,h/2+1,-4.56,9.6,h-3,.14);
 const seed=[...n].reduce((q,ch)=>q+ch.charCodeAt(0),0);
 for(let face=0;face<4;face++){
  const front=face<2,sign=face%2?-1:1,count=front?5:4;
  const pane=(mode,color,x,y,width,height,depth,offset)=>{
   const d=sign*((front?4.5:5.5)+offset);
   litBox(mode,color,front?x:d,y,front?d:x,front?width:depth,height,front?depth:width);
  };
  for(let row=0,y=3.4;y+1.86<h+1;y+=2.6,row++){
   pane(-1,0xffffff,0,y,front?10.4:8.5,.26,.22,.17);
   for(let col=0;col<count;col++){
    if(face===0&&y+1.9>=h-2.25&&y+.23<=h-.55)continue;
    const x=2*col-count+1,hash=(seed+13*row+face*5+col*7+row*col*3)%17;
    const mode=hash<4?-1:hash<10?0:hash<14?1:2;
    pane(mode,0x6fa8c9,x,y+1.23,1.43,1.59,.12,.18);
    pane(-1,0x7295a9,x+.29,y+1.23,.064,1.63,.05,.265);
   }
  }
  pane(1,0xffedd3,0,h+.95,front?11.1:9.1,.12,.12,.1);
 }
 for(let x of [-1.56,0,1.56])litBox(0,0x6da4bd,x,2.06,4.86,1.38,3,.13);
 litBox(3,0xfff6dd,0,3.95,6.57,6.9,.11,.14);
 W(0x2c4a63,0,h+1.5,0,11.8,1.1,9.8);W(0x3f6d8f,0,h+2.25,0,8.5,.5,6.5);ae(We,0x54c8e8,-2.2,h+2.7,0,2.6,.35,2);for(let x=-4.5;x<=4.5;x+=1.5)ae(We,0x5da85f,x,h+2.65,-3.4,.55,.5,.55);litBox(5,0xff8c1a,0,h-1.4,4.78,7.6,1.6,.18);W(0xffffff,0,2.2,4.72,5,3.4,.16);W(0x2c4a63,0,4.15,5.6,7,.35,2.2);for(let x of[-3.2,3.2])De(0x8a97a5,x,2,6.4,.14,4);for(let x of[-6.8,6.8]){De(0x7a5a3a,x,1.1,7.6,.16,2.2);if(SZ==="winter"){for(let o=0;o<6;o++){let c=o*2.4;it(0x7a5a3a,x,2.1,7.6,x+Math.cos(c)*.95,3.6,7.6+Math.sin(c)*.95,.05)}ae(We,0xffffff,x,2.25,7.6,.36,.14,.36)}else ae(We,SZ==="spring"?0xffb7d5:SZ==="autumn"?0xe67e22:0x4e9a51,x,3,7.6,1.05,.95,1.05)}for(let x=-4.8;x<=4.8;x+=2.4)ae(We,0xffb3c9,x,.95,6.9,.42,.34,.42);pa("HOTEL",0,h-1.4,4.9,6.4,1.25,"#863826","#ffffff",0)});return g}function sp(i,e,n){let g=new ft;g.name="special-"+n;i.add(g);It(g,()=>{let sb=(t,x,y,z,w,c)=>{pa(t,x,y,z,w*.78,w*.205,c||"#126760")};
if(n==="daebudo"){
// 구봉도 낙조전망대 + 개미허리 아치교
for(let k=0;k<9;k++)ae(We,0x7d7a72,-40+J()*7-3.5,-2.6+J()*1.4,20+J()*6-3,2.6+J()*2,2+J()*1.6,2.6+J()*2);
for(let k=0;k<=12;k++){let z=-3+k*1.75,x=-40+Math.sin(k/12*st)*2.6;W(0xe8e2d4,x,1.1+Math.sin(k/12*st)*1.5,z,2.6,.35,1.9,0,Math.cos(k/12*st)*.22);k%3===0&&De(0x9aa3ab,x,-1.4,z,.32,5.4);for(let sd of[-1,1])De(0xc8cfd6,x+sd*1.15,1.9+Math.sin(k/12*st)*1.5,z,.07,1.3)}
De(0x957159,-40,.88,21,5,.57,32);
for(let k=0;k<7;k++)De(0x838c94,-40+4*Math.sin(k),-2.6,21+4*Math.cos(k),.26,7);
for(let z of [20.3,21.7])jn(0xc6903b,-40,4.45,z,3.4,.21,0);
for(let k=0;k<44;k++){let b=k*Yt/44;it(0xe6b34e,-40+3.4*Math.cos(b),4.45+3.4*Math.sin(b),20.3,-40+3.4*Math.cos(b+.13),4.45+3.4*Math.sin(b+.13),21.7,.067)}
for(let j of [-1,1])for(let k=0;k<3;k++)it(0xd9a038,-40+3*j,4.4+k*.4,21,-40+7*j,3.7+k*1.6,21,.19);
sb("낙조전망대",-40,5.4,25.2,8.6,"#c0392b");
// 탄도항 방파제 + 풍력발전기 3기
W(0x8d9299,52,-1.15,10,34,1.9,4.4);for(let k=0;k<12;k++)ae(We,0x7d8288,37+k*2.8,-2.9,12.6,1.3,1.1,1.3);
for(let k=0;k<3;k++){let x=42+k*11;De(0xf4f6f8,x,3.4,10,.42,11);ae(We,0xf4f6f8,x,9.1,10,.62,.62,.9)}
// 포도밭 + 포도 조형물
for(let r=0;r<4;r++)for(let k=0;k<7;k++){let x=-47+k*2.6,z=-29+r*2.4;De(0x7a5a3a,x,1,z,.09,2);SZ==="winter"?ae(We,0x8a6a4a,x,2.05,z,.55,.35,.45):ae(We,k%2?0x4e9a51:0x5da85f,x,2.2,z,1.15,.75,.9)}
it(0x5a7a3a,-19,.4,-3.6,-19,6.4,-3.6,.24);ae(We,0x4e9a51,-17.4,6.8,-3.6,1.9,.38,1.2,0,0,-.4);
for(let r=0;r<4;r++)for(let k=0;k<=r;k++)ae(We,r%2?0x6b3fa0:0x7d4fb5,-19+(k-r/2)*1.35,5.5-r*1.25,-3.6,.8,.8,.8);
sb("대부포도",-19,1.1,-2.2,5.6,"#5b2d8e");
// 방아머리 해변 소나무 + 안내판
for(let k=0;k<7;k++){let x=14+k*3.4,z=-4.6+(k%2)*1.2;ae(Gt,0x7a5a3a,x,1.1,z,.16,2.2,.16,0,0,.12);ae(We,0x3e7d46,x+.3,2.9,z,1.7,.8,1.5)}
for(let sd of[-1,1])De(0x8a97a5,20+sd*2.2,1.2,-3.2,.12,2.4);sb("방아머리 해변",20,2.9,-3.1,7,"#205693");
}else if(n==="anmyeondo"){
// 할미·할아비바위 (바다 위 두 바위)
for(let k=0;k<10;k++)ae(We,k%2?0x6e6a63:0x7d7a72,-34+J()*6-3,-2.2+k*.95,24+J()*5-2.5,4.6-k*.32,2.8,3.8-k*.24);
for(let k=0;k<8;k++)ae(We,k%2?0x7d7a72:0x8a8578,-24+J()*5-2.5,-2.4+k*.8,27+J()*4-2,3.6-k*.28,2.4,3.2-k*.2);
De(0x7a5a3a,-34,7.6,24,.17,2);ae(We,0x3e7d46,-33.6,9.1,24,2.1,.95,1.9);
De(0x7a5a3a,-24,4.6,27,.15,1.7);ae(We,0x3e7d46,-23.7,5.9,27,1.7,.8,1.5);
sb("할미·할아비바위",-29,3.4,31.5,10,"#a93d25");
// 꽃지해변 소나무숲
for(let k=0;k<9;k++){let x=8+k*4.2,z=-6.5+(k%2)*1.6;ae(Gt,0x7a5a3a,x,1.4,z,.2,2.8,.2,0,0,.1);ae(We,0x2e7d46,x+.4,3.9,z,2.4,1.1,2.1);ae(We,0x3e7d46,x+.2,3,z,1.7,.8,1.5)}
for(let sd of[-1,1])De(0x8a97a5,24+sd*2.6,1.3,-3.4,.13,2.6);sb("꽃지해변",24,3.4,-3.3,7.5,"#205693");
// 방포항 방파제 + 등대
W(0x8d9299,52,-1.15,12,32,1.9,4.2);for(let k=0;k<11;k++)ae(We,0x7d8288,39+k*2.8,-2.9,14.4,1.3,1.1,1.3);
jf(64,12,0xf9f8ef);sb("방포항",52,3.2,16.8,6,"#205693");

// 꽃게다리 (대하랑꽃게랑 인도교): 나선형 진입로 + 케이블 + 꽃게·새우 조형물
{let A=[-16,-3],B=[6,36],dx=B[0]-A[0],dz=B[1]-A[1],L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L,px=uz,pz=-ux,ry=Math.atan2(dx,dz);
let P=t=>[A[0]+dx*t,A[1]+dz*t],Y=t=>2.3+Math.sin(Math.PI*t)*2.7,Wd=t=>3.2+2.6*Math.exp(-Math.pow((t-.5)/.13,2));
// 상판 + 난간 + 조명
for(let k=0;k<24;k++){let t=(k+.5)/24,[x,z]=P(t),y=Y(t),w=Wd(t),pitch=-Math.atan(Math.PI*2.7/L*Math.cos(Math.PI*t));
W(0xf0ead8,x,y,z,w,.38,L/24+.25,pitch,ry);W(0xc8552e,x,y-.34,z,w+.35,.3,L/24+.25,pitch,ry);
for(let sd of[-1,1]){let ox=x+px*sd*(w/2-.12),oz=z+pz*sd*(w/2-.12);De(0xd8dee6,ox,y+.62,oz,.07,1.25);
let t2=(k+1)/24,[x2,z2]=P(t2),w2=Wd(t2);it(0xf5f7fa,ox,y+1.28,oz,x2+px*sd*(w2/2-.12),Y(t2)+1.28,z2+pz*sd*(w2/2-.12),.09);
it(0xb9c4ce,ox,y+.72,oz,x2+px*sd*(w2/2-.12),Y(t2)+.72,z2+pz*sd*(w2/2-.12),.05)}
k%3===1&&ae(We,0xffd76e,x,y+1.55,z,.2,.2,.2)}
// 교각
for(let k=1;k<6;k++){let t=k/6,[x,z]=P(t);for(let sd of[-1,1])De(0x9aa3ab,x+px*sd*1.15,(Y(t)-3.4)/2,z+pz*sd*1.15,.42,Y(t)+3.4);W(0x8a97a5,x,Y(t)-.75,z,3.4,.45,1,0,ry)}
// 사장 케이블 주탑 2기
for(let t0 of[.3,.7]){let[x,z]=P(t0),top=Y(t0)+11;it(0xf5f7fa,x-ux*2.2,Y(t0)-.2,z-uz*2.2,x,top,z,.34);it(0xf5f7fa,x+ux*2.2,Y(t0)-.2,z+uz*2.2,x,top,z,.34);
ae(We,0xffd76e,x,top+.35,z,.34,.34,.34);
for(let j=-3;j<=3;j++){if(!j)continue;let t=t0+j*.055,[cx,cz]=P(t);for(let sd of[-1,1])it(0xe8eef4,x,top-.4,z,cx+px*sd*(Wd(t)/2-.15),Y(t)+.25,cz+pz*sd*(Wd(t)/2-.15),.045)}}
// 중앙 조타기 포토존
{let[x,z]=P(.5),y=Y(.5);De(0x5a646e,x+px*1.9,y+.8,z+pz*1.9,.16,1.6);jn(0x8a5a2e,x+px*1.9,y+2,z+pz*1.9,1.05,.13,0,ry);
for(let j=0;j<3;j++){let a=j/3*Math.PI;it(0x8a5a2e,x+px*1.9-Math.cos(a)*Math.cos(ry),y+2-Math.sin(a),z+pz*1.9+Math.cos(a)*Math.sin(ry),x+px*1.9+Math.cos(a)*Math.cos(ry),y+2+Math.sin(a),z+pz*1.9-Math.cos(a)*Math.sin(ry),.07)}}
// 양 끝 나선형 진입로 (꽃게 집게발 모양)
for(let end of[0,1]){let[ex,ez]=P(end),cx=ex+(end?ux:-ux)*5.2,cz=ez+(end?uz:-uz)*5.2,y0=Y(end);
for(let k=0;k<20;k++){let a=(k+.5)/20*Math.PI*2+(end?ry+Math.PI:ry),x=cx+Math.sin(a)*4.4,z=cz+Math.cos(a)*4.4,y=.35+(y0-.35)*(k+.5)/20;
W(0xf0ead8,x,y,z,2.7,.34,1.65,0,a+Math.PI/2);W(0xc8552e,x,y-.32,z,3,.28,1.65,0,a+Math.PI/2);
De(0xd8dee6,cx+Math.sin(a)*5.6,y+.6,cz+Math.cos(a)*5.6,.07,1.2);De(0xd8dee6,cx+Math.sin(a)*3.2,y+.6,cz+Math.cos(a)*3.2,.07,1.2)}
De(0x9aa3ab,cx,(y0-3.4)/2,cz,.5,y0+3.4)}
// 꽃게 조형물 (바다쪽 끝)
{let cx=B[0]+ux*5.2+px*8.6,cz=B[1]+uz*5.2+pz*8.6;for(let k=0;k<6;k++)ae(We,0x7d7a72,cx+J()*5-2.5,-2.6+J(),cz+J()*5-2.5,2.6,1.8,2.6);
let cy=2.3;ae(We,0xd64a1e,cx,cy,cz,5.4,2.5,4,0,ry);ae(We,0xe86a2e,cx-ux*.6,cy+1.1,cz-uz*.6,4.3,1.6,3.1,0,ry);
for(let sd of[-1,1]){let hx=cx+px*sd*4.6+ux*3.9,hz=cz+pz*sd*4.6+uz*3.9;
it(0xc23e16,cx+px*sd*2.4,cy-.3,cz+pz*sd*2.4,hx,cy+1.3,hz,.62);
ae(We,0xe8541e,hx+ux*1.8,cy+2.2,hz+uz*1.8,2.3,1.9,2.8,0,ry+sd*.5);
ae(We,0xf06a28,hx+ux*4+px*sd*.8,cy+3.1,hz+uz*4+pz*sd*.8,.9,.75,2.2,0,ry+sd*.85);
ae(We,0xf06a28,hx+ux*4-px*sd*.8,cy+3.1,hz+uz*4-pz*sd*.8,.9,.75,2.2,0,ry-sd*.85);
for(let j=0;j<4;j++){let bx=cx+px*sd*2.5-ux*(j*1.25-.6),bz=cz+pz*sd*2.5-uz*(j*1.25-.6),mx=bx+px*sd*3.4,mz=bz+pz*sd*3.4;
it(0xc23e16,bx,cy-.7,bz,mx,cy+.8,mz,.44);it(0xc23e16,mx,cy+.8,mz,mx+px*sd*2.2-ux*1,-1.7,mz+pz*sd*2.2-uz*1,.35)}
let ex2=cx+px*sd*1.25+ux*2,ez2=cz+pz*sd*1.25+uz*2;it(0xc23e16,ex2,cy+1.2,ez2,ex2+ux*.7,cy+3,ez2+uz*.7,.19);ae(We,0x22282e,ex2+ux*.8,cy+3.2,ez2+uz*.8,.44,.44,.44)}}
// 새우 조형물 (육지쪽 입구)
{let cx=A[0]-ux*5.2-px*8.2,cz=A[1]-uz*5.2-pz*8.2;De(0x8a97a5,cx,-.6,cz,1.5,3.4,24);
for(let k=0;k<9;k++){let a=k/8*2.5,x=cx+Math.sin(a)*2.5,z=cz+(Math.cos(a)-1)*1.7,y=3.4+Math.sin(a)*2.2-k*.12,r=1.05-k*.085;
ae(We,k%2?0xf07840:0xf58a4e,x,y,z,r,r*.92,r)}
ae(We,0xf58a4e,cx+2.9,5.1,cz-2.9,1.15,.32,1.5,0,.7);ae(We,0xf07840,cx+3.3,4.6,cz-2.4,.95,.28,1.3,0,1.1);
ae(We,0x22282e,cx-.75,4.15,cz+.55,.24,.24,.24);ae(We,0x22282e,cx-.75,4.15,cz-.55,.24,.24,.24);
it(0xd85a28,cx-.9,4.4,cz+.4,cx-3.6,6.4,cz+2.2,.07);it(0xd85a28,cx-.9,4.4,cz-.4,cx-3.6,6.4,cz-2.2,.07);
for(let j=0;j<4;j++)it(0xd85a28,cx-.4+j*.65,3.1,cz+.7,cx-.9+j*.75,1.9,cz+1.7,.09)}
// 다리 위 산책객
for(let[t,c]of[[.22,0xd63a2e],[.38,0x2e6f8e],[.57,0xf2b134],[.74,0x2e8e6e],[.86,0x7a4a8e]]){let[x,z]=P(t),y=Y(t)+.2;De(c,x,y+.75,z,.34,1.5);ae(We,0xf2c49b,x,y+1.78,z,.34,.36,.34);De(0x333a42,x,y+.08,z,.4,.35)}
sb("꽃게다리",3,7.6,31,11,"#c23e16");
bridgeLights(g,e,'anmyeondo',line=>{
 for(let sd of [-1,1]){
  function rail(t){let[x,z]=P(t),w=sd*(Wd(t)/2+.19);return [x+px*w,Y(t),z+pz*w]}
  for(let j=0;j<40;j++)line(rail(j/40),rail((j+1)/40),.11,1,1);
  for(let t0 of [.3,.7]){
   let[x,z]=P(t0),top=Y(t0)+11;
   line([x+sd*ux*2.2,Y(t0)-.2,z+sd*uz*2.2],[x,top,z],.365,0,.91);
   for(let j=-3;j<=3;j++)if(j){let t=t0+j*.055,[cx,cz]=P(t);
    line([x,top-.4,z],[cx+px*sd*(Wd(t)/2-.15),Y(t)+.25,cz+pz*sd*(Wd(t)/2-.15)],.071,2,1.82)}
  }
 }
});
}
}else if(n==="ganghwa"){
// 분오리돈대 (초승달 성곽)
for(let k=0;k<=14;k++){let a=-.9+k/14*1.8,x=-38+Math.sin(a)*13,z=16-Math.cos(a)*7;W(0x8a8578,x,2.6,z,3.4,5.2,2.2,0,-a);W(0x6e6a63,x,5.5,z,3.6,.7,2.5,0,-a);k%2===0&&W(0x5d594f,x,6.3,z,1.1,1,2.3,0,-a)}
W(0x7a9a52,-38,1.2,12,20,2.4,12);De(0x6b4a2f,-38,6.4,13,.14,4.6);W(0x2e5a9a,-36.8,8.2,13,2.4,1.1,.12);
for(let k=0;k<5;k++){let x=-46+k*4.4,z=8.5;De(0x7a5a3a,x,2.2,z,.17,2.4);ae(We,0x3e7d46,x+.3,4,z,1.9,.9,1.7)}
sb("분오리돈대",-38,8.6,19.5,8.5,"#5d594f");
// 동막 갯벌체험장 + 장화 대여
W(0xf2ead8,44,2.6,-16,15,5.2,8.5);W(0x2e8e6e,44,5.6,-16,15.8,.8,9.3);sb("갯벌체험장",44,4,-11.5,10,"#126760");
for(let k=0;k<5;k++){let x=37.5+k*3.4;W(0xff8c1a,x,.6,-9.4,.55,1.2,.55);W(0xff8c1a,x+.75,.6,-9.4,.55,1.2,.55)}
sb("장화 대여",44,2.4,-9.2,7,"#126760");
// 강화 인삼·순무 조형
ae(We,0xf3ead9,58,1.8,-6,1.5,2.4,1.5);for(let k=0;k<5;k++){let a=k/5*Yt;it(0xe8dcc0,58,3.4,-6,58+Math.cos(a)*1.7,.4,-6+Math.sin(a)*1.7,.3)}
for(let k=0;k<4;k++)ae(We,0x4e9a51,58+(k-1.5)*.55,4.6,-6,.55,1.1,.35,0,0,(k-1.5)*.4);
ae(We,0xf5f0e6,63,1.1,-6,1.25,1.5,1.25);ae(We,0x9a7bc8,63,2.1,-6,1.1,.7,1.1);
for(let k=0;k<3;k++)ae(We,0x4e9a51,63+(k-1)*.5,3.1,-6,.45,1,.3,0,0,(k-1)*.45);
sb("강화 인삼·순무",60.5,6.4,-5.6,9,"#7a4a8e");
}else{
// 바닷길: 갯벌 위 제방 도로, 물이 차면 잠김
let roadTop=z=>z<0?.1:.1-2.9*(1-Math.exp(-z/16));
// 큰 도로와 이어지는 진입부
for(let z=-16;z<0;z+=2){let zm=z+1,w=4.3+Math.min(1,Math.max(0,(-zm-2)/9))*2.4;W(0x9a8468,8,-2.75,zm,w+1.9,5.4,2.3);W(0x42474f,8,-.04,zm,w,.3,2.3);for(let sd of[-1,1])W(0xf5f7fa,8+sd*(w/2-.2),.13,zm,.14,.05,2.3)}
for(let k=0;k<5;k++)W(0xf5d76e,8,.14,-13+k*2.9,.26,.06,1.5);
let causeway=new ft;g.add(causeway);It(causeway,()=>{
for(let z=0;z<42;z+=2){let zm=z+1,top=roadTop(zm),tap=zm>30?Math.max(.35,1-(zm-30)/16):1,ang=Math.atan(2.9/16*Math.exp(-zm/16));W(0x9a8468,8,top-2.85,zm,6.2*tap,5.4,2.3,ang);W(0x42474f,8,top-.14,zm,4.3*tap,.3,2.3,ang);for(let sd of[-1,1])W(0xf5f7fa,8+sd*1.95*tap,top+.03,zm,.14,.05,2.3,ang)}
for(let k=0;k<14;k++){let z=1+k*2.9;W(0xf5d76e,8,roadTop(z)+.04,z,.26,.06,1.5,Math.atan(2.9/16*Math.exp(-z/16)))}
for(let k=0;k<6;k++)for(let sd of[-1,1]){let z=1+k*6,top=roadTop(z);De(0x9aa3ab,8+sd*2.05,top+.5,z,.1,1);ae(We,0xffd76e,8+sd*2.05,top+1.05,z,.22,.22,.22)}
});
e.push((t,y)=>{causeway.visible=y<-1.4});
// 교차로 모서리 아스팔트 (큰 도로와 바닷길 연결)
for(let sd of[-1,1]){De(0x42474f,8+sd*2.5,-.045,-6.5,2.7,.11); // 둥근 모서리 아스팔트
for(let k=0;k<=6;k++){let a2=k/6*st/2;W(0xd8dee6,8+sd*2.5+sd*2.62*Math.sin(a2),.03,-6.5+2.62*Math.cos(a2)-2.62,.34,.07,.16,0,sd*a2)}} // 곡선 연석선
for(let k=0;k<7;k++){let a2=(k+.5)/7*st/2;W(0xffd76e,2+5*Math.sin(a2),.06,-3.8-5*Math.cos(a2),.85,.05,.16,0,-a2)} // 진입 회전 유도선
for(let k=0;k<9;k++){let a2=(k+.5)/9*st/2;W(0xffd76e,9*Math.cos(a2),.06,-3.8-9*Math.sin(a2),.85,.05,.16,0,a2)} // 진출 회전 유도선
// 바닷길 차단봉 + 열림/닫힘 표지판
W(0x5a646e,5.55,.62,-5.5,.55,1.25,.55);W(0xf5f7fa,5.55,1.32,-5.5,.62,.18,.62);W(0x5a646e,10.45,.5,-5.5,.34,1,.34);
for(let sd of[-1,1])De(0x8a97a5,8+sd*2.75,1.8,-5.5,.16,3.6);W(0x5a646e,8,3.62,-5.5,5.9,.22,.22);
let gateArm=new ft;gateArm.position.set(5.55,1.18,-5.5);g.add(gateArm);It(gateArm,()=>{for(let k=0;k<5;k++)W(k%2?0xf5f7fa:0xd63a2e,.55+k*.95,0,0,.95,.34,.18);W(0x333a42,-.42,0,0,.5,.42,.3)});
let signClosed=new ft;g.add(signClosed);It(signClosed,()=>{pa("바닷길 닫힘",8,2.72,-5.5,5.6,1.65,"#c0392b")});
let signOpen=new ft;g.add(signOpen);It(signOpen,()=>{pa("바닷길 열림",8,2.72,-5.5,5.6,1.65,"#1e8449")});
let lampRed=new ft;g.add(lampRed);It(lampRed,()=>{ae(We,0xff2a1a,5.55,1.72,-5.5,.3,.3,.3)});
let lampGreen=new ft;g.add(lampGreen);It(lampGreen,()=>{ae(We,0x2ee66b,5.55,1.72,-5.5,.3,.3,.3)});
let armA=0;e.push((t,y)=>{let open=y<-4.6;armA+=((open?1.22:0)-armA)*.055;gateArm.rotation.z=armA;signClosed.visible=!open;signOpen.visible=open;lampRed.visible=!open;lampGreen.visible=open});
for(let sd of[-1,1])De(0x8a97a5,15.5+sd*2.4,1.3,-3.4,.13,2.6);sb("제부도 바닷길",15.5,3.2,-3.3,8,"#a93d25");
// 매바위
for(let k=0;k<9;k++)ae(We,k%2?0x6e6a63:0x7d7a72,-40+J()*7-3.5,-1.6+k*.85,22+J()*5-2.5,4.2-k*.3,2.6,3.6-k*.22);
De(0x7a5a3a,-40,6.6,22,.18,2.2);ae(We,0x3e7d46,-39.5,8.2,22,2.3,1,2);sb("매바위",-40,2.2,27.2,5.6,"#25394e");
// 빨간 등대
for(let k=0;k<7;k++)ae(We,0x7d7a72,40+J()*6-3,-2.8+J(),16+J()*5-2.5,2.2,1.6,2.2);
jf(40,16,0xd63a2e);De(0xd63a2e,40,5.55,16,1.72,1.54,32);sb("제부도 등대",40,3.4,20.6,6.4,"#c0392b");
// 해상케이블카 타워 + 케이블
for(let[x,z]of[[30,-16],[54,36]]){for(let sd of[-1,1])it(0x8a97a5,x+sd*2.2,0,z,x,12.6,z,.22);W(0x8a97a5,x,12.9,z,5.6,.5,.6);De(0x5a646e,x,13.5,z,.5,.7)}
for(let sd of[-1,1])it(0x3c454e,30+sd*1.6,13.2,-16,54+sd*1.6,13.2,36,.05);
sb("해상케이블카",30,8.6,-13.2,8,"#205693");
}});
if(n==="anmyeondo"){let sun=new ft;sun.position.set(-29,2.6,44);i.add(sun);It(sun,()=>{ae(We,0xffb03a,0,0,0,3.2,3.2,3.2)});e.push(()=>{let h=new Date().getHours()+new Date().getMinutes()/60;sun.visible=h>16&&h<18.6;sun.position.y=4.6-(h-16)*1.1})}
else if(n==="ganghwa"){let boat=new ft;i.add(boat);It(boat,()=>{W(0x2e6f8e,0,.6,0,2.2,1,5.4);W(0xffffff,0,1.6,-.6,1.7,1.1,2);De(0x8a97a5,0,3.4,.8,.09,4)});e.push((t,h)=>{let p=((t*.014)%1+1)%1,q=p<.5?p*2:2-p*2,bx=-14+40*q;boat.visible=h>regionalFlat('ganghwa')(bx,58)+.35;boat.position.set(bx,h-.15,58);boat.rotation.y=p<.5?Math.PI/2:-Math.PI/2})}
else if(n==="daebudo"){for(let k=0;k<3;k++){let b=new ft;b.position.set(42+k*11,9.1,10.75);i.add(b);It(b,()=>{for(let a=0;a<3;a++)it(0xffffff,0,0,0,5.8*Math.cos(a*Yt/3),5.8*Math.sin(a*Yt/3),0,.18)});e.push(t=>b.rotation.z=t*1.15+k*2.1)}}
else if(n==="jebudo"){for(let k=0;k<3;k++){let c=new ft;i.add(c);It(c,()=>{W(0x2c4a63,0,1.05,0,.16,2.1,.16);W(k%2?0xf5bd27:0xde4232,0,-.5,0,2.1,2,2.1);litBox(1,0xbfd9ea,0,-.15,1.08,1.8,1,.08);litBox(1,0xbfd9ea,0,-.15,-1.08,1.8,1,.08);W(0xffffff,0,.62,0,2.3,.28,2.3)});e.push(t=>{let p=((t*.016+k/3)%1+1)%1,q=p<.5?p*2:2-p*2;c.position.set(30+24*q+(p<.5?-1.6:1.6),11.6,-16+52*q)})}
// 큰 도로에서 바닷길로 회전 진입하는 차량 (닫히면 큰 도로로 직진)
let rt=z=>z<0?.1:.1-2.9*(1-Math.exp(-z/16));
for(let k=0;k<2;k++){let car=new ft;i.add(car);It(car,()=>Zf(0,0,.9));
let cs=k*111.4,cv=8,clast=null,wait=0,wait2=0,waitG=0;
e.push((t,y)=>{let open=y<-4.6;
let dt=clast==null?0:Math.min(.05,Math.max(0,t-clast));clast=t;
let P=open?222.7:240;cs=((cs%P)+P)%P;
let ped=globalThis.__jb&&globalThis.__jb.ped,target=8;
// 정지 지점: 진입 횡단보도 앞 / 진출 합류 양보선 / 닫힘 시 큰 도로 횡단보도 앞
// 양보: 동행 차선 진입 전(151)에서 동행 간격 확보, 합류 직전(156.8)에서 서행 큐 양보, 양끝 회전 진입 게이트. 모두 시간 제한으로 교착 방지
let jb=globalThis.__jb||{};
let stops=open?[{at:53.5,when:ped},{at:151,when:(jb.east||[]).some(ex=>ex>-2&&ex<11)&&wait<12},{at:156.8,when:(jb.west||[]).some(wx=>wx>0&&wx<10)&&wait2<8},{at:P-14,when:(jb.east||[]).some(ex=>ex>-64&&ex<-52)&&waitG<6}]:[{at:53.5,when:ped},{at:174.2,when:ped},{at:114,when:(jb.west||[]).some(wx=>wx>52&&wx<64)&&waitG<6},{at:P-6,when:(jb.east||[]).some(ex=>ex>-64&&ex<-52)&&waitG<6}];
for(let stp of stops){if(!stp.when)continue;let d=stp.at-cs;if(d>0&&d<16)target=Math.min(target,Math.max(0,d*.55))}
if(open&&((cs>58&&cs<72)||(cs>146&&cs<165)))target=Math.min(target,5.2); // 곡선 구간 감속
// 앞차 간격: 진입 동행/진출 서행 구간에서 일반 차량과 부딪히지 않게
let eastAhead=null,westAhead=null;
if(open?cs<72:cs%240<120){let x0=open?-60+cs:-60+cs%240;for(let ex of jb.east||[]){let g=ex-x0;if(g>0&&g<9){target=Math.min(target,Math.max(0,(g-5.2)*2.2));if(eastAhead==null||ex<eastAhead)eastAhead=ex}}}
if(open?cs>155:cs%240>=120){let x0=open?162.73-cs:60-(cs%240-120);for(let wx of jb.west||[]){let g=x0-wx;if(g>0&&g<9){target=Math.min(target,Math.max(0,(g-5.2)*2.2));if(westAhead==null||wx>westAhead)westAhead=wx}}}
// 회전 차량끼리 간격 유지
let oc=(jb.turnCs||[])[1-k];if(oc!=null){let g=((oc-cs)%P+P)%P;if(g>0&&g<9)target=Math.min(target,Math.max(0,(g-5.9)*1.3))}
cv+=(target-cv)*Math.min(1,dt*(target>cv?3.2:2.4));cs+=cv*dt;
// 앞차와 겹치지 않게 위치 클램프
if(eastAhead!=null&&(open?cs<72:cs%240<120)){let u=open?cs:cs%240,maxU=eastAhead+60-5.6;if(u>maxU&&u<maxU+3){cs+=maxU-u;cv=Math.min(cv,3)}}
if(westAhead!=null&&open&&cs>155){let maxCs=157.13-westAhead;if(cs>maxCs&&cs<maxCs+3){cs=maxCs;cv=Math.min(cv,3)}}
if(westAhead!=null&&!open&&cs%240>=120){let u=cs%240,maxU=180-westAhead-5.6;if(u>maxU&&u<maxU+3){cs+=maxU-u;cv=Math.min(cv,3)}}
wait=open&&Math.abs(cs-151)<.6&&cv<.5?wait+dt:0;
wait2=open&&Math.abs(cs-156.8)<.6&&cv<.5?wait2+dt:0;
waitG=(Math.abs(cs-(open?P-14:P-6))<.6||Math.abs(cs-114)<.6)&&cv<.5?waitG+dt:0;
for(let stp of stops){if(stp.when&&cs>stp.at&&cs<stp.at+1.2&&target<.6)cs=stp.at}
if(globalThis.__jb){let J=globalThis.__jb;J.merging=(k?J.merging:false)||(open&&cs>156&&cs<169);if(!k){J.turnEast=[];J.turnWest=[]}J.turnCs=J.turnCs||[null,null];J.turnCs[k]=cs;
if(open){if(cs<67)J.turnEast.push(-60+cs);if(cs>152.5&&cs<156)J.turnEast.push(2.5);if(cs>P-20)J.turnEast.push(-66);if(cs>155)J.turnWest.push(cs-162.73)}
else{let u=cs%240;if(u<120)J.turnEast.push(-60+u);else J.turnWest.push(u-180);if(cs>228)J.turnEast.push(-66);if(cs>108&&cs<120)J.turnWest.push(-66)}}
let s=cs,x,z,dx,dz,cy=0;
if(!open){let u=s%240;if(u<120){x=-60+u;z=-8.8;dx=1;dz=0}else{x=60-(u-120);z=-12.8;dx=-1;dz=0}}
else if(s<62){x=-60+s;z=-8.8;dx=1;dz=0}
else if(s<69.85){let a=(s-62)/5;x=2+5*Math.sin(a);z=-3.8-5*Math.cos(a);dx=Math.cos(a);dz=Math.sin(a);cy=rt(z)*Math.min(1,(s-62)/7.85)}
else if(s<107.65){x=7;z=-3.8+(s-69.85);dx=0;dz=1;cy=rt(z)}
else if(s<110.79){let a=s-107.65;x=8-Math.cos(a);z=34+Math.sin(a);dx=Math.sin(a);dz=Math.cos(a);cy=rt(34)}
else if(s<148.59){x=9;z=34-(s-110.79);dx=0;dz=-1;cy=rt(z)}
else if(s<162.73){let a=(s-148.59)/9;x=9*Math.cos(a);z=-3.8-9*Math.sin(a);dx=-Math.sin(a);dz=-Math.cos(a);cy=rt(z)*Math.max(0,1-(s-148.59)/14.14)}
else{x=-(s-162.73);z=-12.8;dx=-1;dz=0}
car.position.set(x,cy,z);car.rotation.y=-Math.atan2(dz,dx)})}}}/* Soft billboards with a sub-pixel core, shared by the three night scenes. */
function skyLights(parent,capacity,name){
 const geo=new Pt,loc=new dt(new Float32Array(capacity*3),3),ink=new dt(new Float32Array(capacity*4),4);
 geo.setAttribute('position',loc.setUsage(pi));geo.setAttribute('tintSize',ink.setUsage(pi));
 const mat=new gn({transparent:true,depthWrite:false,blending:2,uniforms:{heightPx:{value:1},strength:{value:1}},vertexShader:`
 attribute vec4 tintSize; varying vec3 rgb; uniform float heightPx;
 void main(){
  vec4 eye=modelViewMatrix*vec4(position,1.);
  float unit=heightPx*projectionMatrix[1][1]*.5;
  if(projectionMatrix[2][3]<0.)unit/=max(1.,-eye.z);
  float span=tintSize.w*unit;
  gl_PointSize=clamp(span,3.,100.);
  rgb=tintSize.xyz*min(1.,.28+span*.24);
  gl_Position=projectionMatrix*eye;
 }`,fragmentShader:`
 varying vec3 rgb; uniform float strength;
 void main(){
  vec2 uv=gl_PointCoord-.5;float d=dot(uv,uv);
  if(d>.25)discard;
  float core=1.-smoothstep(.002,.014,d);
  float aura=.36*exp(-36.*d)+.15*exp(-12.*d);
  gl_FragColor=vec4((rgb*(core+aura)+vec3(.11)*core*max(rgb.x,max(rgb.y,rgb.z)))*strength,1.);
 }`});
 const obj=new qs(geo,mat);obj.name=name;obj.frustumCulled=false;obj.renderOrder=4;obj.userData.showResource=true;parent.add(obj);
 let n=0;
 return {obj,put(x,y,z,c,w,b=1){
  if(n>=capacity||b<=0)return;
  loc.setXYZ(n,x,y,z);ink.setXYZW(n,c[0]*b,c[1]*b,c[2]*b,w);n++;
 },flush(power=1){
  mat.uniforms.heightPx.value=window.__mgRenderer.domElement.height;
  mat.uniforms.strength.value=power;
  obj.visible=n>0&&power>.001;geo.setDrawRange(0,n);
  for(const attr of [loc,ink]){attr.clearUpdateRanges?.();attr.addUpdateRange?.(0,n*attr.itemSize);attr.needsUpdate=true}
  n=0;
 }};
}
function bridgeLights(parent,frames,region,draw){
 const beams=[],dots=[];
 function line(a,b,width,mode,gap=0){
  const start=new _t(...a),v=new _t(...b).sub(start),length=v.length();
  const center=start.clone().addScaledVector(v,.5);
  if(gap){let count=Math.max(1,Math.round(length/gap));for(let j=0;j<count;j++)dots.push([start.clone().addScaledVector(v,j/count),mode,width])}
  const q=new Ht().setFromUnitVectors(new _t(0,1,0),v.normalize());
  beams.push([new et().compose(center,q,new _t(width,length+width*.37,width)),center,mode]);
 }
 draw(line);
 const material=new Zn({transparent:true,opacity:0,depthWrite:false});
 const tubes=new er(new ci(1,1,1,7),material,beams.length);
 const bulbs=skyLights(parent,dots.length,'bridge-jewels');
 tubes.name='bridge-lights-'+region;tubes.userData.showResource=true;
 const tint=new ze;
 beams.forEach(([pose],j)=>{tubes.setMatrixAt(j,pose);tubes.setColorAt(j,tint)});
 parent.add(tubes);
 const colors=region==='yeongjong'?[0x53caff,0x798aff,0xb596ff,0x65eced]:region==='yeosu'?[0xff8862,0xffda84,0xff6977,0xf5b9ff]:region==='anmyeondo'?[0xd087ff,0x679bff,0x78edff,0xff83d3]:[0x52dfff,0x668aff,0xce85ff,0xff98bf,0xffd887,0x63ffdf];
 const stops=colors.map(v=>new ze(v)),gold=new ze(0xffcf80),ice=new ze(0xc1eaff);
 function tone(p,m,t){
  if(m===1)return gold;
  const v=(p.x*.021+p.z*.013+p.y*.024+t*.29+99*stops.length)%stops.length;
  tint.copy(stops[Math.floor(v)]).lerp(stops[(Math.floor(v)+1)%stops.length],v%1);
  return m===2?tint.lerp(ice,.42):tint;
 }
 const rgb=[0,0,0];
 frames.push(t=>{
  const amount=Math.min(1,Kf.value*1.18);
  tubes.visible=amount>.01;
  if(!tubes.visible){bulbs.obj.visible=false;return}
  material.opacity=amount*(region==='busan'&&parent.userData.inShow?.72:.95);
  for(let j=0;j<beams.length;j++){const [,p,m]=beams[j];tubes.setColorAt(j,tone(p,m,t))}
  tubes.instanceColor.needsUpdate=true;
  for(const [p,m,w] of dots){
   let c=tone(p,m,t);
   rgb[0]=Math.sqrt(c.r);rgb[1]=Math.sqrt(c.g);rgb[2]=Math.sqrt(c.b);
   bulbs.put(p.x,p.y+.07,p.z,rgb,Math.max(1.7,Math.min(3.8,w*16)),.56+.51*Math.pow(.5+.5*Math.cos(p.x*.22+p.z*.16-t*1.18),5))
  }
  bulbs.flush(material.opacity*(region==='anmyeondo'?.58:.83));
 });
}
function gwanganLights(g,e){
 bridgeLights(g,e,'busan',line=>{
  const height=x=>Math.abs(x)<=38?9+10.6*(x/38)**2:19.6-(Math.abs(x)-38)*.308;
  for(let side of [-1,1]){
   const z=44+side*2.4;
   for(let x=-74;x<74;x+=2){
    line([x,height(x),z],[x+2,height(x+2),z],.136,0,1);
    line([x,8.45,44+side*2.59],[x+2,8.45,44+side*2.59],.118,2,2);
    if(x%4===0)line([x,8.16,z],[x,height(x),z],.058,2)
   }
   for(let x of [-38,38]){
    for(let j=0;j<10;j++)line([x,j*2,44+side*3.04],[x,2+j*2,44+side*3.04],.25,0,.65);
    line([x,20.03,41],[x,20.03,47],.16,1,.65)
   }
  }
 });
}
function dolsanLights(g,e){
 bridgeLights(g,e,'yeosu',line=>{
  for(let side of [-1,1]){
   const z=34+side*2.81;
   for(let x=-50;x<50;x+=2)line([x,6.6,z],[x+2,6.6,z],.125,1,1);
   for(let x of [-21,21]){
    for(let j=0;j<9;j++)line([x,1+j*2,34+side*3.45],[x,3+j*2,34+side*3.45],.21,0,.6);
    for(let j=1;j<=9;j++)for(let dir of [-1,1])line([x,18.2,34+side*2.7],[x+dir*j*21/9,6.14,34+side*2.7],.093,j%3?0:1,2.3)
   }
  }
 });
}
// Same clock for scheduled and replay sessions. Restore the map when the show ends.
function performanceView(root,frames,kind,render){
 const beach=root.name==="regional-haeundae";
 const drone=kind==='drone',params=new URLSearchParams(location.search),label=drone?'드론쇼':'불꽃쇼';
 const start=drone?72000:75600;let forced=drone?params.has(kind):Number(params.get(kind))>=1;
 const offset=Number(params.get(kind)),jump=Number.isFinite(offset)&&offset>1?offset%600:0;
 const startTime=performance.now()/1000;
 let viewing=false,replay=null,auto=false,hidden=false,ratio='',live=false;
 let oldSky=null;
 const scene=root.parent.parent;
 const nightSky=new ze(0x020618);
 const ui=document.createElement('div');
 ui.className='coast-show';
 ui.innerHTML='<style>body.showtime :is(#menus,#panel,#guide,#mgShare,.mgCalBar,#mgPinLayer,#nolCard,#mgPinsBtn,#mgPinCard,#mgPinList,#facBtn,#menuToggle,.tcCard,#mgLoading,#spotList,.mgPin,#droneUi,#speech,#shoutBubble,#mgShout,#mgMuseumBtn,#mgDanger,#notice,#flatKey,#camera,#tools,#mgCardDlg,#mgMuseumCard,#mgVrCard,dialog){visibility:hidden!important}body.showtime #menus *{display:none!important}body.showtime #view{touch-action:none;background:#020618}body.showtime,body.showtime #map{background:#020618!important;overflow:hidden!important}body.showtime #map main{height:100dvh!important;bottom:0!important}body.showtime .downGuide{display:none!important}body.showtime .coast-show:before{content:"";position:fixed;inset:0;z-index:59;pointer-events:none;background:linear-gradient(to top,#020719bf,transparent 12%)}@media (max-aspect-ratio: 3/4){body.showtime .coast-show:before{background:linear-gradient(to top,#02071988,transparent 15%)}}.coast-show button{position:fixed;z-index:109;display:flex;align-items:center;gap:10px;color:white;font:700 15px Pretendard,sans-serif;background:#071c38df;border:1px solid #b8e8ff69;padding:12px 18px;border-radius:28px;box-shadow:0 5px 22px #02173544;cursor:pointer}.coast-show [hidden]{display:none!important}.coast-show .watch{left:50%;bottom:calc(163px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);white-space:nowrap}.coast-show .exit{top:calc(14px + env(safe-area-inset-top,0px));right:14px;padding:10px 14px;font-size:13px}.coast-show .dismiss{bottom:calc(191px + env(safe-area-inset-bottom,0px));left:calc(50% + 58px);padding:5px 9px}.coast-show .clock{pointer-events:none;position:fixed;bottom:calc(163px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);background:#06162fcb;color:white;border-radius:30px;font:600 14px Pretendard,sans-serif;padding:9px 15px;z-index:61;white-space:nowrap}</style><button hidden class="watch" id="'+kind+'Btn">✦ '+label+' 보기</button><button hidden class="dismiss" aria-label="오늘은 안내 닫기">×</button><button hidden class="exit">✕　지도 보기</button><span class="clock" hidden></span>';
 document.body.appendChild(ui);
 const nav=document.createElement('nav');
 nav.hidden=true;nav.setAttribute('aria-label','드론쇼 장면 이동');
 nav.innerHTML='<style>.coast-show nav{position:fixed;display:flex;align-items:center;gap:4px;bottom:calc(14px + env(safe-area-inset-bottom,0px));left:50%;transform:translateX(-50%);z-index:110;background:#05132bb8;color:#e4f7ff;border-radius:30px;white-space:nowrap}.coast-show nav button{position:static;background:transparent;box-shadow:none;border:0;font-size:22px;padding:7px 16px}.coast-show nav span{min-width:116px;text-align:center;font:600 13px Pretendard,sans-serif}</style><button aria-label="이전 장면">‹</button><span></span><button aria-label="다음 장면">›</button>';
 if(drone)ui.appendChild(nav);
 let active=-1;
 const seek=d=>{
  const length=window.__droneSeq().length;
  replay=performance.now()/1000-(14+16*((active+d+length)%length));
 };
 nav.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>seek(i?1:-1));
 const [open,dismiss,exit]=ui.querySelectorAll('button'),count=ui.querySelector('.clock');
 const today=()=>new Date(Date.now()+32400000).toISOString().slice(0,10);
 const key=drone?(beach?"haeundaeDroneHidden":"mgDroneBtnHidden"):'mgFireworksHidden';
 try{hidden=localStorage.getItem(key)===today()}catch{}
 const saved=()=>{try{localStorage.setItem(key,today())}catch{}};
 dismiss.onclick=()=>{hidden=true;saved()};
 const time=()=>((Date.now()/1000+32400)%86400)-start;
 const frameSize=()=>[innerWidth,innerHeight,canvas.width,canvas.height].join(':');
 function focus(){
  const cam=window.__mgCam;if(!cam||!Ot)return;
  const w=cam.right-cam.left,h=cam.top-cam.bottom;
  const zoom=drone?Math.min(w/104,h/92):Math.min(w/(innerWidth<600?118:166),h/97);
  if(drone)Ot.scenic("drone-sea",beach?"haeundae":"incheon");
  else Ot.view([0,30,44],[8,53,177],zoom);
 }
 function enter(manual=false){
  if(!viewing){oldSky=scene.background;scene.background=nightSky;window.scrollTo(0,0)}viewing=true;
  if(manual)replay=performance.now()/1000;
  document.body.classList.add('showtime');exit.hidden=false;open.hidden=dismiss.hidden=count.hidden=true;
  window.__coastWatch=kind;
  focus();ratio=frameSize();
 }
 function leave(){
  if(!viewing)return;
  scene.background=oldSky;viewing=false;forced=false;replay=null;document.body.classList.remove('showtime');exit.hidden=nav.hidden=true;
  window.__coastWatch=null;Ot?.reset();
 }
 const esc=evt=>{if(evt.key==='Escape')leave()};
 document.addEventListener('keydown',esc);exit.onclick=leave;open.onclick=()=>enter();
 const canvas=document.getElementById('view');
 canvas.addEventListener('pointerdown',leave);
 window.__coastReplay=()=>enter(true);
 root.userData.disposePerformance=()=>{
  leave();document.removeEventListener('keydown',esc);canvas.removeEventListener('pointerdown',leave);
  window.__coastReplay=null;if(drone){window.__droneGrp=null;window.__droneSeq=null}ui.remove();
 };
 frames.push((t,sea)=>{
  const now=performance.now()/1000,elapsed=time();
  live=elapsed>=0&&elapsed<600;
  if(!auto&&forced&&Ot&&now-startTime>.35){auto=true;if(!drone||params.has("droneview"))enter()}
  if(viewing&&((replay!==null&&now-replay>=600)||(replay===null&&!forced&&!live)))leave();
  if(viewing&&ratio!==frameSize()){ratio=frameSize();focus()}
  const sec=replay!==null?now-replay:forced?(jump+now-startTime)%600:live?elapsed:null;
  root.userData.inShow=sec!==null;
  open.hidden=dismiss.hidden=!!window.__mgCruiseStart||sec===null||viewing||hidden;
  count.hidden=!(!window.__mgCruiseStart&&!viewing&&!hidden&&sec===null&&(params.has(drone?"droneCd":"fireworksCd")||(elapsed>=-3600&&elapsed<0)));
  if(!count.hidden){let r=Math.max(0,Math.ceil(-elapsed));count.textContent=(drone?(beach?'해운대 드론쇼까지 ':'월미도 드론쇼까지 '):'부산 불꽃쇼까지 ')+String(Math.floor(r/60)).padStart(2,'0')+':'+String(r%60).padStart(2,'0')}
  nav.hidden=!(viewing&&drone&&(forced||replay!==null));
  if(!nav.hidden){
   const index=Math.max(0,Math.min(35,Math.floor((sec-10)/16)));
   if(active!==index){
    active=index;
    nav.querySelector('span').textContent=window.__droneSeq()[index];
   }
  }
  render(sec,sea,viewing);
 });
}
function festivalSky(parent,z){
 const cv=document.createElement('canvas');cv.width=1200;cv.height=1440;
 const ctx=cv.getContext('2d'),bg=ctx.createLinearGradient(0,800,0,1440);
 bg.addColorStop(0,'#020618');bg.addColorStop(.64,'#081736');bg.addColorStop(.85,'#132650');bg.addColorStop(1,'rgba(8,19,47,0)');
 ctx.fillStyle=bg;ctx.fillRect(0,0,1200,1440);
 for(let i=0;i<1500;i++){
  const x=(i*743.361)%1200,y=(i*329.37+Math.sin(i*531.7)*123)%1336;
  ctx.fillStyle='rgba(202,228,255,'+(.15+(i%17)/44)+')';
  ctx.beginPath();ctx.arc(x,y,i%7?.65:1.23,0,Math.PI*2);ctx.fill()
 }
 const tex=new kr(cv);tex.colorSpace='srgb';
 const sky=new Et(new On(240,263.25),new Zn({map:tex,transparent:true,depthWrite:false,side:2}));
 sky.userData.showResource=true;sky.position.set(0,137.125,z);sky.renderOrder=-1;parent.add(sky);return sky;
}
function gwanganFestival(g,e){
 const world=new ft;g.add(world);world.visible=false;
 const sparks=skyLights(world,30000,'firework-trails'),sky=festivalSky(world,17);
 const gold=[1,.66,.23],ivory=[1,.9,.65],coral=[1,.19,.32],mint=[.18,1,.8],blue=[.25,.58,1],purple=[.77,.31,1],pink=[1,.36,.74];
 const palettes=[[gold,ivory],[coral,gold],[mint,blue],[purple,pink],[blue,ivory],[pink,coral]];
 let seed=873;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const shells=[];
 function shell(at,x,h,r,type,palette){
  const [main,alt]=palettes[palette%6],parts=[],depth=33+rand()*6;
  const n=type===1?117:type===2?96:type===3?54:146;
  const tilt=.18+rand()*.46;
  for(let j=0;j<n;j++){
   const inner=j>=n*.77,v=j/(n*.77),a=type===1?v*2*Math.PI:j*2.39996;
   let y=inner?rand()*2-1:1-2*v,b=Math.sqrt(Math.max(0,1-y*y)),x0=b*Math.cos(a),z=b*Math.sin(a);
   if(type===1&&!inner){x0=Math.cos(a);y=Math.sin(a);z=tilt*y}
   if(type===2){x0=Math.cos(a);z=.63*Math.sin(a);y=.18+rand()*.83}
   if(type===3){x0=Math.cos(a)*(.52+rand()*.68);y=.18+rand()*.81;z=Math.sin(a)*.31}
   // Palm, Saturn, heart, star and delayed splitting stars.
   const theta=2*Math.PI*j/n;
   if(type===4){
    const ray=(j%9-4)*.35;
    x0=Math.sin(ray)+.045*(rand()-.5);y=Math.cos(ray)+.045*(rand()-.5);z=.18*Math.sin(3*ray)
   }
   if(type===5&&j<n*.56){
    x0=1.25*Math.cos(theta/.56);y=.32*Math.sin(theta/.56)+.32*x0;z=Math.sin(theta/.56)
   }
   if(type===6){
    x0=Math.sin(theta)**3;
    y=(13*Math.cos(theta)-5*Math.cos(2*theta)-2*Math.cos(3*theta)-Math.cos(4*theta)+2)/16;z=0
   }
   if(type===7){
    const u=10*j/n,k=Math.floor(u),a=k*Math.PI/5,f=u-k;
    x0=0;y=0;z=0;
    for(let m=0;m<2;m++){
     const v=(m?f:1-f)*((k+m)%2?.45:1);
     x0+=v*Math.sin(a+m*Math.PI/5);y+=v*Math.cos(a+m*Math.PI/5)
    }
   }
   if(type===8){x0=Math.cos(j%12*Math.PI/6);y=Math.sin(j%12*Math.PI/6);z=.2*Math.sin(j)}
   const s=r*(type===5?(j<n*.56?1:.54):type>=6?1:type===4?.75+.32*rand():(inner?.49:1)*(.88+rand()*.19));
   parts.push([s*x0,s*y,s*z,(type===5?j<n*.56:type===6||type===7?false:inner)?alt:main,rand()*6.28,(type===2?3.55:2.38)*(.71+.43*rand())]);
  }
  shells.push({at,x,h,r,depth,parts,main,alt,type,base:x+rand()*10-5});
 }
 // Timed pairs, rings, trailing willows, a travelling fan and a layered finale.
 for(let k=0;k<6;k++){
  let q=k*10;
  shell(q+1.1,0,43,23,[0,5,6,7,8,4][k],k);
  for(let side of [-1,1])shell(q+1.96+side*.11,side*32,29,10,3,k+2);
  for(let s of [-1,1])shell(q+3.7+s*.21,s*30,40,17,[1,4,8,0,5,2][k],k+2);
  shell(q+5.4,0,43,22,[2,7,5,6,2,8][k],k+1);
  for(let j=0;j<5;j++)shell(q+6.7+j*.32,(j-2)*19,22+5*Math.abs(j-2),8,3,k+j);
  for(let j=-1;j<=1;j++)shell(q+8.58+.18*Math.abs(j),j*36,48-Math.abs(j)*8,17,Math.abs(j)*(k%2),k+3);
  if(k===5)for(let j=-2;j<=2;j++)shell(q+9.56,j*23,29,11,0,0);
 }
 // The last 24 seconds replace the regular one-minute loop.
 const regular=shells.splice(0);
 for(let row=0;row<5;row++){
  const time=576.3+row*3.5;
  for(let j=-3;j<=3;j++)shell(time+.22*(3-Math.abs(j)),j*17,21+Math.abs(j)*3,10+row,3,row+2);
  for(const side of [-1,1])shell(time+1.11,side*33,42,19+row,[5,4,1,8,0][row],row+1);
  shell(time+1.86,0,43,24+row,[6,7,8,0,2][row],row);
 }
 for(let j=-4;j<=4;j++)shell(593.9+.22*(4-Math.abs(j)),j*14,22,16,4,0);
 for(let j=-2;j<=2;j++)shell(595.2+.16*(2-Math.abs(j)),j*23,42,24,0,2+Math.abs(j));
 for(let j=-3;j<=3;j++)shell(596.1,j*17,25,16,2,0);
 for(let j=-2;j<=2;j++)shell(596.65,j*22,37,24,8,1);
 for(let j=-1;j<=1;j++)shell(597.05,j*36,39,29,0,0);
 shell(597.32,0,40,37,0,0);
 const finale=shells;
 performanceView(g,e,'fireworks',(sec,sea,watching)=>{
  world.visible=sec!==null;if(sec===null)return;
  sky.visible=watching;
  const drift=Math.sin(sec*.61)*.65;
  const phone=watching&&innerWidth<600,spread=phone?.77:1;
  const cycle=Math.floor(sec/60);

  const closing=sec>=575,peak=sec>=593;
  for(const b of closing?regular.concat(finale):regular){
   if(closing&&b.at<576&&b.at>=36)continue;
   const age=b.at>=576?sec-b.at:(sec-b.at+121)%60-1;if(age< -1)continue;
   if(age>4||age>sec)continue;
   let x=(cycle%2?-1:1)*b.x*spread,base=x+(b.base-b.x),h=b.h+3*Math.sin(cycle*2.14+b.at);
   let palette=b.at>=576?palettes.find(p=>p[0]===b.main):palettes[(palettes.findIndex(k=>k[0]===b.main)+cycle)%palettes.length];
   if(age<0){
    for(let j=0;j<34;j++){
     let f=1+age-j*.009;if(f<0)break;
     sparks.put(base+(x-base)*f+.12*Math.sin(f*54),3+(h-3)*(1-(1-f)**1.52),b.depth,j?gold:ivory,j?1.28:3.2,1-j/34);
    }
    continue
   }
   sparks.put(x,h,b.depth,ivory,22,Math.exp(-age*9)*1.45);
   sparks.put(x,h,b.depth,palette[0],46,Math.exp(-age*2.85)*.56);
   for(const [vx,vy,vz,c,phase,life] of b.parts){
    if(age>life)continue;
    const u=age/life,fade=(1-u*u)*(.8+.2*Math.sin(phase+age*18));
    const outline=b.type===6||b.type===7||b.type===5;
    const count=peak?7:outline?5:b.type===2?24:19;
    const tone=b.type===2?gold:(age<.19?ivory:c===b.main?palette[0]:palette[1]);
    for(let j=0;j<count;j++){
     let t=age-j*(b.type===2?.048:.032);if(t<0)break;
     const drag=1-Math.exp(-1.54*t),fall=(b.type===2?2.55:2.35)*t*t;
     const split=b.type===8?b.r*.27*(1-Math.exp(-4*Math.max(0,t-.68))):0;
      let y=h+vy*drag-fall+split*Math.sin(phase);
     if(y<3)continue;
     sparks.put(x+vx*drag*spread+split*Math.cos(phase)+drift*t+.09*Math.sin(phase+t*17),y,b.depth+vz*drag,
       tone,(peak?1.32:1)*(j?1.54:3.14)*(1-.22*u),fade*Math.min(1,.24+age*1.48)*(j?.88*(1-j/count)**1.25:1.54))
    }
    if(!outline&&b.type!==8&&u>.55&&Math.sin(phase+age*20)>.43)sparks.put(x+vx*spread+drift*age,h+vy-2.68*age*age,b.depth+vz,ivory,1.8,fade);
   }
  }
  sparks.flush((peak?1.55:1)*Math.min(1,(600-sec)/.7))
 });
}
// Choreography is sampled by arc length. Keep each path's colour and joint for motion.
function wolmiDraw(name,ND){
 const strokes=[],cyan=[.19,.92,1],blue=[.22,.44,1],gold=[1,.71,.16],white=[.95,.97,1],pink=[1,.27,.64],red=[1,.21,.25],green=[.15,1,.61],violet=[.63,.38,1];
 const path=(d,c,j=0)=>{
  let p=document.createElementNS("http://www.w3.org/2000/svg","path");
  p.setAttribute("d",d);strokes.push([p,p.getTotalLength(),c,j])
 };
 const ring=(x,y,r,c,j=0)=>path('M'+(x-r)+' '+y+'a'+r+' '+r+' 0 1 0 '+(2*r)+' 0a'+r+' '+r+' 0 1 0 '+(-2*r)+' 0',c,j);
 const star=(x,y,r,c,j=0)=>{
  let d='';for(let i=0;i<10;i++){let a=i*Math.PI/5,s=i%2?r*.41:r;d+=(i?'L':'M')+(x+s*Math.sin(a))+' '+(y+s*Math.cos(a))}path(d+'Z',c,j)
 };
 function waves(y){for(let k=0;k<2;k++)path('M-36 '+(y-4*k)+'q6 4 12 0t12 0t12 0t12 0t12 0t12 0',k?blue:cyan,1)}
 switch(name){
 case '고래의 인사':
  path('M-30 1 C-30 20 -2 22 9 8 Q16 -1 23 1 Q18 12 16 13 Q26 14 29 7 Q35 14 40 12 Q39 3 31 -1 Q24 -17 0 -16 Q-29 -17 -30 1Z',cyan,2);
  path('M-29 -2 Q-20 -13 -7 -5 M-6 -5 Q-1 -15 8 -8 Q3 -9 1 -3',white,2);
  ring(-18,3,1.72,white,2);path('M-15 0l4 0',pink,2);
  for(let s of [-1,1]){path('M-9 18q'+(s*2)+' 14 '+(s*12)+' 7',blue,3);ring(-9+s*14,23,1.12,cyan,3)}
  path('M-9 18v11',white,3);waves(-21);break;
 case '빛의 대관람차':
  path('M-19 -26L0 2L19 -26 M-26 -26H26',gold);
  ring(0,2,21,cyan);ring(0,2,18.4,blue);ring(0,2,3.4,white);star(0,2,2.55,gold);
  for(let j=0;j<12;j++){let a=j*Math.PI/6,x=Math.sin(a),y=Math.cos(a);
   path('M'+x*3.5+' '+(2+y*3.5)+'L'+x*18.4+' '+(2+y*18.4),j%2?pink:violet,4);
   ring(x*23.3,2+y*23.3,1.78,[gold,pink,cyan,green][j%4],4)}
  for(let s of [-1,1])star(s*33,12,3,gold,5);break;
 case '달을 향한 비행':
  path('M0 25Q-15 13 -8 -9H8Q15 13 0 25Z',white,6);
  path('M-9 3Q-20 -5 -17 -16L-7 -10M9 3Q20 -5 17 -16L7 -10 M-7 16H7',red,6);
  ring(0,6,5,cyan,6);ring(0,6,3.2,blue,6);path('M-5 -11L0 -27L5 -11Z',gold,7);path('M-2 -12L0 -20L2 -12',red,7);
  path('M25 27C10 24 19 5 31 14L34 18C25 15 21 21 25 27Z',gold);
  for(let [x,y]of[[-28,16],[30,-14],[-23,-7],[15,23]])star(x,y,2.7,cyan,5);break;
 case '월미빛등대':
  path('M-18 -15Q-12 -11 -7 11H7Q12 -11 18 -15Z M-5 -15L-2 11 M5 -15L2 11 M-10 11H10V14H-10Z',white);
  path('M-6 14V21Q0 31 6 21V14M-6 21H6M0 25V29',cyan);
  path('M-20 -15H20L15 -20H-15Z',red);
  ring(0,17.4,2.6,gold);
  for(let s of [-1,1])path('M'+8*s+' 17L'+37*s+' 24V10Z',gold,8);
  waves(-23);break;
 case '바다 위 종이학':
  path('M-3 -11L-41 13L-12 9L-5 4L-15 27L-6 22L5 3L20 23L31 15L21 17L13 -4L37 9L17 -7L0 -13Z',white);
  path('M-41 13L-11 3L0 -13L5 3L13 -4L0 -13M-5 4L0 -13M20 23L13 -4M-15 27L-5 4',cyan);
  path('M-15 -17Q0 -21 15 -17',blue,1);star(32,-12,3,gold,5);star(-32,24,2,pink,5);break;
 case '바다열차':
  path('M-32 13Q-32 18 -27 18H22Q29 18 32 10V-6H-32Z M-32 -1H32 M0 18V-6',white,9);
  for(let j=0;j<6;j++)path('M'+(-29+10*j)+' 12h7v-9h-7Z',cyan,9);
  path('M-32 -4H32',gold,9);
  for(let x of [-26,-7,7,26])ring(x,-8,2,blue,9);
  path('M-41 -11H41 M-27 -11V-22M27 -11V-22',violet);waves(-24);break;
 case '해파리':
  path('M-20 2C-20 32 20 32 20 2Q15 -4 10 2Q5 -4 0 2Q-5 -4 -10 2Q-15 -4 -20 2Z',pink,10);
  path('M-12 11Q-9 18 -3 18',white,10);ring(-7,7,1,white,10);ring(7,7,1,white,10);
  path('M-2 6Q0 3 2 6',gold,10);
  for(let x=-15;x<=15;x+=5)path('M'+x+' 0q-6 -6 0 -12t0 -13',x%2?cyan:violet,11);
  for(let [x,y] of [[29,8],[25,16],[-28,-8],[-32,12]])ring(x,y,2,blue,12);break;
 case '두근두근':
  path('M0 -24C-62 12 -19 39 0 15C19 39 62 12 0 -24Z',pink,13);
  path('M0 -17C-44 9 -15 31 0 9C15 31 44 9 0 -17Z',red,13);
  path('M-37 0H-9L-5 6L0 -7L5 3L7 0H37',white,14);
  for(let s of [-1,1])star(s*31,-14,2.4,gold,5);break;
 case '별빛 요트':
  path('M-27 -9H27L18 -17H-17Z M-3 -9V27',gold,15);
  path('M0 24Q19 10 22 -5H0Z',white,15);path('M-7 17L-24 -5H-7Z',cyan,15);
  path('M-3 27L-14 24L-3 21Z',red,15);star(28,16,4,gold,5);waves(-20);break;
 case '토성 여행':
  ring(0,0,18,gold);path('M-14 11Q-2 15 8 15M-17 6Q-2 11 11 12M-8 -15L16 -7',red);
  path('M-18 0C-63 -27 -12 -19 27 7S24 18 13 14M-18 -2C-53 -23 -9 -16 27 10',cyan);
  ring(30,0,2.9,white,16);star(-27,20,3,pink,5);star(25,-22,3,gold,5);break;
 case '바다의 친구':
  path('M-24 -5Q-28 13 -12 19Q0 25 12 19Q28 13 24 -5Q19 -13 0 -12Q-19 -13 -24 -5Z',violet,2);
  for(let s of [-1,1]){ring(s*9,7,2.2,white,2);path('M'+(s*12)+' 2h'+s*5,pink,2);
   path('M'+s*24+' 2q'+s*12+' -7 '+s*12+' 5q0 5 '+(-s*4)+' 2',pink,17)}
  for(let x=-15;x<=15;x+=6)path('M'+x+' -11q-4 -11 3 -11q4 0 2 4',pink,17);
  ring(0,2,2,gold,2);break;
 case '파도 타는 돌고래':
  path('M-28 -13Q-21 10 -7 13L-13 21Q-3 21 3 15Q19 17 23 8L32 6Q31 2 21 2Q16 -4 6 -3Q9 -11 3 -13L-4 -4Q-16 -3 -26 -15L-23 -21L-36 -17L-34 -7Z',cyan,18);
  path('M-21 -8Q-12 4 4 2T21 2',blue,18);ring(16,8,1.3,white,18);waves(-22);break;
 case '조개와진주':
  path('M-24 -9Q-35 2 -23 9Q-22 19 -12 19Q0 30 12 19Q22 19 23 9Q35 2 24 -9',pink,2);
  path('M-24 -9Q0 -32 24 -9Q0 -16 -24 -9Z',violet,2);
  for(let s of [-1,1])path('M'+s*23+' 9L'+s*10+' -5M'+s*12+' 19L'+s*5+' 7',pink,2);
  ring(0,-2,8,white,2);path('M-5 -1Q-5 3 -1 3',cyan,2);
  star(30,18,4,gold,5);star(-31,-15,3,white,5);waves(-24);break;
 case '해마':
  path('M-14 11L-5 15Q-3 27 9 23L10 27L14 21L19 22L16 16L21 14L15 9Q11 5 14 -1Q16 -10 6 -15C-14 -22 10 -30 6 -21Q4 -19 3 -22C1 -12 19 -26 4 -29Q-12 -30 -8 -16Q-20 -4 -4 6L-3 10L-13 7Z',gold,2);
  path('M-5 6Q6 4 3 -5T5 -15M-9 -3L1 -6M-10 -8L1 -10M-7 -13H2',pink,2);
  path('M13 4Q29 5 15 -7Z',red,2);ring(3,17,2,white,2);
  for(let [x,y]of[[-21,12],[-28,19],[-20,24],[27,-9]])ring(x,y,2,cyan,12);break;
 case '펭귄':
  path('M-16 8C-16 32 16 32 16 8C34 -32 -34 -32 -16 8Z',cyan,2);
  path('M0 10C-11 21 -16 6 -11 1C-32 -23 32 -23 11 1C16 6 11 21 0 10Z',white,2);
  for(let s of [-1,1]){
   ring(s*6,6,1.3,blue,2);path('M'+s*8+' 1h'+s*3,pink,2);
   path('M'+s*2+' -20q'+s*8+' -8 '+s*14+' -2l'+s*(-3)+' 5',gold,2);
  }
  path('M-4 3L0 -1L4 3Z',gold,2);
  path('M-16 7Q-35 -19 -18 -9 M16 6Q33 26 28 9L20 -3',cyan,2);
  star(-29,16,4,white,5);star(32,-13,3,gold,5);break;
 case '게':
  path('M-19 -1Q-14 9 0 7Q14 9 19 -1C22 -19 -22 -19 -19 -1Z',red,2);
  for(let s of [-1,1]){
   ring(s*8,10,3,white,2);ring(s*8,10,1,blue,2);
   path('M'+s*17+' 0Q'+s*25+' 1 '+s*27+' 8C'+s*39+' 8 '+s*41+' 22 '+s*34+' 24L'+s*28+' 16L'+s*23+' 23Q'+s*13+' 12 '+s*27+' 8',red,2);
   for(let i=0;i<3;i++)path('M'+s*(18-3*i)+' '+(-4-i*4)+'l'+s*10+' -2l'+s*3+' -6',gold,2)
  }
  path('M-5 -3Q0 -9 5 -3',white,2);waves(-25);break;
 case '불가사리':
  star(0,0,29,gold,15);star(0,0,24,red,15);
  for(let s of [-1,1]){ring(s*5,3,1.4,white,15);path('M'+(s*6)+' -2h'+s*3,pink,15)}
  path('M-3 -2Q0 -6 3 -2',white,15);star(-31,18,3,cyan,5);star(30,-18,3,cyan,5);break;
 case '인천대교':
  for(let s of [-1,1]){
   let x=s*18;
   path('M'+(x-4)+' -16L'+x+' 22L'+(x+4)+' -16',white,23);
   for(let i=-3;i<=3;i++)if(i)path('M'+x+' '+(13+Math.abs(i)*2)+'L'+(x+i*6)+' -9',cyan,23)
  }
  path('M-40 -9H40M-40 -12H40',gold,23);waves(-19);
  path('M-1 28C-14 25 -7 7 5 14L8 17C-1 14 -5 23 -1 28Z',gold);star(-31,15,3,white,5);star(31,10,2,white,5);break;
 case '나비':
  for(let s of [-1,1]){
   path('M0 1C'+s*46+' 55 '+s*46+' 1 '+s*21+' -2C'+s*45+' -25 '+s*10+' -34 0 -6Z',s>0?pink:cyan,19);
   ring(s*24,12,6,white,19);ring(s*16,-12,4,gold,19)
  }
  path('M0 -14V10Q-4 19 -10 20M0 10Q4 19 10 20',gold,19);break;
 case '별':
  star(0,0,29,white,20);star(0,0,22,gold,20);star(0,0,14,pink,20);
  for(let s of [-1,1])star(s*32,s*18,3,cyan,5);break;
 case '바이킹':
  path('M-28 -23L0 22L28 -23M-33 -23H33',blue);
  path('M-24 -6L0 22L24 -6',gold,24);
  path('M-27 -3Q0 -16 27 -3Q0 -35 -27 -3Z',red,24);
  for(let x=-18;x<=18;x+=6)ring(x,-4+.012*x*x,1.43,white,24);
  ring(0,22,3,white);star(-30,18,3,gold,5);star(30,18,3,gold,5);break;
 case '갈매기':
  path('M0 4Q-11 24 -39 15Q-25 14 -16 5L-24 7Q-17 -4 -7 -3Q-16 -14 -14 -17Q-2 -16 3 -10Q10 -9 12 -4Q22 -5 34 9L24 6Q31 14 40 15Q21 23 6 6Z',white,25);
  path('M-7 -3C-3 9 8 11 12 -4',cyan,25);ring(6,2,1.3,white,25);path('M10 2L19 0L11 -2Z',gold,25);waves(-21);break;
 case '꽃':
  for(let i=0;i<6;i++){
   const x=15*Math.sin(i*Math.PI/3),y=15*Math.cos(i*Math.PI/3);
   ring(x,y,8,pink,20);ring(x,y,5.8,violet,20)
  }
  ring(0,0,6.8,gold,20);star(0,0,4,white,20);star(-30,-10,3,cyan,5);star(30,10,3,cyan,5);break;
 case '달과별':
  path('M-8 24C-45 19 -35 -34 -2 -23Q12 -19 16 -8C-6 -16 -23 7 -8 24Z',gold,15);
  path('M-15 19C-41 7 -25 -30 4 -16',white,15);
  star(5,8,8,pink,5);star(26,16,5,cyan,5);star(-36,-9,2,cyan,5);star(25,-14,3,white,5);break;
 case '바다거북':
  path('M-26 0C-14 24 12 23 21 0C12 -19 -14 -19 -26 0Z',green,22);
  path('M-12 0L-7 9H4L10 0L4 -8H-7ZM-12 0H-26M10 0H21M-7 9L-14 12M4 9L10 12M4 -8L10 -10M-7 -8L-14 -11',cyan,22);
  path('M18 4Q31 15 34 5Q35 -4 20 -2M6 14Q13 28 21 22L14 9M6 -11Q13 -28 21 -21L14 -7M-16 11Q-33 23 -21 6M-16 -10Q-33 -22 -21 -5',green,22);
  ring(28,6,1,white,22);for(let i=0;i<3;i++)ring(31+i*3,12+i*5,1+i*.56,blue,12);break;
 case '짜장면':
  path('M-25 0Q0 -4 25 0Q21 -19 8 -20H-8Q-21 -19 -25 0ZM-11 -20V-23H11V-20',cyan);
  path('M-20 -6Q0 -10 20 -6M-17 -10Q0 -14 17 -10',blue);
  path('M-11 13L31 27M-10 10L32 22',pink);
  for(let i=0;i<5;i++)path('M'+(i*3-8)+' '+(11+i)+'q-3 -4 0 -8T'+(i*3-8)+' 1',gold);
  path('M-22 1q3 6 6 0t6 0t6 0t6 0t6 0t6 0t6 0',gold);
  for(let x of [-21,-15,16])path('M'+x+' 6q-4 3 0 7t0 6',white,26);break;
 default:return null;
 }
 let total=strokes.reduce((n,s)=>n+s[1],0),acc=0,points=[];
 for(const [p,len,color,joint] of strokes){
  acc+=len;
  const count=Math.round(acc/total*ND)-points.length;
  for(let j=0;j<count;j++){let q=p.getPointAtLength(len*(j+.5)/count);points.push([q.x,q.y,0,1,0,color,joint])}
 }
 return points;
}
function moveLight(out,point,t){
 let x=point[0],y=point[1],b=1,a,c,s;
 switch(point[6]){
 case 24:a=.7*Math.sin(t*1.22);c=Math.cos(a);s=Math.sin(a);x=point[0]*c-(y-22)*s;y=22+point[0]*s+(y-22)*c;break;
 case 25:y+=Math.pow(Math.abs(x)/40,2)*10*Math.sin(t*2.1)+1.3*Math.sin(t*1.05);break;
 case 26:y+=2*Math.sin(t*2+x);b=.64+.24*Math.cos(t*2-y*.4);break;
 case 19:x*=.7+.3*Math.cos(t*3);y+=Math.sin(t*2)*2;break;
 case 20:a=t*.2;x=point[0]*Math.cos(a)-y*Math.sin(a);y=point[0]*Math.sin(a)+y*Math.cos(a);break;
 case 21:y+=1.1*Math.sin(t*1.1);b=.92+.25*Math.cos(y*.72-t*4);break;
 case 22:y+=Math.sin(t*.9)*1.5;x+=Math.cos(t*.9)*4;break;
 case 23:b=.86+.26*Math.sin(t*2.58-x*.16);break;
 case 1:y+=1.14*Math.sin(t*2.3+x*.24);break;
 case 2:y+=1.5*Math.sin(t*1.24);break;
 case 3:y=18+1.5*Math.sin(t*1.24)+(y-18)*(.74+.35*Math.cos(t*2.5));break;
 case 4:a=t*.32;c=Math.cos(a);s=Math.sin(a);x=point[0]*c-(y-2)*s;y=2+point[0]*s+(y-2)*c;break;
 case 5:b=.74+.44*Math.cos(t*3+x);break;
 case 6:y+=3*Math.sin(t*1.32);break;
 case 7:y=-11+(y+11)*(.89+.16*Math.sin(t*10))+3*Math.sin(t*1.32);break;
 case 8:y+=Math.sin(t*1.5)*x*.21;b=.73+.25*Math.cos(t*1.5);break;
 case 9:x+=7*Math.sin(t*.58);break;
 case 10:y+=2*Math.sin(t*1.7);x*=1+.055*Math.cos(t*1.7);break;
 case 11:x+=2.2*Math.sin(t*2+y*.23)*Math.min(1,-y*.13);y+=2*Math.sin(t*1.7);break;
 case 12:y+=5*Math.sin(t*1.32+x);break;
 case 13:a=1+.076*Math.pow(Math.max(0,Math.sin(t*3.8)),3);x*=a;y*=a;break;
 case 14:b=.44+.8*Math.exp(-.025*(x-37*Math.sin(t*1.9))**2);break;
 case 15:y+=1.1*Math.sin(t*1.6)+.08*x*Math.cos(t*1.6);break;
 case 16:a=t*.92;x=30*Math.cos(a)+x-30;y+=23*Math.sin(a);break;
 case 17:y+=1.5*Math.sin(t*1.24)+2*Math.sin(x*.26+t*2.5);break;
 case 18:a=.25*Math.cos(t*.84);x=point[0]*Math.cos(a)-y*Math.sin(a)+6*Math.sin(t*.84);y=point[0]*Math.sin(a)+y*Math.cos(a)+5*Math.sin(t*.84);break;
 }
 out[0]=x;out[1]=y;out[2]=b
}

function rb(i,e,n){let g=new ft;g.name="regional-"+n;i.add(g);It(g,()=>{let sb=(t,x,y,z,w,c)=>{pa(t,x,y,z,w*.78,w*.205,c||"#126760")};
if(n==="jeju"){
// 현무암 돌담 + 돌집 3채 (초가/검은 기와)
for(let k=0;k<26;k++)ae(We,k%2?0x3a3a3c:0x4a4a4e,30+k*1.35,.55,-13.5,1.15,.95,.9);
for(let k=0;k<3;k++){let x=40+k*10.5,z=-24-(k%2)*5;W(0x55524c,x,1.7,z,8,3.4,6.5);for(let r=0;r<14;r++)ae(We,0x3a3a3c,x-3.6+r*.55,.6+((r*7)%3)*.95,z+3.3,.62,.55,.4);
if(k===1){ha(0x2e2e33,x,5.6,z,.4,5.6,2.6,4)}else{ha(0xb89a5a,x,5.4,z,.3,5.4,2.4,4);W(0x8a6f3e,x,6.7,z,2.6,.5,.8)}
W(0x6b4a2f,x-1.6,1.5,z+3.32,1.3,2.6,.18);W(0xffe9b0,x+1.9,2,z+3.32,1.5,1.3,.15)}
sb("제주 돌집",50.5,8.6,-21.5,7,"#3a3a3c");
// 돌하르방 2기
for(let x of[34,64]){De(0x4a4a4e,x,1.5,-9,1.05,3,10);ae(We,0x55555a,x,3.7,-9,1.15,1.25,1.05);De(0x3a3a3c,x,4.95,-9,1.25,.55,10);ae(We,0x222226,x-.42,3.95,-8.05,.17,.17,.12);ae(We,0x222226,x+.42,3.95,-8.05,.17,.17,.12);ae(We,0x4a4a4e,x,3.35,-7.95,.34,.62,.4);W(0x3a3a3c,x,1.9,-8.15,1.5,.55,.5)}
sb("돌하르방",34,6.3,-9,6,"#3a3a3c");
// 귤나무
for(let k=0;k<5;k++){let x=37+k*7,z=-33+(k%2)*3;De(0x6b4a2f,x,1.1,z,.17,2.2);ae(We,0x2e7d46,x,3.1,z,1.65,1.35,1.65);for(let o=0;o<9;o++){let a=o*2.4;ae(We,0xff8c1a,x+Math.cos(a)*1.45,2.5+(o%3)*.65,z+Math.sin(a)*1.45,.3,.3,.3)}}
// 해녀탈의장
W(0xf3ead9,57,2.2,-14.5,9,4.4,6);W(0x2e6f8e,57,4.75,-14.5,9.6,.7,6.6);sb("해녀탈의장",57,3.6,-11.2,7.5,"#205693");
for(let k=0;k<3;k++)ae(We,0xff7f2a,53.5+k*1.6,.75,-10.6,.62,.75,.62);
}else if(n==="busan"||n==="haeundae"){
// 고층 빌딩
for(let k=0;k<(n==="haeundae"?0:4);k++){let x=48+k*8.5,h=n==="haeundae"?[31,42,32][k]:22+k*5-(k===3?9:0),z=-30-(k%2)*4;W(k%2?0xdfe9f2:0xc9d9e8,x,h/2,z,6.4,h,6.4);W(0x8fc3e8,x,h/2,z+3.26,5.2,h-3,.14);
 for(let level=0;level*3+5<h;level++)for(let col=0;col<3;col++){
 const m=(level*3+col*7+k*4)%9;
 if(m>1)litBox(m<5?2:1,0x85b1c9,x+1.72*(col-1),level*3+4.5,z+3.36,1.32,1.88,.08);
 }for(let y=3;y<h-1;y+=3)W(0xffffff,x,y,z+3.3,5.6,.3,.16);W(0x2c4a63,x,h+.5,z,6.9,1,6.9)}
if(n==="busan")sb("광안리",57,34,-27,8,"#205693");
if(n==="busan"){ // 광안대교 느낌 현수교
W(0x39424c,0,7.72,44,150,.55,5.2);for(let x=-73;x<=73;x+=6){W(0xf5f7fa,x,8.03,44,3,.06,.22);W(0xffd76e,x+3,8.03,42.35,3,.06,.16);W(0xffd76e,x+3,8.03,45.65,3,.06,.16)}for(let sd of[-1,1])W(0xdfe9f2,0,8.45,44+sd*2.55,150,.14,.14);for(let x of[-38,38]){for(let sd of[-1,1])W(0xf2f6fa,x,10,44+sd*2.2,1.6,20,1.6);W(0xf2f6fa,x,17,44,1.8,1.4,6.4)}
for(let sd of [-1,1]){
 let z=44+sd*2.4,cy=x=>Math.abs(x)<=38?9+10.6*(x/38)**2:19.6-(Math.abs(x)-38)*.308;
 for(let x=-74;x<74;x+=2){it(0xffffff,x,cy(x),z,x+2,cy(x+2),z,.105);
 if(x%4===0)it(0xdfe9f2,x,8.1,z,x,cy(x),z,.046)}
 W(0xc8d9e2,0,6.45,z,150,.23,.26);
 for(let x=-74;x<74;x+=4)it(0xe2ebed,x,6.45,z,x+4,7.63,z,.078);
}
// The bridge name is supplied by the interactive map pin.
gwanganLights(g,e);
// 다리 위 차량 양방향 주행
{let cars=[],body=new er(Ol,new Js({roughness:.5}),12),cab=new er(Ol,new Zn({color:0xbfd9ea}),12),m4=new et,q=new Ht,cols=[0xe74c3c,0xf5f7fa,0x3498db,0xf1c40f,0x95a5a6,0x2ecc71];
for(let k=0;k<12;k++){cars.push({lane:k%2,off:k*13.7,sp:9+(k%4)*2.2});body.setColorAt(k,new ze(cols[k%6]))}
g.add(body,cab);
e.push(t=>{cars.forEach((car,k)=>{let dir=car.lane?1:-1,x=((car.off+t*car.sp*dir)%148+148)%148-74,z=car.lane?42.9:45.1;m4.compose(new _t(x,8.38,z),q,new _t(2.3,.55,1.05));body.setMatrixAt(k,m4);m4.compose(new _t(x-dir*.15,8.82,z),q,new _t(1.25,.42,.95));cab.setMatrixAt(k,m4)});body.instanceMatrix.needsUpdate=!0;cab.instanceMatrix.needsUpdate=!0})}
gwanganFestival(g,e);}}
else if(n==="sokcho"){
W(0xf6ead8,56,3,-22,20,6,9);ha(0xc0392b,56,8.6,-22,.5,11,3.4,4);W(0xffffff,56,6.3,-17.4,20.4,.6,.4);sb("속초 어시장",56,4.6,-17.2,11,"#a93d25");
// 대게 조형
ae(We,0xe8641e,56,10.6,-22,2.3,1.5,1.9);for(let sd of[-1,1])for(let k=0;k<3;k++)it(0xe8641e,56+sd*1.8,10.3,-23+k,56+sd*4.2,9.2,-24.2+k*1.7,.22);
for(let sd of[-1,1])ae(We,0xe8641e,56+sd*2.6,10.9,-20.4,.95,.8,.8);
sb("대게",56,13,-22,5,"#a93d25");
}else if(n==="mokpo"){
// 근대 건물
W(0x9a5a44,54,4.5,-24,13,9,8);W(0xf2ede0,54,9.4,-24,13.8,.9,8.8);ha(0x4a5560,54,11.6,-24,.4,8.6,2.8,4);
for(let k=0;k<4;k++){W(0xffffff,49.5+k*3,6.4,-19.9,1.7,3,.18);W(0x2c4a63,49.5+k*3,6.4,-19.78,1.3,2.5,.14);W(0xffffff,49.5+k*3,2.4,-19.9,1.7,2.6,.18)}
sb("근대역사관",54,8,-19.6,9,"#5a3a2a");
// 해상케이블카
for(let[x,z]of[[68,-18],[84,18]]){for(let sd of[-1,1])it(0x8a97a5,x+sd*2,0,z,x,13,z,.2);W(0x8a97a5,x,13.3,z,5.4,.5,.6)}
for(let sd of[-1,1])it(0x3c454e,68+sd*1.5,13.6,-18,84+sd*1.5,13.6,18,.05);
sb("해상케이블카",68,15.6,-18,9,"#205693");
}else if(n==="yeosu"){
// 낭만포차 천막 줄
for(let k=0;k<5;k++){let x=42+k*7.6;W(0xfff4e0,x,1.5,-15,6.4,3,5.4);ha(0xd63a2e,x,4.6,-15,.25,4.4,2.2,4);for(let o=0;o<5;o++)ae(lightShape(We,3),0xffd76e,x-2.6+o*1.3,3.15,-12.1,.2,.2,.2)}
sb("낭만포차",57,7.6,-15,9,"#a93d25");
// 해상케이블카
for(let[x,z]of[[70,-24],[86,14]]){for(let sd of[-1,1])it(0x8a97a5,x+sd*2,0,z,x,14,z,.2);W(0x8a97a5,x,14.3,z,5.4,.5,.6)}
for(let sd of[-1,1])it(0x3c454e,70+sd*1.5,14.6,-24,86+sd*1.5,14.6,14,.05);
sb("해상케이블카",70,16.6,-24,9,"#205693");
}else if(n==="incheon"){
// 차이나타운 붉은 건물 + 패루
for(let k=0;k<3;k++){let x=47+k*10.5,h=7+k*1.6;W(0xb03a2e,x,h/2,-24,8.6,h,7.4);ha(0x1e7a5a,x,h+1.7,-24,.35,6.6,2.6,4);for(let sd of[-1,1])W(0x1e7a5a,x+sd*4.3,h+2.5,-24,1.4,.4,7.8,0,0,sd*.5);
for(let o=0;o<3;o++)W(0xffd76e,x-2.6+o*2.6,h-2.4,-20.2,1.5,1.9,.16)}
sb("짜장면",47,4.4,-20,6,"#7a1f16");
// 패루 문
for(let sd of[-1,1])De(0xb03a2e,57+sd*4.6,3.4,-11,.55,6.8,12);
W(0x8a2a20,57,7.1,-11,11.6,1,1.4);ha(0x1e7a5a,57,8.9,-11,.3,7.4,2.2,4);sb("인천 차이나타운",57,7.1,-10.2,8,"#a93d25");
}else if(n==="masian"){
W(0xf2ead8,54,2.6,-20,14,5.2,8);W(0x2e8e6e,54,5.6,-20,14.8,.8,8.8);sb("갯벌체험장",54,4,-15.7,10,"#126760");
for(let k=0;k<4;k++){let x=46+k*5.4;$f(x,-11.5);W(0xff8c1a,x+.9,.55,-10.6,.5,1.1,.5)}
sb("장화·호미 대여",54,2.2,-13.4,8,"#126760");
}
if(n==="incheon"||n==="haeundae"){
const beach=n==="haeundae";
{const ND=650;
let seed=1;let rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
let E=(x,y,cx,cy,rx,ry)=>{let a=(x-cx)/rx,b=(y-cy)/ry;return a*a+b*b<1};
let C=(x,y,cx,cy,r)=>E(x,y,cx,cy,r,r);
let SEG=(x,y,x1,y1,x2,y2,r)=>{let dx=x2-x1,dy=y2-y1,L=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((x-x1)*dx+(y-y1)*dy)/L)),px=x1+dx*t-x,py=y1+dy*t-y;return px*px+py*py<r*r};
let RING=(x,y,cx,cy,r,w)=>Math.abs(Math.hypot(x-cx,y-cy)-r)<w;
let ROT=(x,y,cx,cy,a)=>{let c=Math.cos(a),s=Math.sin(a),dx=x-cx,dy=y-cy;return[cx+dx*c+dy*s,cy-dx*s+dy*c]};
let RE=(x,y,cx,cy,rx,ry,a)=>{let p=ROT(x,y,cx,cy,a);return E(p[0],p[1],cx,cy,rx,ry)};
let TRI=(x,y,x1,y1,x2,y2,x3,y3)=>{let d=(y2-y3)*(x1-x3)+(x3-x2)*(y1-y3),a=((y2-y3)*(x-x3)+(x3-x2)*(y-y3))/d,b=((y3-y1)*(x-x3)+(x1-x3)*(y-y3))/d;return a>=0&&b>=0&&a+b<=1};
let star=(x,y,cx,cy,R)=>{let dx=x-cx,dy=y-cy,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx);return r<R*(.58+.42*Math.pow(Math.abs(Math.cos(2.5*(a-Math.PI/2))),.65))};
// [이름, 판정함수, 색상팔레트, 가로배율, 세로배율]
let SHAPES=[
["물고기",(x,y)=>E(x,y,.2,0,1.05,.52)||TRI(x,y,-.7,0,-1.55,.62,-1.55,-.62),[0x38e1ff,0x7df0ff,0xffd76e],24,14],
["고래",(x,y)=>E(x,y,.05,0,1.25,.55)||RE(x,y,-1.35,.28,.42,.17,.6)||RE(x,y,-1.3,-.05,.38,.15,-.5)||RE(x,y,.1,-.55,.4,.16,-.7),[0x4da6ff,0x9fd8ff,0xffffff],24,14],
["돌고래",(x,y)=>RE(x,y,0,.05,1.25,.42,-.45)||TRI(x,y,-1.05,.55,-1.55,.95,-1.25,.35)||TRI(x,y,-.1,.45,.25,.85,.45,.4)||SEG(x,y,.95,-.35,1.5,-.55,.13),[0x59c2ff,0xbfe9ff,0x2e86ff],24,14],
["바다거북",(x,y)=>E(x,y,-.1,0,.95,.68)||C(x,y,1.2,.12,.3)||RE(x,y,.75,-.68,.42,.17,-.6)||RE(x,y,-.85,-.62,.42,.17,.6)||RE(x,y,.7,.68,.4,.16,.6)||RE(x,y,-.9,.6,.4,.16,-.6),[0x3ddc84,0xa7f3c9,0xffd76e],23,14],
["문어",(x,y)=>E(x,y,0,.38,.68,.58)||[-.55,-.28,0,.28,.55].some((ox,k)=>SEG(x,y,ox,.05,ox+(k%2?.22:-.22),-.55,.15)||SEG(x,y,ox+(k%2?.22:-.22),-.55,ox+(k%2?-.05:.05),-.95,.13)),[0xff7ad9,0xffb3e8,0xb388ff],20,15],
["게",(x,y)=>E(x,y,0,-.05,.78,.46)||C(x,y,-1.15,.5,.34)||C(x,y,1.15,.5,.34)||[-1,1].some(s=>[0,1,2].some(k=>SEG(x,y,s*.65,-.25-k*.12,s*1.35,-.55-k*.18,.09)))||SEG(x,y,-.25,.35,-.35,.72,.07)||SEG(x,y,.25,.35,.35,.72,.07),[0xff6b4a,0xffa07a,0xffd76e],24,14],
["해마",(x,y)=>SEG(x,y,.35,.85,.05,.45,.17)||SEG(x,y,.05,.45,-.15,0,.2)||SEG(x,y,-.15,0,.05,-.45,.18)||SEG(x,y,.05,-.45,.5,-.7,.15)||SEG(x,y,.5,-.7,.35,-.95,.12)||C(x,y,.48,.88,.24)||SEG(x,y,.62,.82,1.05,.78,.09)||RE(x,y,-.35,.25,.3,.42,.5),[0xffc94d,0xffe29a,0xff8c42],19,15],
["불가사리",(x,y)=>star(x,y,0,0,1.15),[0xff9f43,0xffc46b,0xff6b81],20,15],
["닻",(x,y)=>RING(x,y,0,.78,.24,.09)||SEG(x,y,0,.55,0,-.75,.11)||SEG(x,y,-.55,.28,.55,.28,.09)||(RING(x,y,0,-.05,.78,.1)&&y<-.25)||TRI(x,y,-.78,-.35,-1.05,-.05,-.45,-.18)||TRI(x,y,.78,-.35,1.05,-.05,.45,-.18),[0xf5f7fa,0xffd76e,0x9fd8ff],19,15],
["돛단배",(x,y)=>(y<-.15&&y>-.6&&Math.abs(x)<1.25-(-.15-y)*.85)||SEG(x,y,0,-.15,0,.95,.07)||TRI(x,y,.08,.9,.08,0,.95,0)||TRI(x,y,-.08,.75,-.08,0,-.75,0)||TRI(x,y,0,.95,.42,.85,0,.72),[0xffffff,0xff6b6b,0x38e1ff],23,15],
["등대",(x,y)=>(y>-.85&&y<.42&&Math.abs(x)<.34-(y+.85)*.07)||C(x,y,0,.6,.24)||TRI(x,y,-.34,.78,.34,.78,0,1.02)||SEG(x,y,.2,.6,1.45,.95,.06)||SEG(x,y,-.2,.6,-1.45,.95,.06)||E(x,y,0,-.92,1.05,.18),[0xffffff,0xff5252,0xffd76e],23,15],
["하트",(x,y)=>{let a=x*x+Math.pow(1.3*y-.18,2)-.95;return a*a*a-x*x*Math.pow(1.3*y-.18,3)<0},[0xff4d7e,0xff8fab,0xffd1dc],20,15],
["파도",(x,y)=>Math.abs(y-.28*Math.sin(x*2.7)-.25)<.2||Math.abs(y-.28*Math.sin(x*2.7+1.2)+.42)<.15,[0x29b6f6,0x81d4fa,0xffffff],26,13],
["달과별",(x,y)=>(C(x,y,-.35,0,.78)&&!C(x,y,.02,.28,.7))||star(x,y,1.0,.5,.42)||star(x,y,.75,-.55,.26),[0xffe082,0xfff3c4,0xffc94d],23,14],
["조개",(x,y)=>{let d=Math.hypot(x,y+.72),a=Math.atan2(y+.72,x);return d>.22&&d<1.2&&a>.18&&a<Math.PI-.18},[0xffb3c7,0xffd6e0,0xff8fab],21,15],
["해파리",(x,y)=>(E(x,y,0,.32,.72,.56)&&y>.12)||[-.5,-.25,0,.25,.5].some((ox,k)=>SEG(x,y,ox,.15,ox+(k%2?.18:-.18),-.45,.09)||SEG(x,y,ox+(k%2?.18:-.18),-.45,ox,-.92,.08)),[0xb388ff,0xd1b3ff,0x7df0ff],19,15],
["상어",(x,y)=>E(x,y,.05,0,1.3,.42)||TRI(x,y,-1.1,0,-1.65,.7,-1.45,-.1)||TRI(x,y,-1.1,0,-1.6,-.55,-1.4,.05)||TRI(x,y,-.15,.35,.2,.85,.5,.3)||TRI(x,y,.25,-.3,.65,-.75,.8,-.25),[0x90caf9,0xe3f2fd,0x42a5f5],25,14],
["펭귄",(x,y)=>E(x,y,0,-.02,.56,.88)||RE(x,y,-.62,-.1,.17,.55,.35)||RE(x,y,.62,-.1,.17,.55,-.35)||E(x,y,-.28,-.95,.26,.1)||E(x,y,.28,-.95,.26,.1),[0xffffff,0x9fd8ff,0xffc94d],17,15],
["갈매기",(x,y)=>(RING(x,y,-.58,.05,.58,.11)&&y>.0)||(RING(x,y,.58,.05,.58,.11)&&y>.0)||E(x,y,0,-.05,.34,.2)||TRI(x,y,.3,-.02,.62,-.12,.3,-.2),[0xffffff,0xd6f0ff,0xffd76e],25,13],
["관람차",(x,y)=>RING(x,y,0,.12,.86,.06)||[0,1,2,3].some(k=>{let a=k*Math.PI/4;return SEG(x,y,-Math.cos(a)*.86,.12-Math.sin(a)*.86,Math.cos(a)*.86,.12+Math.sin(a)*.86,.045)})||[0,1,2,3,4,5,6,7].some(k=>{let a=k*Math.PI/4+.39;return C(x,y,Math.cos(a)*.86,.12+Math.sin(a)*.86,.15)})||SEG(x,y,0,.12,-.55,-.98,.07)||SEG(x,y,0,.12,.55,-.98,.07),[0xffd76e,0xff7ad9,0x38e1ff,0x3ddc84],19,15],
["새우",(x,y)=>{let a=Math.atan2(y,x+.1),d=Math.hypot(x+.1,y);return d>.55&&d<.95&&a>-.6&&a<3.6||TRI(x,y,-.95,-.55,-1.5,-.95,-.75,-.95)||SEG(x,y,.75,.55,1.5,.95,.05)||SEG(x,y,.8,.45,1.55,.55,.05)||C(x,y,.72,.5,.2)},[0xff8a65,0xffab91,0xffd76e],23,14],
["오징어",(x,y)=>TRI(x,y,-.42,.1,.42,.1,0,1.0)||E(x,y,0,.05,.45,.35)||[-.35,-.18,0,.18,.35].some((ox,k)=>SEG(x,y,ox,-.25,ox*1.7,-.95,.08)),[0xffab91,0xffccbc,0xff8a65],18,15],
["복어",(x,y)=>C(x,y,-.1,0,.68)||[0,1,2,3,4,5,6,7,8,9].some(k=>{let a=k/10*Math.PI*2;return SEG(x,y,-.1+Math.cos(a)*.6,Math.sin(a)*.6,-.1+Math.cos(a)*.92,Math.sin(a)*.92,.06)})||TRI(x,y,-.72,0,-1.3,.4,-1.3,-.4),[0xaed581,0xdcedc8,0xffd76e],21,14],
["산호",(x,y)=>[[-.1,-.95,-.15,-.2],[-.15,-.2,-.7,.45],[-.15,-.2,.35,.5],[-.7,.45,-1.0,.9],[-.7,.45,-.35,.85],[.35,.5,.15,.95],[.35,.5,.85,.8],[-.12,-.6,-.85,-.05],[-.12,-.55,.7,-.1]].some(s=>SEG(x,y,s[0],s[1],s[2],s[3],.13)),[0xff6b81,0xff9eb0,0xff8c42],21,15],
["무지개",(x,y)=>([.55,.8,1.05].some(r=>RING(x,y,0,-.55,r,.1)&&y>-.55))||E(x,y,-1.05,-.55,.42,.24)||E(x,y,1.05,-.55,.42,.24),[0xff5252,0xffc94d,0x3ddc84,0x38e1ff,0xb388ff],25,14],
["태양",(x,y)=>C(x,y,0,0,.52)||[0,1,2,3,4,5,6,7].some(k=>{let a=k/8*Math.PI*2;return SEG(x,y,Math.cos(a)*.68,Math.sin(a)*.68,Math.cos(a)*1.05,Math.sin(a)*1.05,.08)}),[0xffd54f,0xffe082,0xff8c42],19,15],
["구름",(x,y)=>E(x,y,-.55,-.1,.62,.42)||E(x,y,.1,.12,.75,.55)||E(x,y,.72,-.12,.58,.4)||E(x,y,0,-.32,1.05,.34),[0xffffff,0xd6f0ff,0x9fd8ff],24,13],
["별",(x,y)=>star(x,y,0,0,1.1),[0xffe082,0xffd54f,0xffffff],19,15],
["꽃",(x,y)=>[0,1,2,3,4,5].some(k=>{let a=k/6*Math.PI*2;return RE(x,y,Math.cos(a)*.52,.35+Math.sin(a)*.52,.34,.5,a+Math.PI/2)})||C(x,y,0,.35,.3)||SEG(x,y,0,.05,0,-.95,.08)||RE(x,y,.32,-.55,.34,.15,-.6),[0xff7ad9,0xffb3e8,0xffd76e,0x3ddc84],18,15],
["나비",(x,y)=>RE(x,y,-.62,.38,.58,.42,.6)||RE(x,y,.62,.38,.58,.42,-.6)||RE(x,y,-.55,-.38,.5,.36,-.6)||RE(x,y,.55,-.38,.5,.36,.6)||SEG(x,y,0,.55,0,-.6,.11)||SEG(x,y,0,.55,-.4,.95,.05)||SEG(x,y,0,.55,.4,.95,.05),[0xb388ff,0xff7ad9,0x38e1ff],23,14],
["가오리",(x,y)=>E(x,y,0,.05,1.35,.5)||SEG(x,y,-1.25,0,-1.75,-.55,.06)||RE(x,y,.55,.55,.3,.16,-.5),[0x7e9ff2,0xb3c6ff,0xffffff],25,13],
["해초와물방울",(x,y)=>[-.8,-.4,0,.4,.8].some((ox,k)=>SEG(x,y,ox,-.95,ox+(k%2?.25:-.25),-.2,.1)||SEG(x,y,ox+(k%2?.25:-.25),-.2,ox,.55,.09))||RING(x,y,-1.05,.75,.17,.05)||RING(x,y,1.05,.6,.13,.05)||RING(x,y,.65,.9,.1,.04),[0x3ddc84,0xa7f3c9,0x7df0ff],23,15],
["고래꼬리",(x,y)=>RE(x,y,-.62,.45,.72,.3,.55)||RE(x,y,.62,.45,.72,.3,-.55)||SEG(x,y,0,.25,0,-.95,.2)||Math.abs(y+.78-.12*Math.sin(x*3))<.1,[0x4da6ff,0x9fd8ff,0xffffff],24,14],
["등대와배",(x,y)=>(x<-.55&&y>-.8&&y<.35&&Math.abs(x+.95)<.26-(y+.8)*.05)||C(x,y,-.95,.55,.2)||(y<-.35&&y>-.7&&x>.0&&x<1.45-( -.35-y)*.8)||SEG(x,y,.75,-.35,.75,.75,.06)||TRI(x,y,.82,.7,.82,-.3,1.35,-.3),[0xffffff,0xffd76e,0x38e1ff],25,15]
];
// 월미도 관련 형상 + 계절성 형상
let WOLMI=[
["바이킹",(x,y)=>E(x,y,0,-.25,1.15,.42)&&y<.05||SEG(x,y,-1.15,.95,-.55,-.75,.09)||SEG(x,y,1.15,.95,.55,-.75,.09)||SEG(x,y,-1.15,.95,1.15,.95,.07),[0xff6b6b,0xffd76e,0x38e1ff],25,14],
["바다열차",(x,y)=>(Math.abs(x)<1.25&&y>-.05&&y<.62)||E(x,y,-1.25,.28,.22,.34)||E(x,y,1.25,.28,.22,.34)||SEG(x,y,-1.6,-.35,1.6,-.35,.08)||[-1.1,-.35,.35,1.1].some(px=>SEG(x,y,px,-.35,px,-.95,.08)),[0x38e1ff,0xffffff,0xff7ad9],26,13],
["유람선",(x,y)=>(y<-.3&&y>-.72&&Math.abs(x)<1.4-(-.3-y)*.9)||(Math.abs(x)<.95&&y>-.3&&y<.05)||(Math.abs(x)<.65&&y>.05&&y<.38)||SEG(x,y,.35,.38,.35,.8,.13)||SEG(x,y,-.6,.38,-.6,.72,.06),[0xffffff,0x4da6ff,0xffd76e],26,14],
["인천대교",(x,y)=>SEG(x,y,-1.7,-.25,1.7,-.25,.09)||SEG(x,y,-.55,-.25,-.55,.95,.11)||SEG(x,y,.75,-.25,.75,.8,.11)||[-1.5,-1.15,-.85,-.25,.05,.35,1.05,1.4].some(px=>SEG(x,y,px,-.25,px<.1?-.55:.75,px<.1?.95:.8,.04)),[0x9fd8ff,0xffffff,0xffd76e],27,13],
["짜장면",(x,y)=>(E(x,y,0,-.25,1.05,.55)&&y<-.1)||E(x,y,0,-.05,.85,.34)||SEG(x,y,.45,.15,1.25,.95,.06)||SEG(x,y,.65,.1,1.45,.8,.06),[0xffd76e,0xffffff,0xff8c42],23,14],
["패루",(x,y)=>SEG(x,y,-.85,-.95,-.85,.35,.13)||SEG(x,y,.85,-.95,.85,.35,.13)||TRI(x,y,-1.25,.35,1.25,.35,0,.85)||TRI(x,y,-.8,.72,.8,.72,0,1.05)||(Math.abs(x)<.95&&y>.25&&y<.42),[0xff5252,0x3ddc84,0xffd76e],23,15]
];
let SEASON={
winter:[
["크리스마스트리",(x,y)=>star(x,y,0,1.22,.24)||TRI(x,y,-.4,.6,.4,.6,0,1.06)||TRI(x,y,-.66,.06,.66,.06,0,.76)||TRI(x,y,-.94,-.52,.94,-.52,0,.4)||(Math.abs(x)<.11&&y>-.98&&y<-.52),[0x22b866,0xff4757,0xffd76e,0x38b6ff,0x9a6335,0x128a4c],19,15],
["산타",(x,y)=>TRI(x,y,-.52,.58,.46,.66,-.02,1.3)||C(x,y,.56,.74,.16)||E(x,y,0,.54,.58,.15)||C(x,y,0,.24,.42)||TRI(x,y,-.5,.18,.5,.18,0,-.62)||E(x,y,0,-.34,.62,.22)||(y<-.3&&y>-1.05&&Math.abs(x)<.58+(-.3-y)*.18),[0xe8323f,0xffffff,0xffc9a3,0x2b2b33,0xffd76e,0xff8fa3],18,15],
["눈송이",(x,y)=>RING(x,y,0,0,.2,.055)||[0,1,2,3,4,5].some(k=>{let a=k/6*Math.PI*2+Math.PI/2,c=Math.cos(a),s=Math.sin(a);return SEG(x,y,0,0,c*1.08,s*1.08,.05)||[.38,.66].some(d=>SEG(x,y,c*d,s*d,c*d+Math.cos(a+.72)*(.42-d*.22),s*d+Math.sin(a+.72)*(.42-d*.22),.042)||SEG(x,y,c*d,s*d,c*d+Math.cos(a-.72)*(.42-d*.22),s*d+Math.sin(a-.72)*(.42-d*.22),.042))||star(x,y,c*1.14,s*1.14,.1)}),[0xffffff,0xbfe9ff,0x7df0ff],20,15],
["눈사람",(x,y)=>C(x,y,0,-.45,.62)||C(x,y,0,.42,.44)||(Math.abs(x)<.34&&y>.78&&y<1.12)||E(x,y,0,.78,.52,.12)||TRI(x,y,.1,.42,.62,.34,.1,.3)||SEG(x,y,-.4,.05,-1.0,.45,.06)||SEG(x,y,.4,.05,1.0,.45,.06),[0xffffff,0xff5252,0xff8c42],18,15],
["루돌프",(x,y)=>E(x,y,0,-.15,.5,.62)||E(x,y,-.55,.28,.2,.34)||E(x,y,.55,.28,.2,.34)||C(x,y,0,-.42,.2)||[-1,1].some(s=>SEG(x,y,s*.3,.42,s*.75,1.05,.07)||SEG(x,y,s*.52,.72,s*.95,.82,.06)||SEG(x,y,s*.62,.88,s*.5,1.2,.06)),[0xc98a5a,0xff5252,0xffd76e],19,15],
["선물상자",(x,y)=>(Math.abs(x)<.72&&y>-.9&&y<.25)||(Math.abs(x)<.85&&y>=.25&&y<.52)||(Math.abs(x)<.13&&y>-.9&&y<.52)||RE(x,y,-.32,.72,.34,.2,.6)||RE(x,y,.32,.72,.34,.2,-.6),[0xff4d7e,0xffd76e,0x3ddc84],19,15],
["종",(x,y)=>(E(x,y,0,.25,.55,.68)&&y>-.35)||E(x,y,0,-.42,.72,.2)||C(x,y,0,-.72,.18)||C(x,y,0,.98,.14),[0xffd54f,0xffe082,0xff8c42],17,15]
],
spring:[
["벚꽃",(x,y)=>[0,1,2,3,4].some(k=>{let a=k/5*Math.PI*2+1.57;return RE(x,y,Math.cos(a)*.52,Math.sin(a)*.52,.42,.55,a+Math.PI/2)})||C(x,y,0,0,.3),[0xffb7d5,0xffd6e8,0xffffff],20,15],
["튤립",(x,y)=>E(x,y,0,.45,.48,.58)||TRI(x,y,-.48,.75,-.15,.45,0,1.05)||TRI(x,y,.48,.75,.15,.45,0,1.05)||SEG(x,y,0,-.1,0,-.95,.08)||RE(x,y,-.38,-.6,.42,.16,.7)||RE(x,y,.38,-.6,.42,.16,-.7),[0xff6b81,0xff9eb0,0x3ddc84],18,15],
["제비",(x,y)=>RE(x,y,-.7,.25,.72,.2,.55)||RE(x,y,.7,.25,.72,.2,-.55)||E(x,y,0,0,.3,.42)||TRI(x,y,-.15,-.35,0,-.95,.15,-.35),[0x4da6ff,0xffffff,0x2c4a63],24,13]
],
summer:[
["아이스크림",(x,y)=>TRI(x,y,-.48,.05,.48,.05,0,-1.0)||C(x,y,-.3,.38,.42)||C(x,y,.3,.38,.42)||C(x,y,0,.72,.44),[0xffb3c7,0xffffff,0xffc98a],17,15],
["수박",(x,y)=>(C(x,y,0,.25,1.05)&&y<.25)||TRI(x,y,-.9,.25,.9,.25,0,-.75),[0xff5252,0x3ddc84,0xffffff],22,14],
["해변우산",(x,y)=>(E(x,y,0,.3,1.25,.72)&&y>.3)||SEG(x,y,0,.95,0,-.95,.07)||SEG(x,y,0,-.95,.35,-.8,.07),[0xff6b6b,0xffffff,0xffd76e],24,14],
["조개와진주",(x,y)=>{let d=Math.hypot(x,y+.55),a=Math.atan2(y+.55,x);return (d>.3&&d<1.15&&a>.2&&a<Math.PI-.2)||C(x,y,0,-.45,.3)},[0xffd6e0,0xffffff,0xffb3c7],21,15]
],
autumn:[
["단풍잎",(x,y)=>star(x,y,0,.15,1.05)||SEG(x,y,0,-.55,0,-1.05,.08),[0xff7043,0xffa726,0xd84315],20,15],
["보름달토끼",(x,y)=>C(x,y,-.45,.15,.72)||E(x,y,.72,-.35,.42,.34)||C(x,y,1.05,-.05,.28)||RE(x,y,.92,.48,.13,.42,.25)||RE(x,y,1.18,.45,.13,.4,-.2),[0xffe082,0xffffff,0xffc9d6],24,14],
["감",(x,y)=>C(x,y,0,-.15,.72)||E(x,y,0,.55,.42,.18)||SEG(x,y,0,.68,.15,.98,.08),[0xff8c42,0xffa726,0x3ddc84],18,15],
["코스모스",(x,y)=>[0,1,2,3,4,5,6,7].some(k=>{let a=k/8*Math.PI*2;return RE(x,y,Math.cos(a)*.55,.3+Math.sin(a)*.55,.3,.52,a+Math.PI/2)})||C(x,y,0,.3,.28)||SEG(x,y,0,0,0,-.95,.07),[0xff7ad9,0xffb3e8,0xffd76e],18,15]
]};
// 부위별 색상: [팔레트, (x,y)=>팔레트 인덱스]
let CF={
"크리스마스트리":[[0x22b866,0xff4757,0xffd76e,0x38b6ff,0x7a4a26,0x128a4c,0xff7ad9],(x,y)=>{
 if(star(x,y,0,1.22,.26))return 2;
 if(y<-.52)return 4;
 let orn=[[-.2,.78,1],[.24,.7,3],[0,.52,2],[-.42,.3,2],[.4,.24,1],[-.14,.16,3],[.18,-.02,1],[-.58,-.14,3],[.56,-.2,6],[-.3,-.34,1],[.3,-.38,2],[0,-.24,6]];
 for(let o of orn)if(C(x,y,o[0],o[1],.095))return o[2];
 if(Math.abs(y-(.62-.5*x*x))<.032||Math.abs(y-(.08-.42*x*x))<.032||Math.abs(y-(-.46-.3*x*x))<.032)return 2;
 return y<-.1?5:0}],
"산타":[[0xe8323f,0xffffff,0xffc9a3,0x2b2b33,0xffd76e,0xff8fa3],(x,y)=>{
 if(C(x,y,.56,.74,.18))return 1;
 if(y>.62)return 0;
 if(E(x,y,0,.54,.6,.17))return 1;
 if(y>-.34){if(C(x,y,-.14,.32,.05)||C(x,y,.14,.32,.05))return 3;
   if(C(x,y,0,.22,.075))return 5;
   if(C(x,y,-.27,.18,.085)||C(x,y,.27,.18,.085))return 5;
   if(y>.1&&C(x,y,0,.24,.44))return 2;
   return 1}
 if(y>-.8&&y<-.64)return Math.abs(x)<.14?4:3;
 if(Math.abs(x)<.09)return 1;
 return 0}],
"눈송이":[[0xffffff,0xbfe9ff,0x7df0ff],(x,y)=>{let d=Math.hypot(x,y);return d>.95?1:0}],
"인천":[[0x29d8ff,0x7df0ff,0xffc94d],(x,y)=>x<-.25?0:x<.3?1:2],
"월미도":[[0xffc94d,0xff7ad9,0x7df0ff],(x,y)=>x<-.3?0:x<.3?1:2],
"물고기":[[0x38c8f0,0xbdf0ff,0xff8c42,0x1b2a3a],(x,y)=>C(x,y,.78,.14,.11)?3:x<-.62?2:E(x,y,.15,-.18,.8,.3)?1:0],
"고래":[[0x4da6ff,0xeaf7ff,0x2e7fd9],(x,y)=>y<-.18?1:0],
"돌고래":[[0x59c2ff,0xeaf7ff,0x2e86ff],(x,y)=>y<-.12?1:0],
"바다거북":[[0x3ddc84,0x1f9d63,0xffd76e,0xa7f3c9],(x,y)=>E(x,y,-.1,0,.95,.68)?(Math.abs(Math.sin(x*4.2))<.22||Math.abs(Math.sin(y*5.2))<.22?1:0):3],
"문어":[[0xff7ad9,0xffb3e8,0xb388ff],(x,y)=>y>.35?0:1],
"게":[[0xff6b4a,0xffa07a,0xffd76e],(x,y)=>Math.abs(x)>1.0?0:y>.1?2:1],
"해마":[[0xffc94d,0xffe29a,0xff8c42],(x,y)=>x<-.2?2:0],
"불가사리":[[0xff9f43,0xffc46b,0xff6b81],(x,y)=>Math.hypot(x,y)<.3?2:0],
"닻":[[0xf5f7fa,0xffd76e,0x9fd8ff],(x,y)=>y>.55?1:0],
"돛단배":[[0xffffff,0xff6b6b,0x38e1ff,0x9a6335],(x,y)=>y<-.15?3:x>.05?0:y>.55?1:2],
"등대":[[0xffffff,0xff5252,0xffd76e,0x8a97a5],(x,y)=>{if(y>.42)return C(x,y,0,.6,.26)?2:1;if(y<-.8)return 3;return Math.floor((y+.85)/.32)%2?1:0}],
"하트":[[0xff4d7e,0xff8fab,0xffd1dc],(x,y)=>x<-.25&&y>.25?1:0],
"파도":[[0x29b6f6,0xffffff,0x81d4fa],(x,y)=>y>.05?1:0],
"달과별":[[0xffe082,0xfff3c4,0xffc94d],(x,y)=>x>.45?1:0],
"조개":[[0xffb3c7,0xffd6e0,0xff8fab],(x,y)=>Math.floor(Math.atan2(y+.72,x)/.32)%2?0:1],
"해파리":[[0xb388ff,0xd1b3ff,0x7df0ff],(x,y)=>y>.12?0:2],
"상어":[[0x90caf9,0xe3f2fd,0x42a5f5],(x,y)=>y<-.1?1:0],
"펭귄":[[0x2c4a63,0xffffff,0xffc94d],(x,y)=>y<-.85?2:E(x,y,0,-.15,.36,.68)?1:0],
"갈매기":[[0xffffff,0xd6f0ff,0xffd76e],(x,y)=>x>.42?2:0],
"관람차":[[0xffd76e,0xff7ad9,0x38e1ff,0x3ddc84,0xffffff],(x,y)=>{let d=Math.hypot(x,y-.12);if(d>.72)return Math.floor((Math.atan2(y-.12,x)+3.15)/.785)%4;return 4}],
"새우":[[0xff8a65,0xffab91,0xffd76e],(x,y)=>x>.6?2:0],
"오징어":[[0xffab91,0xffccbc,0xff8a65],(x,y)=>y>.1?2:0],
"복어":[[0xaed581,0xdcedc8,0xffd76e],(x,y)=>Math.hypot(x+.1,y)<.68?0:2],
"산호":[[0xff6b81,0xff9eb0,0xff8c42],(x,y)=>y>.5?1:0],
"무지개":[[0xff5252,0xff8c42,0xffd54f,0x3ddc84,0x38b6ff,0xb388ff,0xffffff],(x,y)=>{let d=Math.hypot(x,y+.55);return y<-.42?6:d<.68?5:d<.82?4:d<.94?3:d<1.05?2:d<1.16?1:0}],
"태양":[[0xffd54f,0xffe082,0xff8c42],(x,y)=>Math.hypot(x,y)<.52?0:2],
"구름":[[0xffffff,0xd6f0ff,0x9fd8ff],(x,y)=>y<-.2?1:0],
"별":[[0xffe082,0xffd54f,0xffffff],(x,y)=>Math.hypot(x,y)<.35?2:0],
"꽃":[[0xff7ad9,0xffb3e8,0xffd76e,0x3ddc84],(x,y)=>y<.02?3:C(x,y,0,.35,.32)?2:0],
"나비":[[0xb388ff,0xff7ad9,0x38e1ff],(x,y)=>Math.abs(x)<.14?2:x<0?0:1],
"가오리":[[0x7e9ff2,0xb3c6ff,0xffffff],(x,y)=>y<-.12?1:0],
"해초와물방울":[[0x3ddc84,0xa7f3c9,0x7df0ff],(x,y)=>y>.5?2:0],
"고래꼬리":[[0x4da6ff,0x9fd8ff,0xffffff],(x,y)=>y<-.6?2:0],
"등대와배":[[0xffffff,0xff5252,0xffd76e,0x38e1ff],(x,y)=>x<-.55?(y>.35?2:Math.floor((y+.8)/.3)%2?1:0):y<-.3?3:0],
"바이킹":[[0xff6b6b,0xffd76e,0x38e1ff],(x,y)=>y>.8?2:y<0?0:1],
"바다열차":[[0x38e1ff,0xffffff,0xff7ad9,0x2c4a63],(x,y)=>y<-.2?3:y>.32?1:0],
"유람선":[[0xffffff,0x4da6ff,0xffd76e,0xe8323f],(x,y)=>y<-.3?1:y>.38?3:0],
"인천대교":[[0x9fd8ff,0xffffff,0xffd76e],(x,y)=>Math.abs(y+.25)<.1?2:0],
"짜장면":[[0xffffff,0x4da6ff,0xffd76e,0x5a3a22],(x,y)=>y<-.32?1:y<.02?3:2],
"패루":[[0xff5252,0x3ddc84,0xffd76e],(x,y)=>y>.6?1:y>.3?2:0],
"눈사람":[[0xffffff,0xff5252,0xff8c42,0x2b2b33],(x,y)=>y>.72?3:C(x,y,.28,.42,.09)?2:y>-.05&&y<.18?1:0],
"루돌프":[[0xc98a5a,0xff5252,0xffd76e,0x8a5a33],(x,y)=>C(x,y,0,-.42,.22)?1:y>.4?3:0],
"선물상자":[[0xff4d7e,0xffd76e,0x3ddc84],(x,y)=>Math.abs(x)<.14||y>.5?1:y>.25?2:0],
"종":[[0xffd54f,0xffe082,0xff8c42],(x,y)=>y<-.4?2:0],
"벚꽃":[[0xffb7d5,0xffd6e8,0xffffff,0xffd76e],(x,y)=>Math.hypot(x,y)<.32?3:0],
"튤립":[[0xff6b81,0xff9eb0,0x3ddc84],(x,y)=>y<-.05?2:0],
"제비":[[0x4da6ff,0xffffff,0x2c4a63],(x,y)=>y<-.05?1:0],
"아이스크림":[[0xffb3c7,0xffffff,0xffc98a],(x,y)=>y<.05?2:x<0?0:1],
"수박":[[0xff5252,0x3ddc84,0xffffff,0x2b2b33],(x,y)=>{let d=Math.hypot(x,y-.25);return d>.92?1:d>.82?2:Math.abs(Math.sin(x*7+y*3))<.18?3:0}],
"해변우산":[[0xff6b6b,0xffffff,0xffd76e],(x,y)=>y<.3?2:Math.floor((Math.atan2(y-.3,x)+3.15)/.52)%2?0:1],
"조개와진주":[[0xffd6e0,0xffffff,0xffb3c7],(x,y)=>C(x,y,0,-.45,.32)?1:0],
"단풍잎":[[0xff7043,0xffa726,0xd84315],(x,y)=>y<-.5?2:0],
"보름달토끼":[[0xffe082,0xffffff,0xffc9d6],(x,y)=>x>.35?1:0],
"감":[[0xff8c42,0xffa726,0x3ddc84],(x,y)=>y>.5?2:0],
"코스모스":[[0xff7ad9,0xffb3e8,0xffd76e,0x3ddc84],(x,y)=>y<0?3:C(x,y,0,.3,.3)?2:0]
};

function pickPts(edge,inner){
 // Fill separated cells first, preferring the outlines. Avoid random holes in letters.
 const all=edge.concat(inner),points=[];
 let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
 for(const p of all){x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}
 const long=Math.max(x1-x0,y1-y0);
 for(let steps=22;steps<=100;steps+=3){
  const grid=new Map;
  for(const p of all){const k=Math.round((p[0]-x0)*steps/long)+128*Math.round((p[1]-y0)*steps/long);if(!grid.has(k))grid.set(k,p)}
  if(grid.size>=ND||steps===100){points.push(...grid.values());break}
 }
 const out=[];
 for(let j=0;j<ND;j++){let p=points[Math.floor(j*points.length/ND)];out.push([p[0],p[1],0,p[2],p[3]||0])}
 return out;
}
let sampleShape=(fn,cfn)=>{let edge=[],inner=[];
for(let gy=0;gy<176;gy++)for(let gx=0;gx<296;gx++){let x=-1.86+gx/295*3.72,y=-1.14+gy/175*2.28;
if(fn(x,y)){let e=!fn(x+.038,y)||!fn(x-.038,y)||!fn(x,y+.038)||!fn(x,y-.038);(e?edge:inner).push([x,y,e?1:0,cfn?cfn(x,y):0])}}
return pickPts(edge,inner)};
let textShape=(txt,cfn)=>{let cv=document.createElement("canvas");cv.width=480;cv.height=200;let ctx=cv.getContext("2d");ctx.fillStyle="#fff";ctx.font="900 156px Pretendard, 'Malgun Gothic', sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(txt,240,104,450);
let d=ctx.getImageData(0,0,480,200).data,edge=[],inner=[],al=(x,y)=>x<0||y<0||x>=480||y>=200?0:d[(y*480+x)*4+3];
for(let y=0;y<200;y++)for(let x=0;x<480;x++)if(al(x,y)>120){let e=al(x+4,y)<=120||al(x-4,y)<=120||al(x,y+4)<=120||al(x,y-4)<=120;let px=(x-240)/160,py=(100-y)/160;(e?edge:inner).push([px,py,e?1:0,cfn?cfn(px,py):0])}
return pickPts(edge,inner)};
const today=new Date(Date.now()+324e5),mon=today.getUTCMonth()+1;
const season=SEASON[mon===12||mon<=2?'winter':mon<=5?'spring':mon<=8?'summer':'autumn'];
const sequence=beach?['부산','갈매기','파도','파도 타는 돌고래','별빛 요트','해운대','조개와진주','불가사리','해마','해파리','바다거북','바다의 친구','게','고래의 인사','닻','유람선','바다 위 종이학','무지개','꽃','나비','동백꽃','달과별','토성 여행','달을 향한 비행','별','달맞이','밤바다','두근두근','부산아','사랑해','또 보자','BUSAN','해운대']: ['인천','고래의 인사','빛의 대관람차','월미빛등대','바다 위 종이학','바다열차','별빛 요트','파도 타는 돌고래','바다의 친구','해파리','조개와진주','해마','바다거북','불가사리','게','펭귄','갈매기','파도','닻','바이킹','유람선','인천대교','패루','짜장면','꽃','나비','무지개','달과별','토성 여행','달을 향한 비행','별','두근두근','월미도'];
const seasonIndex=mon===12&&today.getUTCDate()>=20&&today.getUTCDate()<=26?0:today.getUTCDate()%season.length;
sequence.splice(5,0,...Array.from({length:season.length},(_,j)=>season[(seasonIndex+j)%season.length][0]).filter(n=>!sequence.includes(n)).slice(0,3));
const lookup=new Map([...SHAPES,...WOLMI,...season].map(s=>[s[0],s]));
if(beach){
 lookup.set("동백꽃",["동백꽃",(x,y)=>{
   const a=Math.atan2(y,x),r=Math.hypot(x,y);
   return r<.32||r<.88+.13*Math.cos(7*a)&&r>.37&&Math.cos(7*a)>-.96
 }]);
 CF["동백꽃"]=[[0xff4367,0xffd455,0xff98ad],(x,y)=>Math.hypot(x,y)<.34?1:Math.hypot(x,y)>.76?2:0];
 for(const word of ["부산","해운대","달맞이","밤바다","부산아","사랑해","또 보자","BUSAN"])
  CF[word]=[word==="사랑해"?[0xff6392,0xffdfac]:[0x60dbff,0xffe6ac],(x,y)=>y>0?1:0];
}
const cache=new Map();
function spatialOrder(arr,axis=0){
 if(arr.length<=1)return arr;
 arr.sort((a,b)=>a[axis]-b[axis]);
 let mid=arr.length>>1;
 return spatialOrder(arr.slice(0,mid),1-axis).concat(spatialOrder(arr.slice(mid),1-axis))
}
function formation(idx){
 if(cache.has(idx))return cache.get(idx);
 const name=sequence[idx],raw=name==="동백꽃"?null:wolmiDraw(name,ND);
 let array=raw;
 if(!raw){
  const s=lookup.get(name),cf=CF[name];
  const pts=s?sampleShape(s[1],cf?.[1]):textShape(name,cf?.[1]);
  let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
  for(const p of pts){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1])}
  const sc=Math.min(76/(x1-x0),54/(y1-y0)),pal=(cf?.[0]||s?.[2]||[0x4de9ff,0xffc75b]).map(v=>[(v>>16)/255,((v>>8)&255)/255,(v&255)/255]);
  const motion=({'나비':19,'눈송이':20,'꽃':20,'별':20,'크리스마스트리':21,'갈매기':22,'유람선':22,'바다거북':22,'무지개':23,'파도':23,'인천대교':23,'월미도':23,'인천':23})[name]||0;
  array=pts.map(p=>[(p[0]-(x0+x1)/2)*sc,(p[1]-(y0+y1)/2)*sc,0,p[3],0,pal[p[4]]||pal[0],motion]);
 }
 const result=spatialOrder(array);
 cache.set(idx,result);return result;
}
const launch=spatialOrder(Array.from({length:ND},(_,j)=>[(j%26-12.5)*3.1,-55+(j%3)*.38,Math.floor(j/26)*.74,1,0,[.44,.83,1],0]));
const flock=new ft;flock.position.set(-6,58,32);flock.rotation.y=Math.atan2(-12,-152);g.add(flock);flock.visible=false;
const lights=skyLights(flock,ND,'wolmi-drones');
window.__droneGrp=flock;window.__droneSeq=()=>sequence.slice();
const posA=[0,0,0],posB=[0,0,0],rgb=[0,0,0];
function clampEase(x){x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
performanceView(g,e,'drone',(sec,sea,watching)=>{
 flock.visible=sec!==null;if(!flock.visible)return;
 if(!watching){
  const eye=window.__mgCam.position;
  flock.position.set(-6,58,32);flock.rotation.set(0,Math.atan2(eye.x+6,eye.z-32),0);
 }
 const ascent=10,slot=16,end=ascent+sequence.length*slot;
 let idx=Math.min(sequence.length-1,Math.max(0,Math.floor((sec-ascent)/slot)));
 const u=sec-ascent-idx*slot,descending=sec>=end;
 const from=sec<ascent?launch:descending?formation(idx):formation(Math.max(0,idx-1));
 const to=descending?launch:formation(idx);
 const progress=sec<ascent?sec/ascent:descending?(sec-end)/12:idx===0?1:u/3.8;
 const power=clampEase(sec/1.2)*clampEase((600-sec)/3.6);
 const drawing=to.some(p=>p[6]>0&&(p[6]<=18||p[6]>=24))||["나비","바다거북","인천대교"].includes(sequence[idx]);
 const sway=Math.sin(sec*.86);
 for(let k=0;k<ND;k++){
  let a=from[k],b=to[k],p=clampEase((progress-(k%23)*.005)/.89),arc=4*p*(1-p);
  moveLight(posA,a,sec);moveLight(posB,b,sec);
  let x=posA[0]*(1-p)+posB[0]*p,y=posA[1]*(1-p)+posB[1]*p;
  x+=arc*Math.cos(k*.46)*2.25;
  y+=arc*(2+Math.sin(k*.25)*2.8);
  if(!drawing&&idx>0&&idx<sequence.length-1&&p===1)y+=.67*sway;
  for(let j=0;j<3;j++)rgb[j]=a[5][j]*(1-p)+b[5][j]*p;
  let shimmer=.94+.06*Math.cos(sec*2+k*3.66);
  let intensity=(posA[2]*(1-p)+posB[2]*p)*shimmer*(1-.45*arc);
  lights.put(x,y,a[2]*(1-p)+b[2]*p+arc*Math.cos(k*.146)*3,rgb,drawing?2.86:(b[3]?4.28:3.6),intensity)
 }
 lights.flush(power);
});

}

}})}
function seasonFx(i,e){snowGames(i,e);let g=new ft;g.name="season-"+SZ;i.add(g);
if(SZ==="summer")It(g,()=>{for(let k=0;k<9;k++)$f(-52+k*13+J()*5,-1.5+J()*2.5);for(let k=0;k<7;k++)jn(xt([0xff6b6b,0xffd93d,0x4ecdc4,0xff8fab]),-48+k*15+J()*6,.25,3.5+J()*3,.85,.3,st/2)});
let cols=SZ==="spring"?[0xffb7d5,0xffc9de,0xff9ec7]:SZ==="autumn"?[0xe67e22,0xd35400,0xf1c40f,0xc0392b]:[0xffffff,0xf4f9ff,0xe8f2fb];
for(let layer=0;layer<2;layer++){let p=new ft;i.add(p);It(p,()=>{for(let k=0;k<170;k++)ae(We,xt(cols),-78+J()*156,J()*27,-34+J()*72,SZ==="winter"?.17:.3,SZ==="winter"?.17:.09,SZ==="winter"?.17:.24,J()*3,J()*3)});let sp=SZ==="winter"?1.5:2.1;e.push(t=>{p.visible=!window.__coastWatch&&!window.__wxRain&&!window.__wxSnow&&(SZ==="spring"||SZ==="autumn");p.position.y=-((t*sp+layer*13.5)%27);p.position.x=Math.sin(t*.5+layer*2)*2.2})}

}function _2(i,e,t,n){htl(i,n);seasonFx(i,e);(n==="daebudo"||n==="jebudo"||n==="anmyeondo"||n==="ganghwa")&&sp(i,e,n);rb(i,e,n);n==="masian"||n==="daebudo"||n==="jebudo"||n==="anmyeondo"||n==="ganghwa"?zn(i,e,24,109,-.4,1.14,Bi):n==="mokpo"?(zn(i,e,-27,34,1.53,1.31,yt),msc(i,e,n)):n==="yeosu"?(zn(i,e,-15,19,-.12,1.36,Bi),msc(i,e,n)):n==="jeju"?msc(i,e,n):n==="busan"?(Ll(i,e,n,1.02,!0,694192),Ll(i,e,n,1.14,!1,1456237),zn(i,e,43,28,2.1,.73,yt),msc(i,e,n)):n==="haeundae"?(Ll(i,e,n,1.21,!1,1526902),Ll(i,e,n,.97,!0,15755064),zn(i,e,41,38,-.67,.7,Bi)):t?(zn(i,e,-7,26,-.69,.93,15684643),zn(i,e,51,42,2.1,.92,625559)):(wc(i,e),zn(i,e,-39,21,.17,.82,15881266),zn(i,e,44,13,2.69,.91,1609612));let r=new ft;i.add(r),It(r,()=>{for(let s=0;s<15;s++){let a=J()*130-65,o=23+J()*15;(n==="busan"||n==="haeundae")&&Math.abs(a)<34||ae(We,s%2?16756004:15487527,a,.09,o,.35,.41,.35)}for(let s=0;s<420;s++){let a=J()*165-81,o=1+J()*72;Math.abs(a-22)<4&&o<23||ae(We,14023926,a,.025,o,.19+J()*.81,.016,.028+J()*.032,0,-.44+J()*.24)}}),r.children.forEach(s=>s.castShadow=!1),e.push((s,a)=>r.position.y=a);for(let s=0;s<8;s++){let a=new ft;i.add(a),It(a,()=>{ae(We,ie,0,0,0,.51,.14,.17),ae(We,ie,.36,.075,0,.18,.176,.16),ae(We,Ct,.55,.07,0,.16,.06,.073);for(let o of[-1,1])ae(We,ie,-.018,.135,.48*o,.26,.07,.64,-o*.27),ae(We,ie,-.14,.22,1.24*o,.176,.064,.49,o*.2,-.35*o),ae(We,ht,-.29,.14,1.64*o,.13,.059,.19,o*.2,-.35*o)}),e.push(o=>{let c=s*5.5+o*.088;a.position.set(-12+Math.sin(c)*(25+s),5+s*.77+Math.sin(o+s)*.31,16+14*Math.cos(c)),a.rotation.y=c,a.rotation.x=.21*Math.sin(o*.88+s)})}}function Rh(i){let e=new Al({canvas:i,antialias:!0,alpha:!0,powerPreference:"high-performance"});window.__mgRenderer=e,e.setPixelRatio(Math.min(1.65,devicePixelRatio)),e.shadowMap.enabled=!0,e.shadowMap.type=Co,e.shadowMap.autoUpdate=!0;let t=new Ls,n=wh(t),r={};function s(z){if(r=z,n.set(z),B>=0){let se=B;B=-1,he(se)}}let a=new fi(-65,65,36,-36,.5,650);window.__mgCam=a;window.__mgSurface=i;let o=new Il(a,i);o.enableDamping=!0,o.dampingFactor=.12,o.minPolarAngle=.45,o.maxPolarAngle=Math.PI-.025,o.enablePan=!0,o.screenSpacePanning=!1,o.minZoom=.5,o.maxZoom=4.5,o.zoomToCursor=!0;;(()=>{let pts=new Map(),last=null;i.addEventListener("pointerdown",e=>{e.pointerType==="touch"&&(pts.set(e.pointerId,[e.clientX,e.clientY]),last=null)});i.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size!==2){last=null;return}let p=[...pts.values()],ang=Math.atan2(p[1][1]-p[0][1],p[1][0]-p[0][0]);if(last!==null){let d=ang-last;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;if(Math.abs(d)>.002){let off=a.position.clone().sub(o.target);off.applyAxisAngle(new _t(0,1,0),d);a.position.copy(o.target).add(off);o.update()}}last=ang});let end=e=>{pts.delete(e.pointerId);last=null};i.addEventListener("pointerup",end);i.addEventListener("pointercancel",end)})();let c=new _t(0,0,6),l=new _t(78,109,146),u=document.querySelector("#speech"),nc=document.querySelector("#nolCard"),f=new _t;function d(z,se){if(!z||E.active){u.hidden=!0;return}if(f.copy(se),f.y+=2.9,f.project(a),Math.abs(f.x)>.85||Math.abs(f.y)>.81){u.hidden=!0;return}u.textContent!==z&&(u.textContent=z),u.hidden=!1,u.style.left=(f.x+1)*50+"%",u.style.top=(1-f.y)*50+"%"}let rideYaw=0,ridePitch=0;const cruiseSky=new ze(0x07142e);let priorSky;let h=0,x=null,g=new _t;function m(){if(x.name==="wolmi-cruise"){if(t.background!==cruiseSky)priorSky=t.background;t.background=cruiseSky.setHex(Kf.value>.45?0x07142e:0x99dcee);x.visible=!1;let dx=-x.position.x,dz=8-x.position.z,pr=window.__mgCruiseStart?Math.min(1,Math.max(0,(Date.now()-window.__mgCruiseStart)/96000)):0,KF=[[0,1.35],[.15,1.35],[.33,4.58],[.48,4.68],[.61,5.26],[.7,5.5],[.84,6.6],[.94,7.85],[1,7.85]],ay=0;for(let k=0;k<KF.length-1;k++){let a=KF[k],b=KF[k+1];if(pr>=a[0]&&pr<=b[0]){let u=(pr-a[0])/(b[0]-a[0]);u=u*u*(3-2*u);ay=a[1]+(b[1]-a[1])*u;break}}let ry=ay+(window.__mgCruiseLookYaw||0),hx=Math.cos(ry),hz=-Math.sin(ry),pitch=window.__mgCruiseLookPitch||0,eye=new _t(x.position.x,x.position.y+7.4,x.position.z);rideYaw=ry;ridePitch=pitch;let sea=Math.max(0,-Math.sin(ry));o.target.set(eye.x+hx*42,eye.y-8+sea*5.3+pitch*30,eye.z+hz*42);a.position.copy(eye);a.lookAt(o.target);let ye=Math.max(.2,i.clientWidth/Math.max(1,i.clientHeight)),ve=Math.max(56,Math.min(178,Math.max(114,ye*76),ye*91)),tp=ve/ye/2,sh=((innerWidth<600?6:9.5)-sea*2)*a.zoom;a.top=tp+sh+(ye<.78?4:0),a.bottom=-tp+sh+(ye<.78?4:0),a.updateProjectionMatrix();return}g.copy(x.position),g.y+=x.name==="sailing-yacht"?4:1.7,a.position.add(g).sub(o.target),o.target.copy(g)}function p(z){let se=v?.getObjectByName(z);if(!se)return;_(),x=se,m();let ye=v.name==="busan"&&z==="sailing-yacht";z!=="wolmi-cruise"&&a.position.copy(o.target).add(new _t(43,126,ye?-137:137)),a.zoom=z==="wolmi-cruise"?(innerWidth<600?1.6:1.65):a.right<40?1.78:2.75,a.updateProjectionMatrix(),z!=="wolmi-cruise"&&o.update()}i.addEventListener("pointerdown",z=>{(z.button===2||z.shiftKey||z.ctrlKey||z.metaKey||z.isPrimary===!1)&&(x=null)});function S(z,se=2.18){x=null,E.set();let sc=v?.getObjectByName("wolmi-cruise");sc&&(sc.visible=!0);o.target.set(...z),a.position.copy(o.target).add(new _t(41,88,161)),a.zoom=se,Me(),o.update()}function _(){if(t.background===cruiseSky)t.background=priorSky;x=null,E.set();try{let sc=v?.getObjectByName("wolmi-cruise");sc&&(sc.visible=!0)}catch(e){}o.target.copy(c),a.position.copy(c).add(l),a.zoom=document.body.dataset.coast==="sihwa"?(innerWidth<580?.352:.619):innerWidth<580?.45:.49,Me(),o.update()}let y=new Qs(16775665,12771071,1.62),T=new ea(16773589,2.17);T.position.set(-47,85,46),T.castShadow=!0,Object.assign(T.shadow.camera,{left:-85,right:85,top:75,bottom:-75,near:2,far:235}),T.shadow.mapSize.set(2048,2048),T.shadow.bias=-12e-5,T.shadow.normalBias=.033,T.shadow.radius=2,t.add(T,y);let A=Mh();t.add(A.mesh);let E=Sh(t,A.cycle);_();function R(){E.active&&_()}i.addEventListener("pointerdown",R,!0),i.addEventListener("wheel",R,!0);let b=document.querySelector("#tint"),park=null,v,P=[],U=-1,O=-1,B=-1;function X(z){park?.dispose();park=null;v&&(v.traverse(qe=>{qe.userData.disposePerformance?.();if(qe.userData.showResource){qe.geometry.dispose();qe.material.map?.dispose();qe.material.dispose()}qe.isInstancedMesh&&qe.dispose()}),ts.forEach(qe=>{qe.geometry.dispose(),qe.material.map?.dispose(),qe.material.dispose()}),t.remove(v)),ts=[],Fl=[],P=[],Dl=z.seed,h=0,u.hidden=!0;let se=z.id,ve={busan:[-28,0,21,-72,119,151],haeundae:[-14,0,18,61,123,159],sokcho:[-25,0,18,-55,118,153],yeosu:[-10,0,16,58,119,151],mokpo:[-25,0,11,-81,133,139],jeju:[-16,0,12,48,118,157],masian:[0,0,23,27,158,144],sihwa:[1,0,12,24,138,171],daebudo:[0,0,23,27,158,144],jebudo:[0,0,23,27,158,144],anmyeondo:[0,0,23,27,158,144],ganghwa:[0,0,23,27,158,144],incheon:[-6,0,13,64,119,148]}[se];c.fromArray(ve),l.fromArray(ve,3),v=new ft,v.name=se,t.add(v),It(v,()=>{let qe=["busan","sokcho","haeundae"].includes(se);A.beach.value=qe?(se==="busan"?1:se==="haeundae"?2:3):se==="incheon"?0:-1;if(se==="sihwa"){sihwaScene(v,P);coastLandmarks(se);return}se==="mokpo"||se==="yeosu"?C2(z,v,P,d):w2(z,v,P,d),qe?y2(z):se==="incheon"&&x2(z),_2(v,P,qe,se),b2(v,P,se),regionalRim(se),coastLandmarks(se)}),shoreLife(v,P,se,()=>r),weatherLamps(v),p2(v),e.shadowMap.needsUpdate=!0,_();
 if(se==="incheon"&&window.WolmiPark)park=window.WolmiPark.mount(i,a,v.getObjectByName("wolmi-wheel"),{
   start:()=>{x=null;E.set("gondola",se);Me()},stop:()=>{E.set();Me()},busy:()=>E.active,
   point:(x,y,z)=>new _t(x,y,z).project(a)
 });
}let k={rise:360,set:1080},ne=0,viewNight=false;function G(z,se,ye,ve=k){ve!==k&&(k=ve,B=-1),O=-0.3-6.9*(1-z),ye&&(U=O),he(se)}function he(z){const night=!!window.__coastWatch;if(Math.abs(B-z)<.001&&night===viewNight)return;B=z;viewNight=night;let se=night?1320:z*60,ye=se-k.rise,ve=k.set-se,qe=Math.min(ye,ve),ot=ye<ve,I=r.cloud||0,te=un.smoothstep(qe,-36,48),Q=(1-un.smoothstep(Math.abs(qe),3,qe<0?40:79))*(1-.69*I),$=un.clamp(ye/(k.set-k.rise),0,1)*st;ne=.008+.00315*qe,A.cycle.value.set(te,Q,ot?1:0,0),Kf.value=1-un.smoothstep(qe,-22,14);let j=ot?-1:1;T.position.set(-84*Math.cos($),38+49*Math.sin($),44+j*6),y.intensity=1.06+.56*te,T.intensity=(1.05+1.12*te+.42*Q)*(1-.36*I),y.color.set(7637975).lerp(new ze(16775665),te).lerp(new ze(ot?16762065:16755601),Q*.52),T.color.set(9087733).lerp(new ze(16773589),te).lerp(new ze(ot?16757879:16745531),Q),b.style.backgroundColor="rgba(2,23,68,"+.06*(1-te)+")"}function mgApplySize(){let z=Math.max(1,i.clientWidth),se=Math.max(1,i.clientHeight),pr=Math.min(1.65,devicePixelRatio||1);if(z===e.__mgW&&se===e.__mgH&&pr===e.__mgPR)return;e.__mgW=z,e.__mgH=se,e.__mgPR=pr;let ye=z/se;E.resize(ye),e.getPixelRatio()!==pr&&e.setPixelRatio(pr),e.setSize(z,se,!1);let ve=Math.max(56,Math.min(178,Math.max(114,ye*76),ye*91));a.left=-ve/2,a.right=ve/2,a.top=ve/ye/2,a.bottom=-a.top,ye<.78&&(a.top+=4,a.bottom+=4),a.updateProjectionMatrix()}
function Me(){if(!e.__mgW){mgApplySize();return}clearTimeout(e.__mgResizeTimer),e.__mgResizeTimer=setTimeout(mgApplySize,180)}
Me(),window.addEventListener("resize",Me),typeof ResizeObserver<"u"&&new ResizeObserver(Me).observe(i);let Ae=0,Be=-1,at=new _t(45,90,82),tt=new _t(-45,0,-42);let lastRainShadow=-Infinity;
 let skyActive=false;
 const skyBar=document.createElement('div');
 skyBar.id='skyTimeBar';skyBar.hidden=true;
 skyBar.innerHTML='<span>00시</span><input aria-label="하늘과 물때 시각 (한국 시간)" type="range" min="0" max="1439" step="1"><span>24시</span>';
 const skyTime=skyBar.querySelector('input');
 skyTime.addEventListener('input',()=>zl(skyTime.valueAsNumber));
 document.getElementById('summary').before(skyBar);
 const style=document.createElement('style');
 style.textContent=`
 #skyTimeBar:not([hidden]){display:flex;align-items:center;gap:10px;color:#245274;font-size:12px;font-weight:650;padding:0 5px 3px}
 #skyTimeBar input{flex:1;min-width:0;margin:0;height:29px;cursor:ew-resize;accent-color:#087bad;touch-action:none}
 body.skyOrbit :is(#mgPinLayer,#facBtn,#mgMuseumBtn,#speech,#nolCard,#flatKey,#webcamBtn,.mgPin,.mgShoutBubble,.mgSpeechBubble){visibility:hidden!important;pointer-events:none!important}
 #panel:has(#details:not([hidden])) #skyTimeBar{display:none}
 `;
 document.head.appendChild(style);
 i.setAttribute('aria-label','해안 3D 지도. 위로 드래그해 하늘을 보고 아래로 드래그해 지도로 돌아오세요. 좌우로 회전하고 휠이나 두 손가락으로 확대할 수 있습니다.');
function rainBudget(now,wet){
 // Share one shadow update across the water and main passes.
 e.shadowMap.autoUpdate=!wet;
 if(wet && now-lastRainShadow>=50){
  e.shadowMap.needsUpdate=true;
  lastRainShadow=now;
 }
 const nativeRatio=Math.min(1.65,devicePixelRatio);
 const ratio=wet?Math.min(nativeRatio,Math.max(.75,Math.sqrt(1440000/(i.clientWidth*Math.max(1,i.clientHeight))))):nativeRatio;
 if(Math.abs(e.getPixelRatio()-ratio)>.04&&i.clientWidth===e.__mgW&&i.clientHeight===e.__mgH)e.setDrawingBufferSize(i.clientWidth,i.clientHeight,ratio);
}
function K(z){requestAnimationFrame(K);let se=Math.min(.12,(z-Ae)/1e3);if(se<.016||!v||document.hidden||!i.clientWidth||park?.playing)return;Ae=z;let ye=h+=se;
 rainBudget(z,!!r.rain);
 const wx=surfaceWeather.value;
 wx.x=un.clamp(wx.x+se*(r.rain ? .53 : -.22),0,1);
 wx.y=un.clamp(wx.y+se*(r.snow ? .068 : r.rain ? -.29 : -.105),0,.87);
 wx.z=ye;if(o.update(),!x){let qe=o.target.clone();at.x=v.name==="sihwa"?73:45,tt.set(v.name==="sihwa"?-73:-45,v.name==="sihwa"?-6:0,-42),o.target.clamp(tt,at),a.position.sub(qe.sub(o.target))}U+=(O-U)*(1-Math.exp(-se*6.4)),A.mesh.position.y=U,n.animate(ye,U,A.cycle.value),viewNight!==!!window.__coastWatch&&he(B),P.forEach(qe=>qe(ye,U)),(()=>{let qe=v.name==="busan"&&ye%42>4&&ye%42<7.2?v.getObjectByName("bukhangi"):null;qe?d("부캉이다!",new _t(qe.position.x*.45,2.2,4)):u.textContent==="부캉이다!"&&(u.hidden=!0)})(),x&&m(),(()=>{if(!nc||nc.hidden)return;park?.avoid(nc);nc.style.visibility="visible"})(),a.updateMatrixWorld(),Be=ye;const riding=x?.name==="wolmi-cruise";
 const phi=o.getPolarAngle();
 const manual=!x&&!E.active&&!window.__coastWatch&&phi>1.12;
 const open=manual&&phi>1.29;
 if(open!==skyActive){
  skyActive=open;document.body.classList.toggle('skyOrbit',open);
  skyBar.hidden=!open;
  o.zoomToCursor=!open;
 }
 if(open&&Number(skyTime.value)!==lt)skyTime.value=lt;
 E.updateSky(v.name,an||Gn()[0],viewNight?22:B,r,ye,riding,manual);
 let ve=manual?E.horizon(a,o.target,phi,o.getAzimuthalAngle()):riding?E.deck(a.position,rideYaw,ridePitch):E.frame(U,Math.max(r.cloud||0,r.rain?.91:r.snow?.64:0),ne)||a;A.cycle.value.w=window.__coastWatch==="drone"?2:Number(E.active),A.reflect(e,t,ve,ye),e.render(t,ve)}return requestAnimationFrame(K),{change:X,setTide:G,reset:_,weather:s,focus:S,follow:p,scenic(z,se){_(),E.set(z,se)},view(z,off,se){x=null,E.set(),o.target.set(z[0],z[1],z[2]),a.position.copy(o.target).add(new _t(off[0],off[1],off[2])),a.zoom=se,a.updateProjectionMatrix(),o.update()},leaveVista:R,zoom(z){R(),a.zoom=un.clamp(a.zoom*z,o.minZoom,o.maxZoom),a.updateProjectionMatrix()}}} // Model-space shore profiles. Broad shelves drain continuously seaward.
function regionalFlat(id){
 const exp=(d,w)=>Math.exp(-((d/w)**2));
 return (x,z)=>{
  let reach,lip;
  switch(id){
   case 'masian': // crescent between two points
    reach=65+18*(1-Math.cos((x+8)*.043))+4*Math.sin(x*.145);
    lip=2+8*exp(x+57,19)+5*exp(x-54,12);break;
   case 'daebudo': // Gubong cape and Bangameori sand
    reach=69+32*exp(x+41,23)+11*Math.cos(.087*x);
    lip=2+13*exp(x+40,12)+5*exp(x-23,23);break;
   case 'jebudo': // long approach to the tidal causeway
    reach=62+39*exp(x-8,11)+21*exp(x+50,19)+9*exp(x-54,25);
    lip=1+4*exp(x-8,6)+8*exp(x+58,23);break;
   case 'anmyeondo': // twin stacks, sloping Kkotji strand
    reach=72+16*Math.sin(x*.042+.5)+10*exp(x+24,17);
    lip=5+3*Math.sin(x*.052)+6*exp(x+22,14);break;
   default: // Dongmak's expansive fan
    reach=80+23*exp(x+5,44)+6*Math.cos(.097*x);
    lip=2+7*exp(x-54,19)+4*exp(x+58,14)
  }
  const d=Math.max(0,z-lip);
  const level= -.1-.24*Math.min(1,z/lip)-6.88*d/(reach-lip)-.024*Math.max(0,z-96)**2
   +.047*Math.sin(.19*x+.11*z)+.027*Math.sin(.36*x-.25*z);
  if(id!=='jebudo')return level;
  const apron=-.18-2.9*(1-Math.exp(-z/16));
  const blend=1-un.smoothstep(Math.abs(x-8),4,21);
  return level+Math.min(0,apron-level)*blend
 }
}
function regionalBeach(id,x){
 if(id==='busan')return 5.7+5.6*(1-Math.cos((x+8)*.035));
 if(id==='haeundae')return 6+9.5*Math.exp(-(((x+28)/21)**2))+6.7*Math.exp(-(((x-65)/25)**2));
 return 6.4+3.2*(1+Math.sin(x*.058))+3.8*Math.exp(-(((x-25)/11)**2))
}
function sandArc(id){
 const mesh=new On(360,35,360,12);
 mesh.rotateX(-st/2);
 const p=mesh.getAttribute('position');
 for(let j=0;j<p.count;j++){
  const x=p.getX(j),v=(p.getZ(j)+17.5)/35,w=regionalBeach(id,x);
  p.setXYZ(j,x,.03-Math.max(0,v-.25)*14,v<.25?-.1+(w+.1)*4*v:w+Math.max(0,v-.25)*18.9)
 }
 mesh.computeVertexNormals();
 const strip=new Et(mesh,new ir({color:0xedcf95,side:2}));
 strip.name='sand-arc';strip.receiveShadow=true;da.add(strip);ts.push(strip)
}

// Miniature landmarks use the scene's instanced geometry and day/night materials.
const shoreClearance={
 anmyeondo:[[-52,4,5,4],[44,-35,13,4]],
 masian:[[-46,7,7.5,3.5],[44,-35,13,4]],
 jeju:[[-11,-35,13,4],[46,-1,6,4],[50,-26,15,6]],
 ganghwa:[[23,-2,5,4],[-56,-2,10,7]],
 daebudo:[[42,-3,7.5,4.5],[72,-27,2,2]],
 jebudo:[[-29,-1,5.5,3]],
 incheon:[[-60,1,6,3.5]],
 haeundae:[[36,1,6,3.5],[20,-24,15,4]],
 sokcho:[[-25,1,3,2.5]],
 mokpo:[[-44,0,6,3.5],[34,-34,15,4]],
 yeosu:[[-46,24,4,4],[45,14,3,3],[0,34,69,2.6]]
};
function dolsanGround(x,z){
 const cap=(cx,cz,w,h,d)=>h*Math.sqrt(Math.max(0,1-((Math.abs(x)-cx)/w)**2-((z-cz)/d)**2))-4;
 return Math.max(cap(51,17,19,10.1,34),cap(50,34,12,10.2,13))
}
function hotelDetails(h){
 for(let side of [-1,1]){
  for(let y=5.35;y<h-1;y+=5.2){
   W(0xf4ebdc,side*3.4,y,5.16,3.14,.15,1.22);
   W(0x658f9c,side*3.4,y+.47,5.69,3.1,.82,.11);
   W(0xfff5d8,side*3.4,y+.91,5.69,3.16,.08,.14)
  }
  W(0x38546a,side*5.2,h+2.28,0,.12,.58,8.7);
  W(0xb09372,side*2.35,1.26,7,1.36,.53,.77);
  ae(We,0x458468,side*2.35,1.62,7,.77,.42,.45)
 }
 for(let z of [-1.65,0,1.65]){
  W(0xffebc9,2.4,h+2.64,z,2.36,.24,.84);
  W(0x3998a9,3.26,h+2.98,z,.87,.2,.83,0,0,.48)
 }
}
function shopDetails(x,z,w,k){
 (da.userData.awnings??=[]).push([x,z+2.08,w]);
 const u=x-w*.31;
 W(0x263f4f,x,1.26,z+.29,1.54,2.48,.19);
 litBox(1,0x749ba5,x,1.29,z+.41,1.26,2.24,.09);
 W(0xfad19a,x+.43,1.23,z+.49,.068,.52,.09);
 if(k%3===0){
  W(0x274456,u,.38,z+.84,1.76,.76,.93);
  litBox(2,0x55c6cf,u,1.12,z+.84,1.69,.77,.9);
  W(0xece6dc,u,1.54,z+.84,1.8,.08,.95);
  for(let j=-1;j<=1;j++)ae(We,j?0xffad54:0xfff1bf,u+j*.46,1.13+j*.11,z+1.3,.19,.087,.055)
 }else{
  De(0x704838,u,.43,z+1.14,.075,.82);
  De(0xe1b37c,u,.85,z+1.14,.53,.09);
  for(let d of [-1,1])De(0x926046,u+d*.78,.27,z+1.14,.29,.54)
 }
 W(0x956746,x+w*.32,.68,z+1,.84,1.32,.13,-.16);
 W(0x274c47,x+w*.32,.75,z+1.09,.69,1,.06,-.16);
 for(let j=0;j<3;j++)W(0xffefc8,x+w*.32,.97-j*.17,z+1.16+j*.027,.48-j*.06,.043,.04,-.16)
}
function shoreLife(root,frames,id,weather){
 const seed=Dl,near=new ft,wind=new ft,low=new ft;
 near.name='shore-close';wind.name='harbour-pennants';low.name='ebb-walk';
 root.add(near,wind,low);
 const west=['masian','anmyeondo','daebudo','ganghwa','jebudo'].includes(id);
 const beach=['busan','haeundae','sokcho'].includes(id);
 const white=0xfff1d6,slate=0x364d60,timber=0x98613d,red=0xd55a39;
 const stone=(x,y,z,r,c)=>ae(sn,c,x,y,z,r,.74*r,.83*r,.18,x,.13);
 const hut=(x,z,c)=>{
  W(white,x,1.6,z,6,3.2,4.4);
  for(let d of [-1,1]){
   W(c,x,3.67,z+d*1.22,6.65,.29,2.76,d*.39);
   litBox(1,0x6d9fa5,x+d*1.86,1.65,z+2.24,1.59,1.42,.12)
  }
  W(timber,x,1.15,z+2.27,1.28,2.3,.16);
  W(timber,x,.16,z+3.26,6.7,.32,2);
  W(slate,x+2,4.24,z-.52,.6,1.59,.6)
 };
 It(root,()=>{
  if(id==='yeosu'){
   for(let d of [-1,1]){
    W(0x666766,d*59,3,34,18,5.96,5.22);
    W(ht,d*59,6.14,34,18,.39,5.14);
    for(let j=0;j<5;j++)W(white,d*(52+3.55*j),6.36,34,1.92,.045,.14);
    for(let q of [-1,1])W(red,d*59,6.44,34+q*2.54,18,.38,.31);
    ae(xi,0x577957,d*72,-4,31,9,15,18);
    W(slate,d*65,8.02,34,.39,3.85,5.12);
    W(white,d*65,10.03,34,.73,.52,6.22);
    for(let q of [-1,1])W(white,d*65,8.02,34+q*2.76,.73,4,.49);
    // Cable station canopy clears both moving gondola lines.
    W(slate,d*51,18.2,15,9,.58,10);
    for(let v of [10.7,19.3])for(let x of [47.5,54.5])W(white,d*x,11.48,v,.5,13,.5);
    W(0xb8a891,d*51,12.83,15,9,.46,10);
    for(let j=0;j<18;j++){
     const x=d*(35+j*.72),z=39+Math.sin(j*.36)*2;
     stone(x,dolsanGround(x,z)-.53,z,1+j%3*.29,j%2?0x858073:0x645e59)
    }
   }
   for(let j=0;j<17;j++){
    const x=-46-j*.59,z=27+j*.27;
    W(j%2?0xd0b189:0xe1c6a1,x,6.25,z,.65,.34,1.5,0,.42);
    if(j%2===0)for(let d of [-1,1]){
     De(timber,x,5.2,z+d*.64,.092,4.47);
     if(j<16)it(timber,x,7.42,z+d*.64,x-1.18,7.42,z+.54+d*.64,.075)
    }
   }
  }
  if(id==='ganghwa'){
   for(let j=0;j<14;j++){
    const a=-.9+j*.135,x=-38+13*Math.sin(a),z=16-7*Math.cos(a);
    for(let k=0;k<4;k++)W((j+k)%2?0x897a66:0x988979,x,2.88+k*.6,z+1.15,1.63,.55,.29,0,-a)
   }
   for(let j=0;j<15;j++)W(0xb9a68b,-56,10-j*.67,-.1+j*.48,2.28,.72,.65)
  }
  if(id==='jeju'||id==='anmyeondo'||id==='masian'){
   for(let k=0;k<3;k++){
    const x=(id==='jeju'?-20:35)+k*9;
    if(id==='anmyeondo'){
     for(let d of [-1,1])De(slate,x+2+d*.36,.73,-31.95,.044,.94);
     De(slate,x+2,1.24,-31.95,.63,.36);
     for(let j=-2;j<=2;j++)W(white,x+2,1.44,-31.95+j*.18,.95,.038,.045)
    }
    hut(x,-35,id==='jeju'?[0x398f91,0xc66d42,0x444951][k]:[timber,slate,red][k]);
    for(let j=-4;j<=4;j++)if(Math.abs(j)>1){
     if(id==='jeju')for(let t=0;t<2;t++)stone(x+j*.89+t*.14,.32+t*.57,-30.38,.6,t?0x434749:0x303739);
     else ae(We,0x56885d,x+j*.85,.46,-30.36,.62,.65,.54)
    }
   }
  }
  if(id==='sokcho'||id==='jeju'||id==='mokpo'||id==='anmyeondo'){
   for(let j=-5;j<=5;j++){
    let h=(id==='sokcho'?34:21)+Math.cos(j*1.79)*6;
    ae(id==='sokcho'?sn:xi,id==='sokcho'?0x778687:0x557967,j*14,-4,-79,18,h,19,0,j,.08);
    if(id==='sokcho')for(let q=-2;q<=2;q++)ae(sn,q%2?0x899695:0x677c7e,j*14+q*2,-2,-72+q,5,h-3-Math.abs(q)*2,6,.07,j,.13*q)
   }
  }
  if(id==='haeundae'){
   for(let [x,h] of [[10,31],[20,42],[30,32]]){
    for(let d of [-1,1])W(white,x+d*3.69,h/2,-20.89,.23,h,.27);
    W(0x477a91,x,h+.53,-24,6.74,1.07,5.2);
    litBox(2,0xf7e3ba,x,h+1.12,-24,6.83,.13,5.32)
   }
   for(let j=0;j<9;j++)litBox(j%3,0x537e90,8+3*j,1.65,-16.45,2.59,2.53,.15)
  }
  if(id==='busan')for(let d of [-1,1]){
   W(0x39424c,d*91,7.72,44,32,.55,5.2);
   for(let j=0;j<5;j++){
    W(white,d*(77+j*6),8.03,44,3,.06,.22);
    W(slate,d*(78+6*j),1.3,44,1.16,12.3,4.2)
   }
   for(let q of [-1,1])W(white,d*91,8.45,44+q*2.51,32,.17,.18);
   ae(xi,0x64825b,d*109,-4,38,12,11.94,26);
   W(0x788078,d*106,5.45,44,5,4,7);
   W(0x273841,d*104,8.4,44,.38,3.9,5.4);
   W(white,d*104,10.41,44,.7,.37,6.36);
   for(let q of [-1,1])W(white,d*104,8.4,44+q*2.92,.7,4,.48);
   for(let x=-70;x<70;x+=4)it(0xc4d2d5,x,7.62,44+d*2.49,x+4,6.45,44+d*2.49,.069)
  }
  if(id==='mokpo'){
   for(let j=0;j<3;j++){
    const x=24+10*j;
    W([0x9e5540,0x63858c,0x536777][j],x,3,-34,9.6,6,8);
    W(white,x,6.15,-34,9.96,.34,8.38);
    for(let k=0;k<10;k++)W(k%2?0x9eaaac:0xc7cfce,x,.24+k*.43,-29.94,5.7,.43,.14)
   }
  }
  if(id==='incheon'||id==='sihwa'||id==='sokcho'){
   const x={incheon:35,sihwa:-58,sokcho:-25}[id],z={incheon:6,sihwa:13.4,sokcho:3.55}[id];
   for(let d of [-1,1]){
    const u=x+(id==='incheon'?5:2.45)*d;
    it(slate,x+d*1.4,1.83,z,u,1.83,z,.065);
    De(slate,u,1.35,z,.078,1.05);
    De(white,u,1.97,z,.144,.22)
   }
  }
 });
 It(near,()=>{
  if(west||id==='sihwa'){
   const bed=west?regionalFlat(id):sihwaBed;
   for(let j=0;j<138;j++){
    const x=(j*31.376)%105-52,z=5+(j*17.412)%34,y=bed(x,z);
    ae(We,0x594337,x,y+.032,z,.14,.045,.11);
    ae(We,j%2?0xf2d7b1:0xe5b789,x+.27,y+.065,z,.12,.064,.18,0,j);
    if(j%6===0)for(let k=0;k<4;k++)ae(We,0x606a35,x+k*.22,y+.06,z+.35*Math.sin(k),.29,.12,.23)
   }
  }
  if(beach)for(let j=0;j<40;j++){
   const x=11+j*.52,z=6+.45*Math.sin(j*.33)+(j%2)*.26;
   ae(We,0xc89862,x,.018,z,.18,.035,.091,0,.12)
  }
  if(id==='masian'||id==='incheon'||id==='busan'||id==='sokcho'){
   const [x,z,y]={masian:[-46,9.53,1],incheon:[35,5,.9],busan:[26,1,0],sokcho:[34,1,0]}[id];
   for(let d of [-1,1]){
    const u=x+d*2.56;
    De(timber,u,y+.47,z,.088,.94);
    De(white,u,y+.97,z,.59,.12);
    for(let q of [-1,1])De(0xa56b42,u+q*.85,y+.29,z,.3,.57);
    De(white,u,y+1.36,z,.04,2.72);
    ha(d>0?red:0x368f97,u,y+2.84,z,.14,1.38,.65,8)
   }
  }
  if(id==='ganghwa'||id==='anmyeondo'||id==='daebudo'){
   for(let j=0;j<24;j++){
    const x=64+j*.81,z=-23+4*Math.sin(j*1.27);
    Rn(x,0,z,1.64+j%5*.32,true);
    for(let k=0;k<4;k++)it(SZ==='winter'?0xb69a63:0x859854,x,.03,z+1,x+.12*k,.72+.16*k,z+1.29,.045)
   }
  }
  if(id==='yeosu'||id==='ganghwa')for(let j=0;j<72;j++){
   const a=j*2.4,r=.43+.5*((j*13)%37)/37,g=id==='ganghwa';
   const x=g?-56+11.28*r*Math.cos(a):-51+16*r*Math.cos(a);
   const z=g?-2+8.73*r*Math.sin(a):18+15*r*Math.sin(a);
   if(g?Math.abs(x+56)<1.7:z>29||Math.hypot(x+46,z-24)<4.3)continue;
   const y=g?-2+12.3*Math.sqrt(1-r*r):dolsanGround(x,z);
   stone(x,y-.17,z,.45+j%5*.12,[0x67804c,0x526c48,0x797966,0x849153][j%4])
  }
  if(id==='mokpo'){
   // Compact yellow forklift beside the quayside crates.
   W(0xe3a432,17,.91,-2,2.57,1.19,1.45);
   for(let d of [-1,1]){
    for(let q of [-1,1])ae(Gt,0x343b45,17+d*.86,.43,-2+q*.71,.44,.32,.44,st/2);
    W(slate,15.66,1.48,-2+d*.53,.18,2.96,.16);
    W(slate,14.97,.16,-2+d*.53,1.53,.15,.12);
    W(slate,17.68,2.07,-2+d*.63,.12,1.17,.12)
   }
   W(0xf3b631,16.84,2.73,-2,2.18,.16,1.66);
   W(slate,17.23,1.82,-2,.19,.66,.87)
  }
  if(id==='mokpo')for(let j=0;j<12;j++){
   const x=12+j%4*1.2,y=.54+Math.floor(j/4)*.93;
   W(0xab734a,x,y,-2,1.16,.9,1.12);
   W(0xe8be82,x,y,-1.42,1.14,.14,.05)
  }
 });
 const diggers=[],digBed=west?regionalFlat(id):null;
 if(west){
  const bed=digBed;
  It(low,()=>{
   const skin=0xe3a87b,cols=[0x2b6cb0,0xf2f2f2,0xe8e3d8];
   [-12,-10,-7].forEach((x,j)=>{
    const z=20+Math.sin(x)*2,y=bed(x,z);
    const visitor=new ft;visitor.position.set(x,y,z);visitor.rotation.y=.6+j*.7;low.add(visitor);
    const body=new ft;visitor.add(body);
    It(visitor,()=>{for(let d of[-1,1]){De(0x33485b,d*.15,.44,0,.125,.73);W(0xfff4d8,d*.15,.09,.06,.26,.18,.44)}});
    It(body,()=>{ae(We,cols[j],0,1.06,0,.39,.49,.32);ae(We,skin,0,1.72,0,.32,.34,.32);ae(We,0x45322d,0,1.86,-.06,.34,.26,.32);if(j===2){De(0xf2c14e,0,2,0,.42,.14);W(0xf2c14e,0,1.97,.28,.55,.07,.5)}});
    const arms=[];
    for(let d of[-1,1]){const arm=new ft;body.add(arm);arm.position.set(.35*d,1.32,0);
     It(arm,()=>{De(cols[j],0,-.2,0,.119,.43);De(skin,0,-.53,0,.09,.31);ae(We,skin,0,-.72,0,.112,.123,.11);
      if(d===1){it(0x967252,0,-.68,0,0,-1.16,.29,.045);W(0x899099,0,-1.16,.33,.23,.05,.18)}});
     arms.push(arm)}
    De(0xe39342,x+.58,y+.25,z,.31,.45);
    diggers.push({visitor,body,arms,x,z,phase:j*2.3});
   });
  });
  low.userData.threshold=Math.max(-7,Math.min(...[-12,-10,-7].map(x=>bed(x,20+Math.sin(x)*2))))
 }
 const tx=id==='daebudo'?72:0;
 if(id==='daebudo'){
  It(root,()=>{De(white,tx,10,-27,.46,20)});
  wind.position.set(tx,20,-26.48);
  It(wind,()=>{for(let j=0;j<3;j++){
   let a=j*st*2/3;it(white,0,0,0,7*Math.cos(a),7*Math.sin(a),0,.24)
  }ae(We,red,0,0,0,.57,.57,.57)})
 }else{
  const [x,y,z]=({yeosu:[-46,10.7,24],sihwa:[-58,10,11],ganghwa:[-56,12,-2],masian:[-39,1,9],jebudo:[-29,5.5,-1],incheon:[35,.9,4],haeundae:[20,43,-24],sokcho:[-25,14,1],jeju:[-17,5.4,10],anmyeondo:[-52,11,4],mokpo:[37,.89,18],busan:[47,1,16]})[id]||[0,0,0];
  It(root,()=>De(slate,x,y+1.34,z,.046,2.68));
  wind.position.set(x,y+2.29,z);
  It(wind,()=>{W(red,.73,0,0,1.46,.7,.055);W(white,.55,0,0,.18,.71,.066)})
 }
 // Close-range rain beads share one instanced draw across storefronts.
 const drops=new ft;
 near.add(drops);
 It(drops,()=>{
  for(const [x,z,w] of root.userData.awnings||[]){
   for(let j=0;j<8;j++)ae(We,0xb8d8e4,x+w*(.12*j-.42),.84+(j*1.371)%1.52,z,.026,.12,.026)
  }
 });
 const spray=new ft;
 if(id==='sihwa'){
  root.add(spray);
  It(spray,()=>{for(let j=0;j<100;j++)ae(We,j%2?0xbfe3de:0xeffffa,25+j*.49,.035,1+(j*1.37)%3,.35,.078,.21)})
 }
 const haze=new ft;
 if(['jeju','anmyeondo','masian'].includes(id)){
  root.add(haze);
  It(haze,()=>{for(let j=0;j<3;j++)for(let k=0;k<4;k++){
   const x=(id==='jeju'?-20:35)+j*9+2;
   ae(We,0xced3cf,x+.28*k,5.12+k*.59,-35.52,.19+k*.057,.31,.22+k*.048)
  }})
 }
 frames.push((t,h)=>{
  drops.visible=!!weather().rain;
  if(drops.visible)drops.position.y=-((t*3.1)%.71);
  const breeze=Math.min(1,Math.abs(Number(weather().wind)||0)/12);
  haze.visible=SZ==='winter'&&!window.__wxRain;
  haze.position.set(Math.sin(t*1.3)*.14,.12+.11*Math.sin(t*2),0);
  if(id==='sihwa'){
   spray.visible=h>sihwaBed(47,2)+.1;
   spray.position.set(0,h,.45*Math.sin(3*t))
  }
  const cam=window.__mgCam;
  near.visible=!!cam&&innerWidth*cam.zoom/(cam.right-cam.left)>6.5;
  low.visible=west&&h<low.userData.threshold-.04;
  if(low.visible)for(const d of diggers){
   const dig=.5+.5*Math.sin(t*1.7+d.phase),lean=.18+.5*dig*dig;
   d.body.rotation.x=lean;d.body.position.z=-.55*lean;d.body.position.y=.18*lean;
   d.arms[1].rotation.x=-lean-.55-.45*Math.sin(t*3.4+d.phase);
   d.arms[0].rotation.x=-lean-.3-.2*Math.sin(t*3.4+d.phase+.6);
   const wx=d.x+1.1*Math.sin(t*.11+d.phase),wz=d.z+.8*Math.sin(t*.083+d.phase*1.7);
   d.visitor.position.set(wx,digBed(wx,wz)+.025*Math.abs(Math.sin(t*2.6+d.phase)),wz);
   d.visitor.rotation.y=.6+d.phase*.3+.35*Math.sin(t*.11+d.phase);
  }
  if(id==='daebudo')wind.rotation.z=t*(.49+breeze*.8);
  else wind.rotation.y=Math.sin(t*3)*(.24+.34*breeze)+Math.sin(t*6)*.09
 });
 Dl=seed
}

function coastLandmarks(region){
 const ivory=0xfff1cd,blue=0x29516a,glass=0x49aec3,red=0xe4533a,gold=0xffb843,wood=0x995337,leaf=0x498761,rock=0x847871;
 function site(x,z){let dy=0;
  const box=(c,u,y,v,w,h,d,rot=0)=>W(c,x+u,y+dy,z+v,w,h,d,0,rot),
   post=(c,u,y,v,r,h)=>De(c,x+u,y+dy,z+v,r,h),
   oval=(c,u,y,v,w,h,d)=>ae(xi,c,x+u,y,z+v,w,h,d),
   rod=(c,a,b,r=.08)=>it(c,x+a[0],a[1],z+a[2],x+b[0],b[1],z+b[2],r),
   sign=(s,y,v,w,c=blue)=>pa(s,x,y,z+v,w,.88,c),
   tree=(u,v,y=1)=>{post(wood,u,y+1,v,.18,2);oval(leaf,u,y+2,v,1.13,1.48,1.13)},
   base=(w=11,d=7,c=ivory)=>{box(rock,0,-3.6,0,w,8.6,d);box(c,0,.8,0,w+.2,.3,d+.2)},
   hill=(w,h,d)=>{oval(rock,0,-4,0,w,h+4,d);oval(leaf,0,-2,0,w*.94,h+2.3,d*.97)},
   light=(rise=0)=>{const oldY=dy;dy=rise;base(5,5,0xbeb8a8);ha(red,x,4+rise,z,1,1.62,6,16);post(red,0,7,0,1.6,.4);post(0xffeb9d,0,8,0,.87,1.8);ha(red,x,9+rise,z,.15,1.35,.91,16);post(red,0,9.8,0,.09,1.4);
    for(let j=0;j<12;j++){let a=j*Math.PI/6;post(red,1.39*Math.cos(a),7.55,1.39*Math.sin(a),.065,.91)}dy=oldY},
   hall=(n)=>{base(10,7);for(let j=0;j<n;j++){
    const y=1+j*3.25,w=7-j*.6;
    box(0x913a26,0,y+1.24,0,w,2.5,4);
    for(let u of [-.45,-.23,.23,.45])post(0x833b29,u*w,y+1.28,2.26,.12,2.56);
    if(j===0)for(let step=0;step<4;step++)box(0xaa9980,0,.82-step*.23,3.66+step*.44,3.35,.38,.5);
    if(j>0){
     box(wood,0,y+.69,2.6,w+.64,.13,.14);
     for(let p=-4;p<=4;p++)post(wood,p*w/8,y+.34,2.6,.052,.73)
    }
    for(let k=-2;k<=2;k++){box(0x29857a,k*w/5,y+1.28,2.04,w/6,1.97,.14);box(ivory,k*w/5,y+1.53,2.13,w/8,1.12,.06)}
    for(let k=0;k<6;k++)box(0x304459,0,y+2.55+k*.19,0,w+1.8-k*.53,.26,6-k*.96);
    for(let s of [-1,1])for(let v of [-2.8,2.8])rod(blue,[s*w*.45,y+2.57,v],[s*(w*.5+1),y+2.99,v],.17)
   }},
   port=()=>{base(13,2,0xd0bda2);for(let j=-1;j<=1;j++){
    let u=j*4;box(blue,u,-.7,3,2.6,1.6,4);box(ivory,u,.24,3,2.7,.42,4.1);
    box(j?red:glass,u,1,2.5,1.8,1.35,1.9);box(blue,u,1.23,3.49,1.45,.56,.1);post(wood,u,2.28,2,.08,3.2);box(gold,u+.5,3.6,2,1,.55,.1)
   }},
   museum=(s,c)=>{base(12,7);box(c,0,3.36,0,11,4.8,6);box(glass,0,3.56,3,10,3.6,.2);
    for(let j=-5;j<=5;j++)box(ivory,j,3.4,3.16,.15,4.7,.28);
    box(c,0,5.65,0,11.8,.55,6.8);box(blue,0,1.98,3.3,2,2,.45);sign(s,4.8,3.42,7,c)};
  return {box,post,oval,rod,sign,tree,base,hill,light,hall,port,museum}
 }
 switch(region){
 case 'anmyeondo':{
  site(-52,4).hall(3);site(2,12).port();break
 }
 case 'busan':site(47,16).port();break // Gwangan Bridge is already in the bay.
 case 'daebudo':{
  const {base,tree,oval,rod}=site(42,-3);base(15,9,0x95b955);
  for(let j=-3;j<=3;j++){tree(j*2,-3);for(let v of [1,3])oval(j%2?gold:red,j*2,.96,v,.89,.48,.58)}
  for(let u of [-2,2])for(let j=0;j<10;j++){let a=j*.31416;rod(ivory,[u,1+3*Math.sin(a),3*Math.cos(a)],[u,1+3*Math.sin(a+.315),3*Math.cos(a+.315)],.15)}break
 }
 case 'ganghwa':{
  const {hill,box,tree}=site(-56,-2);hill(12,10,9);
  for(let j=0;j<5;j++)box(0xa09a89,0,10+j*.44,0,5-j*.52,.5,4-j*.4);
  for(let u of [-7,-5,5,7])tree(u,4,-2+12.3*Math.sqrt(1-(u/11.28)**2-(4/8.73)**2)-.32);
  site(23,-2).hall(1);break
 }
 case 'haeundae':{
  const {museum,oval,post}=site(36,1);museum('SEA LIFE',0x10579a);
  oval(glass,0,5.9,0,4,1.95,2.6);
  for(let u of [-4,4])post(gold,u,6.1,0,.55,1);break
 }
 case 'incheon':{
  const {box,post,rod}=site(35,5);
  box(wood,0,.51,0,14,.4,3);
  for(let u=-6;u<=6;u+=2){post(blue,u,-2,1, .13,7.5);post(blue,u,-2,-1,.13,7.5);box(ivory,u,.82,0,1.9,.12,3)}
  for(let u of [-5,5]){post(blue,u,2.83,0,.13,4.2);post(gold,u,5,0,.44,.66)}
  for(let u=-5;u<5;u++)rod(red,[u,4+u*u*.04,0],[u+1,4+(u+1)**2*.04,0],.13);
  const m=site(-60,1);m.museum('한국이민사박물관',0x915241);m.box(ivory,-3,6.5,0,5,1.6,5);break
 }
 case 'jebudo':{
  const {box,post,rod}=site(-18,12);
  for(let j=-7;j<=7;j++){let v=2*Math.sin(j*.45);box(wood,j*1.5,1,v,1.87,.35,2.4,-.5*Math.cos(j*.45));for(let s of [-1,1]){post(wood,j*1.5,-2,v+s,.11,8);if(j<7)rod(ivory,[j*1.5,2,v+s],[(j+1)*1.5,2,2*Math.sin((j+1)*.45)+s])}}
  const m=site(-29,-1);m.base(11,6);
  for(let j=0;j<6;j++){let u=(j%3-1)*3.3,y=j<3?2.1:4.36;m.box([ivory,gold,red,glass,ivory,ivory][j],u,y,0,3.24,2.2,5);m.box(blue,u,y,2.52,2.66,1.76,.1)}
  m.sign('ART PARK',3.2,2.7,5);break
 }
 case 'jeju':{
  const {box,rod,post}=site(-10,10);
  for(let u of [-7,7])for(let v of [-1,1])post(red,u,-.6,v,.18,12);
  for(let j=-7;j<=7;j++){box(wood,j,1,0,.97,.3,2.3);for(let v of [-1,1]){let y=2.4+j*j*.06;post(ivory,j,(1+y)/2,v,.054,y-1);if(j<7)rod(red,[j,y,v],[j+1,2.4+(j+1)**2*.06,v],.11)}}
  const m=site(46,-1);m.base(12,8,0x92b85b);
  for(let u of [-5,-3,0,3,5])m.tree(u,-2);
  for(let [u,v] of [[-1,1],[1,1],[0,-.5]])m.oval(0x433931,u,.98,v,.72,.13,.59);break
 }
 case 'masian':{
  const m=site(-46,7);m.base(15,7,0xebc885);
  for(let u of [-5,0,5]){m.box(ivory,u,2,0,3.2,2.2,3);m.box(glass,u,2,1.55,2,1.6,.1);ha(u?red:blue,-46+u,3.7,7,.1,2.6,1.45,4)}
  site(34,13).port();break
 }
 case 'mokpo':{
  const m=site(37,15);
  for(let s of [-1,1]){let h=s<0?5:3.5;m.oval(0xa17651,s*2,-2,0,2,h+2,2);m.oval(0x6d5945,s*2,h,0,2.46,1.14,2.2)}
  m.box(wood,0,.78,3,13,.34,1.7);for(let u=-6;u<=6;u+=2)m.post(wood,u,-2,3,.12,7);
  const a=site(-44,0);a.museum('수중유산박물관',0x396374);a.oval(ivory,0,5.8,0,5.8,2,3);a.post(wood,0,8,0,.12,3);a.box(red,1,9,0,2,.72,.1);break
 }
 case 'sokcho':{
  const m=site(-25,1);m.base(6,5);m.post(blue,0,6,0,.9,11);
  for(let j=0;j<21;j++)m.box(ivory,0,1.3+j*.48,0,3,.3,1.46,j*.24);
  m.post(glass,0,12,0,2.4,2);m.post(ivory,0,13,0,2.7,.43);m.post(red,0,14,0,.12,2);
  const a=site(49,2);a.oval(leaf,0,-1,0,10,3,5.7);a.oval(0x409cb6,0,1.73,0,8,.41,4);a.oval(rock,-5,2,1,1.7,2,1.55);
  for(let u of [-5,-2,1,4])a.tree(u,-3,1);break
 }
 case 'yeosu':{
  const m=site(-46,24);
  m.post(rock,0,5.35,0,3.5,1.8);
  m.post(wood,0,6.35,0,3.4,.35);
  for(let u of [-1.65,1.65])for(let v of [-1.65,1.65])m.post(ivory,u,8,v,.14,3);
  ha(blue,-46,9.96,24,.15,3.55,1.5,8);
  site(45,14).light(6);break
 }
 case 'sihwa':{
  const m=site(26,-11);m.museum('시화조력문화관',0x287991);m.post(glass,0,6,0,3,1.4);m.post(ivory,0,6.8,0,3.3,.31);
  site(-58,11).light();break
 }
 }
}
function regionalRim(id){
 // Keep a private sequence so the new formations do not move existing scenery.
 let seed=479;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const ledge=(cx,width,reach,color,height=1)=>{
  for(let j=0;j<Math.ceil(width*1.2);j++){
   const t=(j+.5)/Math.ceil(width*1.2),x=cx+width*(2*t-1);
   const dist=reach*Math.sin(t*st)**.8*(.85+.15*Math.cos(1.2*x));
   for(let z=1;z<dist+1;z+=2.5){
    const h=height*(1-z/(dist+1))-.22-rand()*.78;
    ae(sn,color,x,h-1.68,z,1.95+rand(),2+rand()*.8,2.46,rand()*.45,rand()*3,rand()*.32);
    ae(sn,0x616367,x,-4.89,z,2.57,4.13,2.65,.11,rand(),.17)
   }
  }
 };
 for(const sign of [-1,1]){
  const edge=sign*(98+id.length);
  ledge(edge,19,18+id.length,id==='jeju'?0x3d4345:0x756e61,2);
  for(let b=0;b<9;b++){
   const x=sign*(103+9*b),z=-25-rand()*18;
   ae(xi,b%2?0x6a8864:0x588065,x,-4,z,16,14+rand()*14,22);
   for(let j=0;j<6;j++)Rn(x+rand()*10-5,0,-2-rand()*9,1.5+rand(),true)
  }
 }
 if(id==='jeju'){
  for(let [x,w,z] of [[-71,24,21],[-27,12,13],[18,9,10],[55,22,26],[89,12,15]])ledge(x,w,z,0x34383d,1.63)
 }
 if(id==='yeosu'){
  ledge(-49,23,27,0x656451,2.1);ledge(54,21,23,0x656a51,2.4);
  ledge(18,10,6,0x7d7365,.45)
 }
 if(id==='mokpo'){
  ledge(-57,21,22,0x786858,2.68);
  for(let x of [34,42,50]){
   for(let z of [4,10]){
    W(x===42?0x41868b:0x9f5a43,x,1.31,z,6.8,2.3,3.4);
    for(let j=-3;j<=3;j++)W(0xc4b692,x+j,1.31,z+1.73,.12,2.26,.11)
   }
  }
  for(let x of [48,58,67])De(0x54657a,x,1,28,.28,1.72);
  De(0xb24a39,69,2.63,26,1.26,5.25);
  De(ie,69,5.47,26,1.54,.45);litBox(1,0xffcf88,69,6,26,1.6,1.1,1.6);
  for(const [x,z,w,d] of [[45,8,32,16],[68,15,14,30],[54,28,16,4],[-34,4,10,8]]){
   W(0x737d81,x,-4,z,w,8,d);W(0xc7c2ae,x,.05,z,w+.2,.16,d+.3);
   for(let j=0;j<w;j+=3)W(j%2?0x262b31:0xe9a33c,x-w/2+j+1.35,.21,z+d/2,2.74,.22,.33)
  }
 }
 if(id==='incheon'){
  ledge(-77,20,14,0x716c69);ledge(74,24,17,0x77797b);
  for(const [x,r] of [[-55,7.4],[45,9]]){
   De(0x777f83,x,-4,0,r,8,32);De(0xd5b892,x,.09,0,r+.1,.2,32);
   for(let j=0;j<=20;j++){
    const a=j*st/20,b=(j+1)*st/20;
    De(0x596371,x+r*Math.cos(a),.74,r*Math.sin(a),.073,1.19);
    if(j<20)it(0xf4f1de,x+r*Math.cos(a),1.3,r*Math.sin(a),x+r*Math.cos(b),1.3,r*Math.sin(b),.074)
   }
  }
 }
 if(id==='busan')ledge(83,15,22,0x786e62);
 if(id==='haeundae')ledge(-36,12,20,0x786b5c);
 if(id==='sokcho')ledge(33,13,24,0x785f53,1.8);
 if(id==='masian')ledge(-66,13,16,0x645f58);
 if(id==='daebudo')ledge(-51,8,18,0x746b5c);
 if(id==='jebudo')ledge(-61,13,14,0x8c6952);
 if(id==='anmyeondo')ledge(65,14,16,0x756858);
 if(id==='ganghwa')ledge(69,17,20,0x776453,2)
}

function y2(i){let e=i.id!=="sokcho";sandArc(i.id);for(let t=0;t<600;t++){let n=J()*162-81,r=J()*10;ae(sn,xt([11836010,13742462,16242338]),n,-r/1.35+.03,regionalBeach(i.id,n)+r,.04+J()*.15,.041,.09)}for(let t=-11;t<=11;t++){let n=t*6.72;if(!(Math.abs(t)%4===0||Math.abs(t)<2||[-5,2,10].includes(t)||i.id==="haeundae"&&t<=-3||!e&&t%2)){$f(n,2.29);for(let r of[-1,1]){W(xt([ie,4169658,16750417]),n+r*1.59,.209,3.41,1,.16,1.88),W(ie,n+r*1.59,.506,2.22,1,.15,.94,.67);for(let s of[-1,1])W(mi,n+r*1.59,.1,3.45+s*.51,.78,.19,.14)}J()>.29&&vn(n+.46,.04,4.5,1,.5)}}for(let t=0;t<3;t++){let n=t*49-33;if(!(i.id==="haeundae"&&t===0)){for(let r of[-1,1])for(let s of[-1,1])W(ie,n+r*1.51,1.49,2.91+s*1.51,.18,2.99,.18);W(ie,n,2.73,2.91,4.83,.36,4.91),W(e?2788054:yt,n,3.78,2.9,3.35,2.21,3.32),W(jt,n,4.39,2.92,3.47,.93,3.39),W(ie,n,4.97,2.91,4.23,.23,4.23),pa("\uD574\uBCC0 \uAD6C\uC870\uB300",n,3.37,4.59,3.23,.83,"#e6452b");for(let r=0;r<8;r++)W(ie,n+2.78-r*.22,r*.34,4.26,1.32,.1,.58);jn(yt,n-1.6,1.66,4.57,.53,.151),De(ht,n+1.48,5.94,2.97,.051,2.37),W(Ct,n+1.98,6.77,2.97,1,.68,.08)}}if(!e){for(let t=0;t<94;t++){let n=22+J()*23,r=7+J()*26;ae(sn,xt([8222577,6709077,8749175]),n,-3.14-J()*5,r,2.66,4,2.36,J(),J())}De(9012089,24,-4,17,4.3,8.29),jf(24,17,ie)}}function v2(i,e){De(10052412,i,3.13,e,.245,6.26);for(let t=0;t<12;t++){let n=t*2.4,r=Math.sin(n),s=Math.cos(n),a=6.36+t%3*.28;for(let o=0;o<4;o++){let c=.47+o*.83;ae(xi,[3572295,5282880,7515450][t%3],i+c*r,a+.54*Math.sin(c)-.13*c,e+c*s,.48,.124,.74,(c-1.23)*.64,n,0)}}}function M2(){for(let i=0;i<3;i++){let e=-25+i*3.94;W([yt,1551530,Ct][i],e,1.17,-23.6,3.71,2.34,3.17),W(jt,e,1.7,-21.94,3.14,1.19,.15),W(ie,e,1.045,-21.82,3.48,.13,.69);for(let t=0;t<6;t++)W(t%2?ie:[yt,1551530,Ct][i],e-1.575+t*.63,2.46,-23.2,.63,.21,4.38,.096);pa(["\uCE04\uB7EC\uC2A4","\uB9E4\uD45C\uC18C","\uC19C\uC0AC\uD0D5"][i],e,3.18,-21.88,3.41,1.13,"#1c5588");for(let t=0;t<3;t++)vn(e-1+t,0,-20+J(),1,J())}for(let i=0;i<4;i++){let e=-30+i*5.4;Rn(e,0,-31.26,2.22+J()*.4),i<2&&$f(e,-26.4)}}// Shared instanced umbrellas for the promenade crowds and the long-distance walkers.
function rainGrip(position,rotation,axis,limb,scale,dir){
 const fore=limb===3;
 position.x=(fore?.262:.069)*scale*dir;
 position.y=(fore?1.016:1.124)*scale;
 rotation.setFromAxisAngle(axis,(fore?1.976:.37)*dir)
}
function rainShelter(parent,frames,people){
 if(!people.length)return;
 const colors=[0xf8ad34,0x19a6a1,0xd94d52,0x4771bb,0xf4dca0,0x895ca7,0xef8265];
 const batch=new ft;batch.name='rain-umbrellas';batch.visible=false;parent.add(batch);
 const shaft=0x374359;
 It(batch,()=>{
  people.forEach(({s,dir=1},index)=>{
   const color=colors[(index*5+3)%colors.length];
   De(shaft,.39*dir*s,1.74*s,.29*s,.024*s,1.45*s);
   De(0x8a5532,.39*dir*s,1.09*s,.29*s,.055*s,.24*s);
   it(shaft,.39*dir*s,1.99*s,.29*s,.12*dir*s,2.48*s,.04*s,.028*s);
   const x=.12*dir*s,z=.04*s;
   ha(color,x,2.217*s,z,.54*s,.932*s,.268*s,8);
   ha(color,x,2.425*s,z,.055*s,.542*s,.155*s,8);
   De(0xffefd4,x,2.085*s,z,.937*s,.044*s,8);
   De(shaft,x,2.538*s,z,.045*s,.116*s)
  })
 });
 const local=new et,world=new et;
 const meshes=batch.children.map(mesh=>{
  mesh.frustumCulled=false;mesh.castShadow=false;
  mesh.instanceMatrix.setUsage(pi);
  return {mesh,base:mesh.instanceMatrix.array.slice(),stride:mesh.count/people.length}
 });
 frames.push(()=>{
  batch.visible=!!window.__wxRain;
  if(!batch.visible)return;
  for(const {mesh,base,stride} of meshes){
   for(let j=0;j<people.length;j++){
    const p=people[j];
    if(p.walker)p.pose.makeTranslation(p.walker.position.x,p.walker.position.y,p.walker.position.z);
    for(let k=j*stride;k<(j+1)*stride;k++){
     local.fromArray(base,k*16);mesh.setMatrixAt(k,world.multiplyMatrices(p.pose,local))
    }
   }
   mesh.instanceMatrix.needsUpdate=true
  }
 })
}

function S2(i,e,rg){let t=Nl;Nl=[];if(rg==="incheon")t=t.filter(f=>!(f.x<-35&&f.x>-68&&f.z<-15));if(rg==="jebudo")t=t.filter(f=>!(f.x>3.5&&f.x<12.5&&f.z>-7));
// Keep crowd paths clear of ride/building footprints (wheel base, carousel, viking platform, museum, Sokcho Eye platform/sign, LCT base).
// A person whose walking segment crosses a footprint steps seaward to the clear lane in front of it instead of standing embedded in it.
const zones={incheon:[[-11,-21.9,6.9],[28,-23,6.7],[11,-23,9.8,5.3],[-52,-21,16.5,7]],sokcho:[[0,-8,14.7,5.7],[0,-2.79,9.4,.8],[-45,19,5.2]],haeundae:[[20,-20,16.2,4.2]]}[rg]||[];
if(zones.length)t=t.filter(f=>{
 const range=f.z===20?0:f.z>0?.62:f.z<-19&&f.z>=-20?.24:f.z<-15?2.4:6.5;
 for(let k=0;k<6;k++){
  const hit=zones.find(([cx,cz,w,d])=>{
   const x1=f.x-range,x2=f.x+range;
   return d===undefined?Math.hypot(Math.max(x1,Math.min(x2,cx))-cx,f.z-cz)<w+.45:Math.abs(f.z-cz)<d+.45&&x2>cx-w-.45&&x1<cx+w+.45;
  });
  if(!hit)return true;
  if(range<1)return false;
  f.z=hit[1]+(hit[3]===undefined?hit[2]:hit[3])+.95;
  if(f.z>2)return false;
 }
 return true;
});let n=new ft;n.name="coastal-crowd",i.add(n);let r=new Map;It(n,()=>{for(let f of t){vn(0,0,0,1,0,f.s);for(let[d,h]of Oi){r.has(d)||r.set(d,[]);let x=r.get(d);for(let g=0;x.length<h.length;g++)x.push([f,g])}}});let s=new et,a=new Ht,o=new _t,c=new _t,l=new _t(0,0,1),u=[];for(let f of n.children)f.frustumCulled=!1,f.instanceMatrix.setUsage(pi),r.get(f.geometry).forEach(([d,h],x)=>{f.getMatrixAt(x,s),s.decompose(o,a,c);let g=f.geometry===Ol?1:f.geometry===Gt&&h<6?[0,2,3][h%3]:4;u.push({person:d,mesh:f,index:x,limb:g,side:(g===1?h:h>=3)?1:-1,base:o.clone(),size:c.clone()})});window.__mgCrowd=t;t.forEach((f,d)=>{f.period=13+d%11,f.role=(d+rg.length)%6,f.pose=new et,f.range=f.z===20?0:f.z>0?.62:f.z<-19&&f.z>=-20?.24:f.z<-15?2.4:3.5+d%4,f.speed=.64+.085*(d%6)}),e.push(f=>{for(let d of t)setGesture(d,f);for(let{person:d,mesh:h,index:x,limb:g,side:m,base:p,size:S}of u){o.copy(p);let _=m*(g<2?d.step:-d.arm);g<4&&(o.x+=d.s*_*[.13,.26,.09,.205][g]),g===1&&(o.y+=Math.max(0,d.lift*m)*.09),g===4&&p.y>1.4&&(o.x+=.04*d.arm),a.setFromAxisAngle(l,(g===1||g===4?0:_*.36)+gestureLimb(d,g,m,p,o,f)),window.__wxRain&&m>0&&(g===2||g===3)&&rainGrip(o,a,l,g,d.s,1),h.setMatrixAt(x,s.compose(o,a,S).premultiply(d.pose))}for(let d of n.children)d.instanceMatrix.needsUpdate=!0});rainShelter(i,e,t)}function b2(i,e,rg){coastDetails(i,e,rg);littleStories(i,e,rg);S2(i,e,rg);const walkers=[],axis=new _t(0,0,1);for(let t=0;t<10;t++){let n=t%2?1:-1,r=.91+J()*.16,s=n>0?-2.98:-2.33,a=t*13-62,o=.72+J()*.38,c=new ft;i.add(c),(window.__mgWalkers=window.__mgWalkers||[]).push(c),walkers.push({walker:c,dir:n,s:r,pose:new et}),It(c,()=>vn(0,0,0,n,0,r));let l=c.children.find(m=>m.geometry===Gt),u=c.children.find(m=>m.geometry===Ol),f=new _t,d=new Ht,h=new _t,x=new et,g=[];for(let[m,p,S,_]of[[l,0,-1,0],[l,3,1,0],[u,0,-1,1],[u,1,1,1],[l,1,1,2],[l,4,-1,2],[l,2,1,3],[l,5,-1,3]])m.getMatrixAt(p,x),x.decompose(f,d,h),g.push({obj:m,index:p,k:S,move:_,base:f.clone(),size:h.clone()});e.push(m=>{let p=m*o*5.7+t,wx=n*((a+75+m*o)%150-75);if(rg==="jebudo"){let lo=t%2?13:-75,hi=t%2?75:3.2,len=hi-lo,q=((a+m*o)%len+len)%len;wx=n>0?lo+q:hi-q}let wz=s;if(rg==="sokcho"&&s<-2.6)wz=s+1.25*Math.max(0,1-Math.abs(wx)/11);c.position.set(wx,Math.abs(Math.cos(p))*.045,wz);for(let{obj:S,index:_,k:y,move:T,base:A,size:E}of g){let R=Math.sin(p)*y*n;f.copy(A),f.x+=R*[.13,.265,.089,.211][T]*r,T===1&&(f.y+=Math.max(0,Math.cos(p)*y)*.097),d.setFromAxisAngle(axis,T===1?0:R*.365),window.__wxRain&&y>0&&T>=2&&rainGrip(f,d,axis,T,r,n),S.setMatrixAt(_,x.compose(f,d,E)),S.instanceMatrix.needsUpdate=!0}})}rainShelter(i,e,walkers)}function Ph(i,e,t,n){let r=t.id==="sokcho",s=["busan","haeundae"].includes(t.id),a=r?-23:-10.8;W(6449777,0,-.056,a,170,.12,8.65);for(let h=-78;h<79;h+=5)W(Ct,h,.021,a,2.94,.026,.123);for(let h of[-1,1]){W(ie,0,.022,a+h*3.86,168,.025,.1),W(15592157,0,.036,a+h*4.35,168,.17,.3);let x=h*73;W(3160131,x+h*5,2,a,12,4.9,10),W(1122089,x-1.35*h,1.98,a,.22,4.02,8.5);for(let g of[-1,1])W(12171690,x-1.56*h,2,a+g*4.73,.95,4.55,.91);W(12171690,x-h*1.59,4.44,a,1.12,1.04,10.48);for(let g=0;g<13;g++)ae(sn,xt(SZ==="winter"?[0xcfd8cc,0xbccabd,0xdde6da]:[5470790,6787659,7641422]),x+h*(9+J()*15),0,a+J()*21-10,10,7+J()*12,12,J()*.3,J());for(let g=0;g<15;g++)Rn(x+h*(3+J()*14),6+J()*5,a+J()*16-8,2.45,!0)}for(let h=-60;h<68;h+=31){for(let x=0;x<10;x++)W(ie,h,.033,a-3.74+x*.83,3.14,.019,.42);for(let x of[-1,1])W(ie,h+x*2.64,.026,a+x*2.2,.29,.024,3.6)}let o=32,c=156,l=c/o,u=h=>((h+78)%c+c)%c-78;
if(t.id==="jebudo"){
// 제부도: 바닷길 입구 횡단보도 보행 신호(20초 주기 중 7초) 동안 차량 정지 + 앞차 간격 유지 + 바닷길 합류 차량 양보
globalThis.__jb={west:[],east:[],ped:false,merging:false,turnEast:[],turnWest:[],turnCs:[null,null]};
let lanes={};
for(let h of[-1,1]){lanes[h]=[];for(let x=0;x<10;x++){let g=new ft;i.add(g);It(g,()=>Zf(0,0,.89+J()*.15));g.rotation.y=h>0?0:st;lanes[h].push({g,p:u(x*c/10-34.125),v:l})}}
// 횡단보도 건너는 사람들 (신호에 맞춰 왕복)
let peds=[];
for(let k=0;k<3;k++){let pg=new ft;i.add(pg);It(pg,()=>vn(0,0,0,1,0,.92+k*.05));peds.push({pg,x:1.1+k*.9,off:k*.45})}
// 보행 신호등
W(0x3a424c,4.35,1.5,-15.6,.16,3,.16);W(0x22282f,4.35,3.15,-15.6,.62,.95,.34);
let pedRed=new ft;i.add(pedRed);It(pedRed,()=>{ae(We,0xff2a1a,4.35,3.38,-15.4,.15,.15,.15)});
let pedGreen=new ft;i.add(pedGreen);It(pedGreen,()=>{ae(We,0x2eff7a,4.35,2.92,-15.4,.15,.15,.15)});
let lastT=null;
e.push(m=>{let dt=lastT==null?0:Math.min(.05,Math.max(0,m-lastT));lastT=m;
let phase=m%20,ped=phase<5.5;globalThis.__jb.ped=ped;
pedRed.visible=!ped;pedGreen.visible=ped;
let dir=Math.floor(m/20)%2?1:-1; // -1: 남->북(바닷길 쪽), 1: 북->남
for(let pd of peds){let q=Math.min(1,Math.max(0,(phase-.6-pd.off)/3.9));q=q*q*(3-2*q);
let zFrom=dir<0?-16.3:-5.9,zTo=dir<0?-5.9:-16.3;
let walking=q>0&&q<1;
pd.pg.position.set(pd.x,walking?Math.abs(Math.sin(m*7+pd.off*9))*.07:0,zFrom+(zTo-zFrom)*q);
pd.pg.rotation.y=dir<0?-st/2:st/2}
for(let h of[-1,1]){let arr=lanes[h].slice().sort((A,B)=>B.p-A.p);
for(let idx=0;idx<arr.length;idx++){let car=arr[idx],ahead=arr[idx-1],target=l;
let stopP=h>0?-2.4:-5.8; // 횡단보도 정지선 (p: 진행 방향 좌표)
if(ped){let d=stopP-car.p;if(d>0&&d<15)target=Math.min(target,Math.max(0,d*.5))}
/* 합류 양보는 바닷길 차량만 (서로 양보하면 교착) */
let gap=ahead?ahead.p-car.p:(arr[arr.length-1].p+156)-car.p,tpAhead=null;for(let tp of (h>0?globalThis.__jb.turnEast:globalThis.__jb.turnWest)||[]){let tg=tp-car.p;if(tg>0&&tg<gap){gap=tg;tpAhead=tp}}
if(gap<7.5)target=Math.min(target,Math.max(0,(gap-5.2)*2.2));
car.v+=(target-car.v)*Math.min(1,dt*(target>car.v?3.2:2.4));
let prevP=car.p;car.p+=car.v*dt;
// 앞차·회전 차량과 겹치지 않게 클램프 (뒤로 끌지는 않음)
if(ahead&&prevP<=ahead.p-5.4+.01&&car.p>ahead.p-5.4){car.p=ahead.p-5.4;car.v=Math.min(car.v,ahead.v)}
if(tpAhead!=null&&prevP<=tpAhead-5.4+.01&&car.p>tpAhead-5.4){car.p=tpAhead-5.4;car.v=Math.min(car.v,3)}
if(ped&&car.p>stopP&&car.p<stopP+1.2&&target<.6)car.p=stopP;
if(car.p>78)car.p-=156;
car.g.position.set(h*car.p,0,a+h*2)}}
globalThis.__jb.west=lanes[-1].map(c2=>-c2.p);globalThis.__jb.east=lanes[1].map(c2=>c2.p);
});
}else for(let h of[-1,1])for(let x=0;x<10;x++){if(s&&(x===0||x===1||x===9))continue;let g=new ft;i.add(g),It(g,()=>Zf(0,0,.89+J()*.15)),g.rotation.y=h>0?0:st,e.push(m=>g.position.set(h*u(l*(m-7)+x*c/10),0,a+h*2))}if(s){let h=new ft;i.add(h),It(h,()=>{Zf(0,0,.92),W(Ct,0,1.96,0,.52,.23,.97)}),e.push(x=>{let g=(x-7+16+o)%o-16,m=Math.min(1,Math.max(0,g/1.65))*st,p=g<0?g*l:g<1.65?2*Math.sin(m):-(g-1.65)*l*1.14;h.position.set(p,0,a+2*Math.cos(m)),h.rotation.y=m,h.visible=p>-77})}let f=[],d={busan:["\uAD11\uC548\uB300\uAD50 \uBD88 \uCF1C\uC84C\uB098?","\uBC14\uB2E4 \uD568 \uBD10\uB77C, \uC9C1\uC774\uB124!","\uBC24 9\uC2DC \uB418\uBA74 \uAD11\uC548\uB300\uAD50 \uBD88\uAF43\uB180\uC774 \uD55C\uB2E4 \uC544\uC774\uAC00!"],haeundae:["\uD574\uC6B4\uB300 \uBC14\uB78C \uC2DC\uC6D0\uD558\uC774 \uC88B\uB124!","\uC800\uAE30 \uC5D8\uC2DC\uD2F0 \uBCF4\uC774\uB098?"],incheon:["\uBC14\uC774\uD0B9 \uD55C \uBC88 \uB354 \uD0C8\uAE4C?","\uC800\uAE30 \uBC14\uB2E4\uC5F4\uCC28 \uC9C0\uB098\uAC04\uB2E4!"],masian:["\uBB3C\uB54C\uAC00 \uBC14\uB00C\uACE0 \uC788\uB124\uC694.","\uBB3C\uB54C\uBD80\uD130 \uD655\uC778\uD574\uC694."],daebudo:["\uAC2F\uBC8C \uC5F4\uB9AC\uBA74 \uD574\uB8E8\uC9C8 \uAC00\uC694!","\uAD6C\uBD09\uB3C4 \uB178\uC744 \uBCF4\uB7EC \uAC00\uC694.","\uD0C4\uB3C4\uD56D \uD48D\uB825\uBC1C\uC804\uAE30 \uB3CC\uC544\uAC04\uB2E4!","\uB300\uBD80\uD3EC\uB3C4 \uC0AC \uAC00\uC694!"],jebudo:["\uBC14\uB2F7\uAE38 \uC5F4\uB838\uB294\uC9C0 \uD655\uC778\uD574\uC694!","\uBB3C \uB4E4\uC5B4\uC624\uAE30 \uC804\uC5D0 \uB098\uAC00\uC694.","\uCF00\uC774\uBE14\uCE74 \uD0C0\uACE0 \uAC74\uB108\uAC00\uC694!","\uB9E4\uBC14\uC704 \uCABD \uB178\uC744\uC774 \uC608\uBED0\uC694."],anmyeondo:["\uD560\uBBF8\xb7\uD560\uC544\uBE44\uBC14\uC704 \uC0AC\uC774\uB85C \uD574 \uC838\uC694!","\uAF43\uC9C0 \uAC2F\uBC8C \uC5F4\uB9AC\uBA74 \uD574\uB8E8\uC9C8 \uAC00\uC694!","\uB300\uD558\uAD6C\uC774 \uBA39\uC73C\uB7EC \uAC00\uC694!","\uC194\uC232 \uC0B0\uCC45\uD558\uAE30 \uC88B\uC544\uC694."],ganghwa:["\uB3D9\uB9C9 \uAC2F\uBC8C\uCCB4\uD5D8 \uD558\uB7EC \uAC00\uC694!","\uBD84\uC624\uB9AC\uB3C8\uB300\uC5D0\uC11C \uB178\uC744 \uBD10\uC694.","\uC7A5\uD654 \uBE4C\uB824 \uC2E0\uACE0 \uB4E4\uC5B4\uAC00\uC694!","\uAC15\uD654 \uC21C\uBB34\uAE40\uCE58 \uC0AC \uAC00\uC694!"],sokcho:["\uBC14\uB2E4 \uBCF4\uB7EC \uC654\uB4DC\uB798\uC694?","\uC18D\uCD08\uC544\uC774 \uD0C0\uB7EC \uAC00\uC694!"],mokpo:["\uBC30\uB4E4\uC774 \uC639\uAE30\uC885\uAE30 \uBAA8\uC600\uB124\uC789.","\uB300\uAC8C\uAC00 \uC606\uC73C\uB85C \uAC78\uC5B4\uAC00\uB124\uC789."],jeju:["\uD63C\uC800 \uC635\uC11C\uC608!","\uBC14\uB2F9\uC774 \uCC38 \uACF1\uC218\uB2E4."],yeosu:["\uB3CC\uC0B0\uB300\uAD50\uAC00 \uBCF4\uC778\uB2F9\uAED8.","\uB3CC\uBB38\uC5B4\uAC00 \uAC00\uB054 \uB5A0\uC62C\uB77C\uC694!"]};for(let h=0;h<2;h++){let x=new ft;i.add(x),It(x,()=>vn(0,0,0,h?-1:1,.28,1.1)),f.push(x)}e.push(h=>{let x=h%o,g=s&&x>7&&x<9.7;f.forEach((S,_)=>{let y=g?Math.min(1,(x-7)*4,(9.7-x)*1.5):0;S.position.set((_?1:-1)*(1.3+.59*y+.17*Math.sin(h+_)),y*Math.max(0,Math.sin((x-7)*10))*.36,a+5.14+y*.64),S.rotation.z=(_?-1:1)*y*.19+.045*Math.sin(h*2+_),S.rotation.y=.32*Math.sin(h*1.3+_)});let m=x>20?1:0,p=g&&x<8.9?"\uC5B4\uC774\uCFE0\uC57C! \uC640 \uC774\uB77C\uB178?":x>16&&x<18.25?d[t.id][Math.floor(h/o)%2]:"";n(p,f[m].position)})}function w2(i,e,t,n){let r=i.id,s=r==="incheon",a=r==="jeju",o=r==="sokcho",c=r==="busan",l=r==="haeundae",u=["masian","daebudo","jebudo","anmyeondo","ganghwa"].includes(r);W(a?10003830:u?12107396:13813422,0,-6,-70,360,12,140),Ph(e,t,i,n);for(let f=-96;f<=96;f+=12)if(!(o&&Math.abs(f)<16)&&!(s&&f===-24)){Ah(f,-5.9),Eh(f+1.6,-1.97),a||l?v2(f+4,-5):o||Rn(f+4,0,-5.06,1.49+J()*.6),u||W(11972251,f+4,.16,-5.01,3.67,.33,1.79);for(let d=0;d<7;d++)ae(sn,xt([6858561,5083706,9025081]),f+2.55+d*.49,.62,-5,.58,.56,.65);f%24===0&&s&&$f(f-3.3,-3.22)}for(let f=0;f<(u?12:48);f++)vn(J()*132-66,0,-.78-J()*3.24,xt([-1,1]),J(),.92+J()*.17);for(let f=0;f<21;f++)vn(J()*120-60,0,(o?-28:-16)-J()*1.73,1,J());for(let f=-66,d=0;f<62;d++){let h=7+J()*5;if(s&&f<35&&f+h>-68){f=35;continue}if(l&&f<40&&f+h>3){f=40;continue}if(!(f>30&&f<75)&&d%5!==1&&!o&&(!a||d%2)&&(!u||d%3===1))Ch(f+h/2,-18.85-J()*1.7,h,a||u?1:1+Math.floor(J()*3),d,i.city);else for(let x=0;x<6;x++)Rn(f+J()*h,0,(o?-10:-21)-J()*5,1.65+J()*1.74,o);f+=h+1.25}for(let f=0;f<150;f++){let d=J()*196-98,h=-36-J()*37;Rn(d,Math.max(0,(-h-42)*.26),h,2.35+J()*2.74,J()<.48)}for(let f=-8;f<=8;f++){let d=12+J()*15;ae(xi,a?5473876:5407067,f*17,-7,-66,24,d,23);for(let h=0;h<12;h++)Rn(f*17+J()*12,-8+d*.85,-58+J()*6,1.8+J()*2,!0)}s&&R2(e,t),o&&I2(e,t),(c||l)&&A2(l,t),a&&E2(),u&&L2(e,t,r)}function T2(i,e,t,n){let s=n-8;for(let a of[-1,1]){let o=new ft;o.name=a>0?"gwangan-east":"gwangan-west",o.position.set(e,6.335,t+a*1.13),o.rotation.y=a>0?0:st,da.add(o);let c=a>0?14:12,l=s/c,u=a>0?6.25:5.48,f=Array.from({length:c},(g,m)=>({start:(m+.5)*l+(J()-.5)*l*.38,phase:J()*Yt,rate:.32+J()*.22,size:.64+J()*.14}));It(o,()=>f.forEach(({size:g},m)=>Zf(m*l,0,g)));let d=o.children.map(g=>{let m=g.instanceMatrix.setUsage(pi),p=new Uint8Array(g.count),S=new Float32Array(g.count);for(let _=0;_<g.count;_++){let y=m.array[_*16+12];p[_]=Math.round(y/l),S[_]=y-p[_]*l}return g.boundingSphere=new Tn(new _t(0,1,0),s/2+2.5),{matrix:m,owner:p,offset:S}}),h=new Float32Array(c),x=g=>{for(let m=0;m<c;m++){let{start:p,phase:S,rate:_}=f[m];h[m]=(p+u*g+1.18*Math.sin(_*g+S))%s-s/2}for(let{matrix:m,owner:p,offset:S}of d){for(let _=0;_<p.length;_++)m.array[_*16+12]=h[p[_]]+S[_];m.needsUpdate=!0}};x(0),i.push(x)}}function Ih(i,e,t,n=!1,r){let s=n?15288882:ie,a=n?19:23,o=n?100:188;W(ht,e,5.62,i,o,1.43,5.14);for(let c of[-1,1]){let l=e+c*t;W(9809073,l,-4,i,4.37,12,9.74),W(ie,l,2.02,i,4.62,.56,10.08);for(let d of[-1,1])if(W(s,l,a/2+1,i+d*2.81,1.21,a-1,1.22),n)for(let h=1;h<=9;h++)for(let x of[-1,1])it(ie,l,a-.8,i+d*2.7,l+h*x*t/9,6.14,i+d*2.7,.079);for(let d of[a-1,a-6,5.3])W(s,l,d,i,1.46,1.18,6.62);let u=i+c*2.54;W(s,e,6.44,u,o,.38,.31);for(let d=-o/2;d<o/2;d+=2){let h=x=>7.48+(a-7.48)*Math.max(0,1-Math.abs(Math.abs(x)-t)/t)**2;De(16766840,e+d,6.86,u,.115,.43),!n&&Math.abs(d)<=t*2&&(it(ie,e+d,h(d),u,e+d+2,h(d+2),u,.192),it(ie,e+d,6.47,u,e+d,h(d),u,.073))}for(let d=2;d*t<o/2;d++)W(10861501,e+c*t*d,-2,i,2.36,15,4.3);let f=e+c*o/2;if(ae(xi,6651745,f,-4,i,12,n?10.2:11,13),!n){let d=f-c*8.5;W(1649463,f-c*3.5,7.48,i,10,3.06,5.26);for(let h of[-1,1])W(13027776,d,7.49,i+h*2.68,1.1,3.16,.54);W(14277581,d,9.04,i,1.25,.54,5.91),ae(xi,6323797,f+c*1.5,2.1,i,9.8,9.7,10.7)}for(let d=0;d<12;d++){let h=f+J()*9-4,x=J()*10-5,g=n?Math.sign(x||1)*(4.6+Math.abs(x)*.5):Math.sign(x||1)*(3.7+Math.abs(x)*.55),m=n?dolsanGround(h,i+g):1.45+9.7*Math.sqrt(1-((h-f-c*1.5)/9.8)**2-(g/10.7)**2);if(!n||g>0||Math.abs(h+46)>5)Rn(h,m,i+g,1.3,!0)}}for(let c=-o/2+6;c<o/2-6;c+=9)W(ie,e+c,6.38,i,4,.06,.12);n||T2(r,e,i,o)}function Th(i,e,t,n,r){let s=Pn("tower",()=>new es(1,1,1,2,.1));ae(s,r,i,t/2,e,n,t,n*.76);for(let a=1;a<t-.5;a+=1.24){ae(s,12248813,i,a,e,n+.03,.096,n*.76+.05);for(let o=0;o<3;o++)J()<.44&&litBox(o===1?2:0,jt,i+(o-1)*n*.26,a+.38,e+n*.38,.87,.59,.051)}for(let a of[-1,1])W(14609386,i+a*n*.42,t*.49,e+n*.35,.49,t*.98,.56),W(ie,i+a*n*.5,t*.52,e,.23,t*1.01,n*.51);ae(s,9483463,i,t,e,n*.75,1.79,n*.59),W(ie,i,t+.91,e,n*.67,.31,n*.56)}function A2(i,e){if(i){for(let[r,s]of[[10,31],[20,42],[30,32]])Th(r,-24,s,8.2,4290197);W(14740453,20,1.58,-20,31,3.19,7),ki("LCT",20,1,-16.45,1.74,Bi);let t=-27,n=13;ae(xi,5602631,t,-3,n-4,13.4,6.9,18);for(let r=0;r<56;r++){let s=J()*Yt;ae(sn,6318438,t+11*Math.cos(s),-2.37,n+10*Math.sin(s),2.27,3.68,2.42,J(),s),r<21&&Rn(t-10+J()*19,1.64,n-5-J()*6,1.5+J(),!0)}De(ie,t,2.24,n,7.24,2.6,48),ae(lightShape(Pn("n48",()=>new ci(1,1,1,48)),1),1794941,t,5.33,n,6.64,3.85,6.64);for(let r=0;r<32;r++)De(ie,t+6.66*Math.sin(r*st/16),5.3,n+6.66*Math.cos(r*st/16),.078,3.87);De(ie,t,7.11,n,7.85,.39,48),ae(We,7702166,t,7.18,n,7.77,2.68,7.77),jn(ie,t,7.38,n,7.68,.19,st/2),ki("HAEUNDAE",0,.24,4.81,1.87)}else{for(let t=0;t<9;t++)Th(-45+t*11,-37,12+J()*21,8,xt([4880536,7643311,6325655]));ki("GWANGALLI",0,.24,4.78,1.68)}W(4229287,0,.13,4.9,18,.23,.92);for(let t of[-1,1])ae(We,15876682,10+t*.62,1.72,4.8,.77,1.43,.38,0,0,-t*.61)}function E2(){for(let i=-9;i<=9;i++){let e=i*8,t=7+Math.sin(i*.76)*5;for(let n=0;n<28;n++){let r=e+J()*9-4,s=J()*t;ae(sn,xt([3357240,4014399,5658964]),r,-J()*4,s,1.1+J()*2,1+J()*2,1.76,J(),J())}}for(let i of[-1,1]){let e=i*6,t=1.99,n=6646118;De(11054243,e,-3,t,2.85,7),ha(n,e,2,t,1.12,1.39,3),ae(xi,n,e,4.28,t,1.42,1.62,1.31),ae(We,5264976,e,5.5,t,1.68,.93,1.55),De(5461846,e,5.37,t,1.79,.31),ae(We,n,e,4.18,t+1.29,.37,.64,.43);for(let r of[-1,1])ae(We,3685691,e+.58*r,4.57,t+1.11,.29,.29,.27),ae(We,n,e+.51*r,4.61,t+1.24,.18,.18,.18),it(n,e+1.11*r,2.13,t+.5,e+.13*r,2.04+r*.41,t+1.26,.29)}W(9211008,0,-3,2,11,6.2,4.32),ki("JEJU",0,.19,3.34,1.88,16747294);for(let i=0;i<18;i++)ae(sn,3620417,25+Math.sin(i*.57)*1.3,-2,i*1.66,3.37,3.4,3.09,J(),J());De(6512468,25,-3,26,4.1,7),jf(25,26,ie);for(let i=0;i<=14;i++){let e=i*st/14;ae(sn,4408130,-22+6*Math.cos(e),-1+7*Math.sin(e),13,2.11,2.73,2.21,J(),e)}}function C2(i,e,t,n){let r=i.id==="yeosu";W(12695967,0,-6,-58,360,12,116),Ph(e,t,i,n);for(let s=-9;s<10;s++){let a=s*7.2;(r||s%3===0)&&Ch(a,-19,6.73,1+Math.floor(J()*3),s+12,i.city),s%2&&Ah(a,-4),Rn(a+2,0,-4,1.62),Eh(a,-2.4),vn(a-1,0,-1,1,J())}if(r){Ih(34,0,21,!0);dolsanLights(e,t);for(let sd of[-1,1])for(let k=0;k<4;k++){let c=new ft;e.add(c);It(c,()=>Zf(0,0,.88));c.rotation.y=sd>0?0:st;t.push(tm=>{let x=((k*26+tm*7.5)%104+104)%104-52;c.visible=Math.abs(x)<=49.5;c.position.set(sd*x,6.36,34+sd*1.65)})}for(let s of[-1,1]){ae(xi,5275734,51*s,-4,17,19,10.1,34);
for(let a=0;a<33;a++){
 const X=s*50+J()*16-8,Z=J()*26,R=1.35+J();
 if(Math.hypot(X+46,Z-24)<7||Math.hypot(X-45,Z-14)<6||Z<2||Math.abs(Z-15)<3.6)continue;
 Rn(X,dolsanGround(X,Z)-.32,Z,R,a%3===0)
}W(ht,36*s,6,15,.73,22,.77),W(ie,36*s,17,15,1.9,.51,5)}for(let s of[-1,1]){it(ht,-63,17,15+2*s,63,17,15+2*s,.107);for(let a=0;a<6;a++){let o=new ft;e.add(o),It(o,()=>{W(a%2?yt:Ct,0,-2.64,0,3.6,1.12,2.62),litBox(1,jt,0,-1.64,0,3.48,1.29,2.54),W(ie,0,-.89,0,3.68,.22,2.73),De(ht,0,-.48,0,.114,.82)}),t.push(c=>o.position.set(s*((a*18+c*1.89)%108-54),17,15+2*s))}}ki("YEOSU",8,0,-.22,1.89,yt)}else{for(let a=0;a<85;a++){let o=J()*Yt,c=J()*26;ae(sn,xt([10852743,11776167,9210237]),-8+Math.cos(o)*c,-1,-46+Math.sin(o)*c,6,33-c,6,.12,J(),J()*.33),c>14&&Rn(-8+Math.cos(o)*c,26-c,-46+Math.sin(o)*c,2.3,!0)}for(let a=0;a<4;a++){let o=23+a*11;W(16758816,o,7,-20,1,14,1),W(ht,o,13,-20,1.42,1.33,3),it(Ct,o,14,-20,o,18,-4,.45),it(ht,o,18,-4,o,10,-4,.057)}let s=new ft;e.add(s),It(s,()=>{for(let a=0;a<4;a++){let o=a*14-21;W(mi,o,.4,14,2.76,.86,25);for(let c=0;c<25;c++)W(14066797,o,.85,2+c,2.78,.084,.92);for(let c=0;c<3;c++){let l=6+c*7.4;ae(We,ie,o+4,.09,l,1.45,1.04,3.45),W(2914198,o+4,1.02,l,1.92,.64,2.93),De(ie,o+4,4.41,l,.084,7.44),it(ie,o+4,7.86,l,o+4,.4,l+3,.026)}}}),t.push((a,o)=>s.position.y=o);for(let a=-21;a<=21;a+=14)for(let o=3;o<=26;o+=11)De(ht,a-1.54,-3,o,.24,8);ki("MOKPO",0,.14,-.08,1.83,1608100)}for(let s=0;s<87;s++)Rn(J()*160-80,0,-36-J()*27,2.19+J()*3)}function ki(i,e,t,n,r=1.6,s=ie){let a=Pn("word"+i,()=>{let o=new Cl(i,{font:d2,size:1,depth:.18,curveSegments:4,bevelThickness:.014,bevelSize:.013,bevelSegments:1});return o.computeBoundingBox(),o.translate(-o.boundingBox.max.x/2,0,0),o});ae(a,s,e,t,n,r,r,r)}function R2(i,e){e.push(m2(i,-11,-21.9)),M2(),W(13346677,11,.2,-23,18,.4,9);for(let s of[-1,1]){for(let a of[-1,1])it(yt,11+6*a,.25,-23+s*3.2,11,11,-23+s*2.4,.29);ae(Gt,Ct,11,11,-23+s*2.5,1,.68,1,st/2)}let t=new ft;i.add(t),t.position.set(11,11,-23),It(t,()=>{for(let s=-6;s<=6;s++){let a=-8.63+.055*s*s;W(8995637,s,a,0,1.24,1.6,3.7,0,0,s*.099),W(Ct,s,a+.7,0,1.21,.27,3.86,0,0,s*.099),W(1464455,s,a+.32,0,1.2,.28,3.78,0,0,s*.099);for(let o of[-1,1])ae(lightShape(Gt,0),ie,s,a-.15,o*1.88,.17,.1,.17,st/2),ae(We,s%2?Bi:yt,s,a+1,o,.37,.49,.38),ae(We,4469800,s,a+1.6,o,.27,.28,.28),Math.abs(s)===5&&it(13998137,s,a,1.73*o,0,0,1.73*o,.14)}for(let s of[-1,1])ae(We,Ct,s*6.52,-5.85,0,.52,.79,.92)}),e.push(s=>t.rotation.z=.94*Math.sin(s*1.17));let n=new ft;i.add(n),n.position.set(28,0,-23),It(n,()=>{De(yt,0,.41,0,5.9,.79,32),De(Ct,0,.82,0,5.94,.14,32),De(16504202,0,3,0,1.05,5);for(let s=0;s<16;s++){let a=s*Yt/16,o=Math.sin(a)*4.48,c=Math.cos(a)*4.48;De(Ct,o,3,c,.061,4.65),ae(We,ie,o,2.13,c,.97,.46,.37,0,a),ae(We,ie,o+.71*Math.cos(a),2.72,c-.71*Math.sin(a),.35,.54,.25,0,a,-.29),ae(We,s%2?Bi:yt,o,2.47,c,.49,.21,.42,0,a),ae(Pn("tent",()=>new ci(.19,6,2.6,2,1,!0,0,st/8+.002)),s%2?yt:ie,0,6.5,0,1,1,1,0,a),ae(lightShape(We,3),16766840,5.9*Math.sin(a),5.03,5.9*Math.cos(a),.19,.19,.19)}De(yt,0,5,0,6,.39,32),De(Ct,0,8,0,.09,2),W(yt,.69,8.79,0,1.38,.81,.14)}),e.push(s=>n.rotation.y=.38*s);for(let s=0;s<21;s++)vn(2+J()*33,0,-16-J()*1.91,-1,J());for(let s=-95;s<95;s+=13)W(11580598,s,4,-32.5,.74,8,1.34);W(14476516,0,7.95,-32.5,202,.72,2.2);let r=new ft;i.add(r),It(r,()=>{for(let s of[-1,1]){let a=s*3.76;W(0x54a9cb,a,9.62,-32.5,7.28,2.55,2.42),W(ie,a,10,-32.5,7.27,1.73,2.51);for(let o=-2;o<=2;o++)litBox(2,jt,a+o*1.31,10.17,-32.5,1.12,1.01,2.57);W(0xee8332,a,9.46,-32.5,7.32,.17,2.61)}}),e.push(s=>r.position.x=(s*3.25+54)%170-85),P2()}function P2(){W(12564902,-21,-4,2.3,12,8,5.5),W(15064774,-21,.2,2.32,12.2,.42,5.51),W(10197393,-21,1.46,2.3,9.86,2.1,2.08),W(4936274,-21,2.6,2.32,10.08,.26,2.19),W(10197393,-21-3.7,3.97,2.3,1.9,4.8,1.72),pa("\uC778\uCC9C\uC0C1\uB959\uC791\uC804 \uAE30\uB150\uBE44",-21+.76,1.58,3.372,6.94,.91,"#2b3c3d","#ffe1a1"),pa("1950. 9. 15",-21+.7,.87,3.38,3.28,.47,"#2b3c3d","#ffe1a1");for(let[n,r,s]of[[-23,2.92,3.6],[-21+.12,4.29,2.81],[-21+2.89,2.25,3.78]]){ae(We,4546648,n,r,s,.49,.88,.43,.27),ae(We,4546648,n,r+1,s-.21,.37,.43,.37),ae(We,3560525,n,r+1.27,s-.21,.45,.29,.47),W(4546648,n,r+.04,s+.41,.73,.91,.42,.2);for(let a of[-1,1])it(4546648,n+.21*a,r-.54,s,n+.43*a,r-1.19+.24*a,s+.3,.196),it(4546648,n+.43*a,r-1.19+.24*a,s+.3,n+.46*a,r-1.76+.27*a,s-.07,.168),it(4546648,n+.34*a,r+.54,s,n+.76*a,r+.78+a*.42,s-.18,.163),it(4546648,n+.76*a,r+.78+a*.42,s-.18,n+.94*a,r+1.11+.69*a,s-.63,.142)}for(let n of[-5,5])De(ht,-21+n,3.8,2,.064,6.98),ae(We,Ct,-21+n,7.31,2,.13,.13,.13)}function I2(i,e){let r=new ft;i.add(r),r.position.set(0,15.7,-8),W(14674153,0,.5,-8,28,1,10);for(let a of[-1,1])for(let o of[-1,1])it(ie,7*a,1,-8+o*3.4,0,15.7,-8+1.57*o,.54);It(r,()=>{for(let a of[-1,1]){wheelLamps(11.4,1.62*a,120);for(let o of[11.4,12.87,6.3])jn(ie,0,0,1.52*a,o,.126);for(let o=0;o<36;o++){let c=o*Yt/36;it(ie,0,0,1.52*a,12.87*Math.cos(c),12.87*Math.sin(c),1.52*a,.061),it(9161439,11.4*Math.cos(c),11.4*Math.sin(c),1.52*a,12.87*Math.cos(c+.17),12.87*Math.sin(c+.17),1.52*a,.098)}}ae(Gt,ie,0,0,0,2.24,3.87,2.24,st/2),ae(Gt,1411021,0,0,0,1.69,4.03,1.69,st/2)});let s=[];for(let a=0;a<24;a++){let o=a*Yt/24,c=new ft,l=[16080735,16755244,8635715,1489342,4229849,12549850][a%6];r.add(c),s.push(c),c.position.set(Math.cos(o)*12.87,Math.sin(o)*12.87,0),It(c,()=>{ae(We,l,0,-.8,0,1.38,1.39,1.36),ae(We,2582411,0,-.73,0,1.41,1.13,1.4),jn(ie,0,-.72,0,1.41,.055,st/2),jn(l,0,-.78,0,1.39,.06,0,st/2),De(l,0,-1.91,0,.97,.33)})}e.push(a=>{r.rotation.z=a*.037,s.forEach(o=>o.rotation.z=-r.rotation.z)}),W(488892,0,1.62,-2.79,18,2.48,.6),ki("SOKCHO EYE",0,.95,-2.42,1.55);for(let a=-6;a<=6;a++){let o=15+12*J();ae(sn,7834510,a*8.5,-1,-42,12,o,10,.15,J(),J()*.27),ae(sn,15856878,a*8.5,o*.73,-42,4.9,o*.24,4.9)}}// Sihwa. The coast is compressed for display. All elevations below are model units.
function sihwaBed(x,z){
 // One continuous tidal apron. At every x, height decreases towards the open sea.
 const shore=1+.042*Math.sin(.082*x)+.023*Math.sin(.16*x+.75);
 return -.85-.061*z*shore-.021*Math.max(0,z-78+3*Math.sin(.12*x))**2;
}
function sihwaScene(root,frames){
 const white=0xf9f6e9,seaGlass=0x3b7792,slate=0x425462,steel=0x718698,amber=0xffb339,coral=0xf16042;
 const group=(name,x,y,z,draw,parent=root)=>{
  const g=new ft;g.name=name;g.position.set(x,y,z);parent.add(g);It(g,draw);return g
 };
 const ball=(c,x,y,z,a,b=a,d=a)=>ae(We,c,x,y,z,a,b,d);
 const glow=(c,x,y,z,w,h,d,mode=1)=>litBox(mode,c,x,y,z,w,h,d);
 const walk=(x,z)=>vn(x,.09,z,J()<.5?-1:1,J());
 // Road crest, cycling lane, parking and the protected lake behind the wall.
 W(0xb9b4a6,0,-4.08,-25.5,218,8.14,51);
 W(0x555f69,0,.03,-41.5,218,.11,11.8);
 for(let side of [-1,1]){
  for(let x=-108;x<108;x+=5)W(white,x,.099,-41.5+side*2.9,2.8,.027,.12);
  W(white,0,.1,-41.5+side*5.6,218,.03,.15);
  W(0xfbc047,0,.1,-41.5+side*.2,218,.036,.13);
  Ul(-106,106,-41.5+side*5.98,.04,.85);
  for(let j=0;j<9;j++){
   const speed=5+J()*6,base=j*24+J()*9,z=-41.5+side*(j%2?4.2:1.45);
   const car=group('sihwa-traffic',0,.13,z,()=>Zf(0,0,.85));
   car.rotation.y=side>0?0:st;
   frames.push(t=>car.position.x=side*((base+t*speed)%216-108))
  }
 }
 W(0x8e5353,0,.064,-34.32,216,.13,1.85);
 for(let j=-105;j<=105;j+=6)W(white,j,.142,-34.32,2,.02,.086);
 for(let j=-102;j<=102;j+=12){
  De(steel,j,2.94,-47.8,.091,5.86);it(steel,j,5.61,-47.8,j,6.11,-46,.09);
  glow(0xffdd8f,j,6.1,-45.84,.51,.17,.94);
  if(j%24===0){W(0x096a74,j,3.88,-47.6,1.2,2.25,.09);W(amber,j,3.12,-47.53,1.2,.35,.1)}
 }
 for(let x=-107;x<108;x+=1.05)for(let z of [-51,.25]){
  ae(sn,xt([0x746e64,0xbcb7a4,0x777e81,0x979691]),x,-.64+J()*.34,z,1.1,.68,1.13,J(),J(),J())
 }
 // Low, distant shoreline distinguishes the lake from the sea.
 for(let j=-8;j<=8;j++){
  ae(xi,xt([0x667f71,0x658080,0x576f65]),j*16,-7,-112-J()*8,21,11+J()*10,15);
  if(j>-4&&j<4&&j%3!==0)for(let k=0;k<3;k++){
   let x=j*16+k*4.6,y=4+J()*10;
   W(0xc6d5d7,x,y*.5-1,-93,3,y+4,3);
   for(let v=2;v<y;v+=2)glow(seaGlass,x,v,-91.43,2.4,.67,.16,2)
  }
 }
 for(let j=0;j<230;j++)W(0x70b4c4,J()*195-98,-.25-J()*.23,-54-J()*37,1.1+J()*3,.03,.12);
 W(0x388aa0,0,-.74,-90,244,.25,79);
 for(let j=-7;j<=7;j++)ae(sn,xt([0x557257,0x61806b,0x527065]),j*16,-3,-98,13,4+J()*2,12);
 for(let j=0;j<290;j++){
  const x=J()*155-78,z=-53-J()*39;
  W(0x58a2b5,x,-.53,z,1.23+J()*4.1,.029,.142)
 }
 // Parking, charging bays and the rest stop's glass-fronted food court.
 W(0x76818a,-39,.027,-25.5,40,.08,13.5);
 for(let side of [-1,1])for(let j=0;j<15;j++){
  const x=-58+j*2.6,z=-25.5+side*4.28;
  W(white,x,.076,z,.076,.017,4.52);
  if(j<14&&(j+side)%4!==0)group('parked',x+1.29,.106,z,()=>Zf(0,0,.86)).rotation.y=side*st*.5;
 }
 for(let x of [-56.7,-54.1,-51.5]){
  W(white,x,1.15,-18.65,.68,2.3,.41);W(0x04a39b,x,1.67,-18.42,.44,.58,.12)
 }
 W(0xcbc4b8,-38,.037,-9.8,38,.105,17.1);
 W(0x505b65,-38,3.34,-11.5,32,6.66,11.4);
 W(0x344353,-48.7,4.51,-11.45,10.72,9,11.9);
 W(0x464e58,-48.76,9.1,-11.45,11.4,.62,12.5,0,0,.079);
 W(0xf1f3ef,-32.5,6.77,-11.46,22.23,.51,12.45);
 for(let j=0;j<6;j++){
  W(0xaab8c2,-40+j*3,7.13,-13.6,2.6,.28,3.63,-.1);
  for(let k=0;k<3;k++)W(0x3f5e74,-40+j*3,7.34+.12*(k-1),-13.6+1.15*(k-1),2.42,.085,1.06,-.1)
 }
 for(let j=0;j<16;j++){
  const x=-53+2*j;
  glow(j===2||j===3?0x599ab0:0x37647a,x,2.33,-5.47,1.89,4.34,.18,j%3?1:2);
  W(white,x-.96,2.31,-4.13,.124,4.58,.15);
  if(j<5)glow(0x4188a0,x,5.29,-5.46,1.81,.95,.16,2);
 }
 W(white,-38,4.57,-4.55,33.8,.35,3.85);
 glow(0xffc768,-38,4.34,-2.7,33.6,.1,.14);
 pa('T-LIGHT',-48.79,7.35,-5.42,9.21,1.94,'#344353');
 pa('시화나래휴게소',-32.72,5.68,-5.66,16,1.68,'#34495a');
 for(let j=0;j<5;j++){
  const x=-40+3.72*j;
  W([coral,amber,0x288c89,coral,amber][j],x,3.31,-4.28,3.61,.48,2.24,.16);
  W(0x8d644a,x,.82,-3.84,3.55,1.42,1.47);
  pa(['커피','호두과자','간식','음료','토스트'][j],x,2.96,-3.06,3.59,.78,'#27455a');
  for(let k=-3;k<=3;k++)ball(k%2?0xd8a04c:0xffe09d,x+k*.39,1.63,-3.38,.188,.15,.15);
  glow(0xffce87,x,2.5,-3.26,3.38,.092,.22)
 }
 for(let j=0;j<14;j++)walk(-53+J()*30,-.79-J()*1.47);
 // Open park with a loop walk linking the moon plaza, shaded seating and the tower.
 W(0x81ae66,-1,.027,-16.69,37.3,.085,30.6);
 W(0x7ca663,19,.03,-16.69,9.7,.072,30.6);
 const path=0xe6d4ad;
 W(path,-5,.084,-16.6,2.47,.045,30.55);
 W(path,1,.091,-10,41.7,.048,2.53);
 W(path,2,.088,-22.8,42.6,.05,2.2);
 for(let [r,y,col] of [[13.6,.125,path],[11.56,.141,0x7dad62]])De(col,-5,y,-16,r,.035,60);
 for(let [r,y,col] of [[6.99,.169,0xd7b88e],[6.41,.186,0xf2dfbf],[4.07,.202,0xc69c76]])De(col,-5,y,-10,r,.036,52);
 W(path,-5,.16,-23.9,2.4,.037,9.4);
 W(path,6.4,.164,-10,10.8,.038,2.41);
 for(let j=0;j<19;j++){
  const a=j*Yt/19;
  if(Math.abs(Math.sin(a))<.17||Math.abs(Math.cos(a)-.47)<.17)continue;
  const x=-5+14.54*Math.sin(a),z=-16+14.54*Math.cos(a);
  if(x>7&&z>-18)continue;
  Rn(x,.1,z,1.32+J()*.67,j%3!==0);
 }
 for(let j=0;j<9;j++)Rn(-18+4.74*j,.1,-31,1.64+j%3*.27,true);
 for(let x of [-17.6,-13.7,6.4,10.2,17.3,21.4]){
  Eh(x,-2.24);Rn(x,.1,-4.15,1.28,true)
 }
 for(let j=0;j<2;j++){
  const x=-11.2+j*12.4;
  W(0xc0a178,x,.22,-21,5.16,.21,4.1);
  for(let d of [-1,1])for(let e of [-1,1])De(0x85603e,x+d*2.19,1.8,-21+e*1.56,.105,3.32);
  for(let d of [-1,1])W(0x8d603b,x,3.34,-21+d*1.58,5.4,.27,.29);
  for(let u=-5;u<=5;u++)W(0xbe864c,x+.5*u,3.59,-21,.29,.28,4.36);
  Eh(x,-22)
 }
 for(let j=0;j<76;j++){
  let a=Yt*j/76;
  if(Math.abs(Math.sin(a))<.2||Math.abs(Math.cos(a)-.56)<.18)continue;
  const x=-5+10.82*Math.sin(a),z=-16+10.82*Math.cos(a);
  if(z>-12&&Math.abs(x+5)<7.5)continue;
  ball(j%2?0x4b8356:0x69a54c,x,.54,z,.64,.49,.64);
  if(SZ!=='winter')ball(j%3?0xf6b85d:0xfa9285,x,.93,z,.34,.18,.36)
 }
 const mx=-5;
 ae(lightShape(We,1),0xffedbe,mx,3.66,-10,3.39,3.39,3.39);
 De(white,mx,.35,-10,2.38,.34);
 for(let j=0;j<29;j++){
  let a=J()*Yt,r=J()*2.98;
  ball(0xe6d5b0,mx+Math.cos(a)*r,3.66+Math.sin(a)*r,-10+Math.sqrt(11.48-r*r),.12+J()*.34,.22,.08)
 }
 for(let s of [-1,1]){
  const x=mx+s*4.58;
  ball(white,x,1.01,-9.46,.72,.85,.64);ball(white,x,2.09,-9.46,.76);
  for(let d of [-1,1]){
   ball(white,x+d*.31,2.95,-9.46,.214,.85,.19);
   ball(0xe8b8a2,x+d*.31,3.06,-9.29,.102,.61,.061);
   ball(0x233758,x+d*.26,2.18,-8.76,.082);
   ball(white,x+d*.44,.4,-8.97,.34,.21,.49)
  }
  ball(0xc58778,x,2.02,-8.7,.11,.076,.068)
 }
 for(let j=0;j<15;j++)walk(-17+J()*41,-.85-J()*.47);
 for(let j=0;j<9;j++)vn(-11+J()*12,.21,-5.9+J()*.95,j%2?1:-1,J());
 for(let j=0;j<14;j++)walk(-65+J()*130,-32.55);
 // Glass observation drum over a pale concrete shaft and dark vertical lift strip.
 const tx=14,tz=-13.7;
 De(white,tx,1.37,tz,4.05,2.74,36);
 De(seaGlass,tx,1.67,tz,4.1,1.15,36);
 W(0xe3e2dd,tx,12.2,tz,3.4,24.4,3.9);
 W(0x566775,tx+.75,12,tz+2,1.03,24,.19);
 for(let j=0;j<7;j++)W(0x99adba,tx+.75,3+j*3,tz+2.11,1.03,.065,.045);
 ha(0xb6c1c9,tx,23.12,tz,4.9,2,1.89,40);
 De(0x32495b,tx,24.49,tz,5.05,1.55,44);
 for(let j=0;j<36;j++){
  let a=j*Yt/36;
  litBox(2,0x437c99,tx+Math.sin(a)*5.04,24.54,tz+Math.cos(a)*5.04,.797,1.38,.14,0,a);
 }
 for(let h of [23.64,25.36]){De(white,tx,h,tz,5.33,.28,44);jn(0x81cce5,tx,h+.1,tz,5.29,.087,st/2)}
 ha(0xdbe6e7,tx,25.73,tz,3.71,5.14,.63,40);De(steel,tx,26.21,tz,1.89,.37,34);
 De(white,tx,27.25,tz,.08,2);ae(lightShape(We,0),coral,tx,28.3,tz,.18,.18,.18);
 for(let k=0;k<26;k++){let a=k*Yt/26;ae(lightShape(We,2),0x9fddff,tx+Math.sin(a)*5.2,23.63,tz+Math.cos(a)*5.2,.112,.107,.112)}
 W(0x94a9b5,16,2.51,-23,13,5,8);
 W(white,16,5.34,-23,13.8,.77,8.5,0,0,-.09);
 glow(seaGlass,16,2.65,-18.88,12,2.5,.32,2);pa('시화나래 조력문화관',16,2.7,-18.68,10,1.3,'#24536d');
 // Ten turbine bays and maintenance gantries.
 for(let j=0;j<10;j++){
  const x=27+j*5;
  W(0x929fa3,x,1,-12,4.98,8,24);
  W(0x314c60,x,.66,.08,3.85,6.54,.35);
  for(let k=-2;k<=2;k++)W(steel,x+k*.66,1.6,.32,.16,4.65,.25);
  W(0xd9dad0,x,5,-12,5,.83,25.5);
  W(0x567182,x,8,-15,5,5.38,13);
  glow(0x35718a,x,8,-8.41,4.55,3,.22,2);
  W(white,x,10.88,-15,5,.62,13.62);
  W(0x96b5c5,x,11.35,-15,3.9,.39,8);
  W(white,x-2.31,8,-8.2,.32,5.5,.62);
 }
 pa('시화호 조력발전소',49,8.1,-7.75,21,2.83,'#145477');
 Ul(24,74,.63,5.5,1);
 for(let z of [-1,-6])W(steel,49,5.55,z,50,.23,.34);
 for(let x of [32,66]){
  for(let z of [-1,-6]){
   for(let d of [-1,1]){
    it(amber,x+d*5,5.64,z,x+d*3.6,14,z,.47);
    W(slate,x+d*5,5.95,z,2,.58,.66)
   }
   W(amber,x,14,z,11.8,1,.81);
   glow(0xffcf67,x,13.42,z,8,.14,.23)
  }
  W(amber,x,14,-3.5,2.7,.82,6.7);
  W(white,x,15.35,-3.5,3.4,1.94,3.58);
  W(seaGlass,x,15.4,-1.66,3,.85,.14);
  for(let d of [-1,1])it(slate,x+d*.61,14,-3,x+d*.25,10,-3,.065);
  W(amber,x,9.84,-3,1.3,.8,.72)
 }
 for(let x of [-78,-63,-56,-20,6,21,79]){
  for(let z of [-3,-21,-31]){
   De(steel,x,2.58,z,.086,5.2);ae(lightShape(We,1),0xffda88,x,5.23,z,.32,.33,.32)
  }
 }
 for(let x of [-76,-66,82,94]){
  W(0x7da162,x,.04,-17,11,.11,23);
  for(let j=0;j<16;j++)Rn(x+J()*9-4.5,.13,-25+J()*18,1.4+J(),true);
  Eh(x,-5)
 }
 for(let x of [-48,3]){
  W(0xa8b6bc,x,4.88,-41.5,3,.39,15.4);
  for(let side of [-1,1]){
   W(0xc5ced5,x+side*1.42,5.39,-41.5,.16,.74,15.47);
   W(0x8d999b,x,2.32,-41.5+side*6.42,2.52,4.83,.51);
   for(let j=0;j<14;j++)W(0xbac4c7,x+1.51+j*.58,4.82-j*.353,-41.5+side*7.23,.64,.39,1.42);
  }
 }
 // Curved, seaward public garden and perimeter promenade.
 const rim=x=>30*Math.sqrt(Math.max(0,1-((x+14)/44)**2));
 for(let x=-57.5;x<30;x++){
  const z=rim(x);
  W(0xbab8a9,x,-3.96,z/2,1,8,z+.4);
  if(z>5)W(0x83b565,x,.067,(z-2)/2,1,.05,z-4);
  ae(sn,0x87847b,x,-.5,z+.4,1,.83,.86,J(),J(),J());
  if(z>5){
   De(steel,x,.63,z-.35,.043,1.15);
   if(x<29)it(steel,x,1.2,z-.35,x+1,1.2,rim(x+1)-.35,.064)
  }
 }
 for(let [x,z,r] of [[-35,9,10],[-18,12,12],[2,11,10],[14,8,6]]){
  De(0xf1dab3,x,.1,z,r,.04,48);
  if(x!==-35)De(0x83b565,x,.14,z,r-1.7,.04,48)
 }
 W(0xf1dab3,-35,.15,17,4,.06,10);
 W(0xf1dab3,-10,.15,3,46,.07,3);
 for(let j=0;j<32;j++){
  const x=-52+2.35*j,z=rim(x)-4;
  if(Math.abs(x+35)<6)continue;
  if(j%4===0)Eh(x,z);else Rn(x,.13,z,1.12+J()*.73,true)
 }
 for(let x of [-49,-42,-28,-12,2,16]){
  De(steel,x,2.24,rim(x)-2,.07,4.38);ae(lightShape(We,1),0xffcd88,x,4.49,rim(x)-2,.29,.29,.29)
 }
 for(let j=0;j<22;j++){
  const x=-51+j*3.33;vn(x,.08,rim(x)-1.45,j%2?1:-1,J())
 }
 const skin=0xffc193,navy=0x253955;
 // Tapered primaries bend at the wrist. Forward is local -Z.
 function coastalGull(x,y,z,phase){
  const bird=group('sihwa-gull',x,y,z,()=>{
   ball(white,0,0,0,.245,.225,.59);ball(0xc3cfd8,0,.115,.11,.237,.148,.48);
   ball(white,0,.156,-.47,.219);ball(amber,0,.119,-.744,.073,.061,.146);
   for(let d of [-1,1]){
    ball(0x1e3140,d*.164,.19,-.59,.038);
    ae(We,white,d*.093,.036,.574,.118,.049,.317,0,d*.21,0)
   }
  });
  for(let d of [-1,1]){
   const wing=group('wing',d*.132,.063,0,()=>{
    ball(white,d*.389,0,0,.523,.084,.254);
    ball(0xb8c9d5,d*.439,.035,.026,.43,.068,.225)
   },bird);
   const tip=group('primaries',d*.78,0,0,()=>{
    ae(We,white,d*.282,0,.06,.49,.061,.201,0,-d*.22,0);
    for(let k=0;k<4;k++)ae(We,k===0?0x263849:0x43576a,d*(.71-.064*k),0,.126+k*.078,.31-k*.014,.038,.057,0,-d*(.24+k*.066),0)
   },wing);
   frames.push(t=>{
    const beat=t*5.4+phase,flap=Math.max(0,Math.sin(t*.89+phase));
    wing.rotation.z=d*(.21+flap*.61*Math.sin(beat));
    tip.rotation.z=d*(-.29+flap*.39*Math.sin(beat-.85))
   })
  }
  return bird
 }

 function visitor(x,z,shirt,size,mode){
  const g=group(mode,x,.18,z,()=>{
   ball(shirt,0,.99,0,.41,.5,.31);ball(skin,0,1.66,0,.36);
   ball(navy,0,1.82,-.06,.39,.27,.38);
   De(shirt,0,1.98,0,.4,.16);W(shirt,0,1.94,.32,.63,.09,.48);
   for(let d of [-1,1]){
    ball(navy,d*.14,1.68,.33,.045);
    if(mode==='sitting'){
     it(navy,d*.17,.64,0,d*.35,.25,.56,.15);ball(white,d*.33,.22,.69,.17)
    }
    if(mode!=='running'&&d===-1)it(shirt,-.29,1.18,0,-.48,.83,.35,.13)
   }
  });
  if(mode==="running"||mode==="bubbles")frames.push(()=>g.visible=!window.__wxSnow);
  g.scale.setScalar(size);
  for(let d of [-1,1]){
   if(mode!=='sitting'){
    const leg=group('step',d*.19,.71,0,()=>{De(navy,0,-.3,0,.134,.61);W(white,0,-.6,.08,.28,.22,.46)},g);
    if(mode==='running')frames.push(t=>leg.rotation.x=d*.87*Math.sin(t*9+x))
   }
   if(mode!=='running'&&d<0)continue;
   const arm=group('wave',d*.34,1.25,0,()=>{De(shirt,0,-.26,0,.123,.52);ball(skin,0,-.59,0,.144)},g);
   frames.push(t=>arm.rotation.x=mode==='running'?(window.__wxRain&&d===-1?-.83:-d*.93*Math.sin(t*9+x)):mode==='sitting'?-.72:-1.8+.55*Math.sin(t*2+x))
  }
  return g
 }
 const plazaKids=[];
 for(let j=0;j<5;j++){
  const x=-35+j*.4,g=visitor(x,9,[coral,amber,0x27b4b7,0xe75895,0x517ded][j],.78,'running');
  const pose=new et;plazaKids.push({pose,s:.78});
  frames.push(t=>{
   const a=t*(.69+j*.034)+j*1.9;
   g.position.set(-35+(6+j*.52)*Math.sin(a),.17+.18*Math.abs(Math.sin(t*9+x)),10+(4+j*.4)*Math.cos(a));
   g.rotation.y=a+st*.5;pose.makeRotationY(g.rotation.y-st*.5).setPosition(g.position)
  })
 }
 rainShelter(root,frames,plazaKids);
 visitor(-36,9,0x28b2c7,1.16,'bubbles');
 visitor(-33,10,coral,.74,'bubbles').rotation.y=-1;
 const wand=group('bubble-wand',-35.54,2.22,9.8,()=>jn(0xff9273,0,0,0,.27,.049));
 frames.push(()=>wand.visible=!window.__wxSnow);
 for(let j=0;j<16;j++){
  const b=group('soap-bubble',0,0,0,()=>{
   jn(j%2?0x86f4ff:0xffbde7,0,0,0,.37,.032);
   ball(white,-.17,.2,0,.079);ball(0x65fbef,.14,-.28,0,.126,.045,.049)
  });
  frames.push(t=>{
   b.visible=!window.__wxSnow;const k=(t*.18+j*.061)%1;
   b.position.set(-35.54+4*k+Math.sin(j*3)*k*3,2.2+k*(4+j%5),9.8+k*4+Math.sin(t+j)*k);
   b.scale.setScalar((.58+j%4*.28)*Math.min(1,k*9,(1-k)*8))
  })
 }
 for(let [x,z,col] of [[-18,12,0xe78841],[-8,16,0x38a4a9],[4,11,0xeb6655]]){
  W(0xffe1aa,x,.2,z,7,.07,6);
  for(let j=-3;j<=3;j++)W(col,x+j,.25,z,.21,.02,6);
  for(let d of [-1,1]){
   W(col,x+1.46*d,2.1,z-1.65,4.74,.16,3.6,0,0,-d*.9);
   it(white,x+d*2.91,.29,z+.16,x,3.95,z+.16,.068)
  }
  visitor(x-1.6,z+.8,0x436abe,1,'sitting').rotation.y=1.2;
  visitor(x+1.6,z+.9,coral,1,'sitting').rotation.y=-1.26;
  visitor(x,z+.31,amber,.77,'sitting');
  W(0xa8643a,x,.49,z+1.66,1.69,.39,1.14);
  for(let d of [-1,1])De(white,x+d*.42,.82,z+1.63,.16,.29)
 }
 for(let j=0;j<3;j++){
  const x=-38+j*2.48,z=rim(x)-1.1;
  visitor(x,z,[coral,amber,0x24a9bb][j],1,'snacks');
  W(0xe43128,x-.49,1.12,z+.45,.53,.69,.25);W(white,x-.49,1.21,z+.59,.46,.17,.05);
  const snack=group('shrimp-cracker',0,0,0,()=>W(0xffdb80,0,0,0,.21,.09,.11));
  const gull=coastalGull(0,0,0,j);
  frames.push(t=>{
   const k=(t*.318+j*.331)%1,y=1.67+9*k-9*k*k;
   snack.visible=k<.51;snack.position.set(x+.36,y,z+.55+6*k);
   const arc=Yt*(k-.5);
   gull.position.set(x+.36+2.1*Math.sin(arc),4.05+1.6*(1-Math.cos(arc)),z+3.5+3.2*(1-Math.cos(arc)));
   gull.rotation.y=Math.atan2(-2.1*Math.cos(arc),-3.2*Math.sin(arc));
   gull.rotation.z=.16*Math.sin(t*8)
  })
 }

 // Patches of eelgrass, paired shells and shorebirds along the low-water flats.
 for(let j=0;j<290;j++){
  const x=J()*146-73,z=J()*72+2,y=sihwaBed(x,z);
  if(y<-6.91)continue;
  if(j%5===0){
   for(let k=0;k<6;k++){
    const a=x+J()*1.9-1,b=z+J()*1.6-.8;
    ae(We,xt([0x6c7942,0x65683f,0x576c45]),a,sihwaBed(a,b)+.05,b,.51,.104,.25,0,J()*3,0)
   }
  }else{
   for(let s of [-1,1])ae(We,s>0?0xffe2bb:0xc69374,x+.083*s,y+.052,z,.109,.064,.151,0,.37*s,.27*s)
  }
 }
 for(let j=0;j<18;j++){
  const x=Math.sin(j*46)*27-2,z=33+(j%7)*6;
  const bird=group('sandpiper',x,0,z,()=>{
   for(let s of [-1,1])De(0x9d5825,0,.22,s*.089,.023,.46);
   ball(white,0,.57,0,.35,.225,.195);ball(0x8b7f69,-.063,.68,0,.319,.146,.174);
   ball(0xb99a74,.238,.81,0,.157);it(0x242b34,.36,.84,0,.71,.79,0,.026)
  });
  frames.push((t,h)=>{
   let xx=x+1.7*Math.sin(t*.71+j),y=sihwaBed(xx,z);
   bird.visible=y>h-.05;
   if(bird.visible){bird.position.set(xx,y,z);bird.rotation.y=Math.cos(t*.71+j)>0?0:st;bird.rotation.z=-.48*Math.pow(Math.max(0,Math.cos(t*3.4+j)),6)}
  })
 }

 S2(root,frames,'sihwa');
 L2(root,frames,'sihwa');
 sihwaPeople(root,frames,group,ball,coastalGull);
 sihwaClams(group,frames,ball);
 seasonFx(root,frames);
}

function sihwaPeople(root,frames,group,ball,coastalGull){
 const white=0xfaf4df,ink=0x263847,skin=0xf0bb8e,boots=0x264763;
 const coats=[0xf55943,0x1b9897,0xffb438,0x557be8,0xb56495,0x1d7389];
 const up=new _t(0,1,0),delta=new _t;
 const line=(name,color,r,parent=root)=>group(name,0,0,0,()=>De(color,0,0,0,r,1),parent);
 const join=(rod,x,y,z,X,Y,Z)=>{
  delta.set(X-x,Y-y,Z-z);rod.scale.y=delta.length();
  rod.quaternion.setFromUnitVectors(up,delta.normalize());rod.position.set((x+X)/2,(y+Y)/2,(z+Z)/2)
 };
 const anglers=[],gatherers=[];
 function person(x,z,k,dig){
  const jacket=coats[k%6],phase=k*2.37;
  const g=group(dig?'sihwa-gatherer':'sihwa-angler',x,.08,z,()=>{
   for(let s of [-1,1]){
    De(ink,s*.19,.57,0,.143,.82);De(boots,s*.19,.28,.022,.17,.43);
    W(0x26353f,s*.19,.117,.1,.308,.23,.54);De(0xeac877,s*.19,.45,.015,.173,.097)
   }
   W(ink,0,.9,0,.63,.37,.44);
  });
  (dig?gatherers:anglers).push(g);
  const torso=group('vest',0,.91,0,()=>{
   ball(jacket,0,.37,0,.39,.48,.3);
   for(let s of [-1,1]){
    W(dig?0x1a6580:0xee6c25,s*.174,.417,.19,.28,.69,.17);
    W(white,s*.174,.49,.284,.28,.095,.05);
    W(ink,s*.174,.275,.28,.25,.143,.073);
    it(jacket,s*.29,.612,0,s*.33,.32,.39,.13);
    it(skin,s*.33,.32,.39,s*.14,.255,.71,.094);ball(white,s*.14,.26,.72,.114);
   }
   ball(skin,0,1.05,.04,.302,.345,.299);
   for(let d of [-1,1])ball(ink,d*.11,1.06,.312,.04);
   ball(ink,0,1.22,0,.324,.22,.315);
   De(jacket,0,1.317,.01,.351,.197);
   De(dig?0xe5ae58:jacket,0,1.241,.09,dig?.49:.394,.072);
   if(!dig){W(ink,0,1.066,.318,.463,.112,.058);W(0x44748b,0,.45,-.28,.44,.57,.18)}
  },g);
  const bucket=group('pail',x+.96,.08,z-.17,()=>{
   ha(dig?0x37a6b3:white,0,.33,0,.353,.263,.62);De(ink,0,.65,0,.304,.015);
   jn(0xf0c959,0,.64,0,.358,.038,st/2);
   if(dig)for(let j=0;j<5;j++)ball(0xd4c290,.17*Math.sin(j),.672,.17*Math.cos(j),.1,.072,.063)
  });
  if(dig){
   const rake=group('hoe',0,0,0,()=>{
    De(0xb37943,0,0,0,.052,1);W(0x8896a9,0,-.45,.13,.21,.094,.31);
    for(let v=-1;v<2;v++)W(ink,v*.085,-.48,.34,.034,.09,.24)
   },g);
   const shell=group('clam',0,0,0,()=>ball(0xffd699,0,0,0,.13,.072,.097),g);
   frames.push((t,sea)=>{
    const floor=sihwaBed(x,z),show=floor>sea+.59&&Kf.value<.45;
    g.visible=bucket.visible=show;if(!show)return;
    const tick=(t*.21+k*.371)%1,bend=.61+.43*Math.cos(tick*Yt);
    g.position.y=floor;bucket.position.y=sihwaBed(x+.96,z-.17);
    g.rotation.y=.35*Math.sin(phase)+.72*Math.pow(Math.sin(tick*st),8);
    torso.rotation.x=bend;
    let y=.91+.26*Math.cos(bend)-.72*Math.sin(bend),v=.26*Math.sin(bend)+.72*Math.cos(bend);
    join(rake,.14,y-.66,v+.17,.14,y+.22,v-.06);
    shell.visible=tick>.25&&tick<.56;shell.position.set(-.13,y,v+.12)
   });
  }else{
   const stick=group('rod',0,1.17,.69,()=>{
    for(let j=0;j<5;j++)De(j===4?0xff5635:ink,0,j*1.29+.63,0,.069-j*.009,1.32);
    ball(0xb1d9e7,.1,.42,.1,.152);De(0xf7c368,0,.85,0,.078,.18)
   },g);
   const thread=line('line',0xe3f5ec,.016),float=group('float',x,0,7,()=>{
    De(white,0,.08,0,.09,.44);ball(0xff481a,0,.34,0,.142,.186,.142)
   });
   const fish=group('catch',x,0,4,()=>{
    ball(0x72949a,0,-.425,0,.22,.49,.15);ball(0xbcdbe1,0,-.45,.055,.15,.422,.12);
    ball(ink,0,-.18,.128,.049);ha(0x3d738f,0,-.952,0,.05,.222,.27,5)
   });
   It(g,()=>{
    W(0xe5dfce,-1.03,.32,-.35,.92,.62,.67);
    W(0x21596e,-1.03,.69,-.35,1,.17,.73)
   });
   const castBed=sihwaBed(x,z+8.46);
   frames.push((t,sea)=>{
    const active=sea>castBed+.15;
    g.visible=bucket.visible=thread.visible=float.visible=active;
    if(!active){fish.visible=false;return}
    const a=(t+phase)%13,hoist=Math.max(0,Math.sin((a-7)*Math.PI/4))*(a>7&&a<11?1:0);
    const tilt=.93+.046*Math.sin(2*t+phase)-.62*hoist-.38*Math.exp(-((a-1)**2)*4.3);
    torso.rotation.x=.09-.12*hoist+.045*Math.sin(t*1.4+phase);
    stick.rotation.x=tilt;
    const endY=1.25+6.39*Math.cos(tilt),endZ=z+.69+6.39*Math.sin(tilt);
    const h=sea+.05+.12*Math.sin(4.25*t+k),b=h+(endY-1.83-h)*hoist;
    const fz=z+9.14+Math.sin(t*.65+k)*.68-(5.3*hoist);
    const fx=x+(-68.8+3.35*k-x)*(1-hoist)+Math.sin(t*.73+phase)*.46;
    float.position.set(fx,b,fz);join(thread,x,endY,endZ,fx,b,fz);
    fish.visible=hoist>.2;fish.position.set(fx,b-.03,fz);fish.rotation.z=.35*Math.sin(t*13+k)
   })
  }
 }

 for(let k=0;k<4;k++)person(-69+3.45*k,-.62-(k%2)*.51,k,false);
 for(let [j,p] of [[-28,10],[-24.5,9],[-21,17],[-10,14],[-7.5,15.5],[-3,22],[0,25],[3,39],[-9,38],[31,15],[34,23],[43,38],[47,32],[-31,34],[29,44],[-19,51]].entries())person(p[0],p[1]+24,j,true);
 // Update all entry points after the actors have evaluated this frame's water level.
 const shown=actor=>actor.visible;
 let fishing,harvesting;
 frames.push(()=>{
  const fish=anglers.some(shown),dig=gatherers.some(shown);
  if(fish===fishing&&dig===harvesting)return;
  fishing=fish;harvesting=dig;
  document.body.classList.toggle('siFishing',fish);
  document.body.classList.toggle('siHarvesting',dig);
  me('#siCast').hidden=!fish;me('#siDig').hidden=!dig
 });
 for(let j=0;j<13;j++){
     const bird=coastalGull(0,0,0,j*2.4);
  frames.push(t=>{
   const a=t*(.125+j*.002)+j*2.4;
   bird.position.set(22*Math.sin(a)+j*7-48,7+Math.sin(t+j)*1.3+(j%3)*1.37,15+16*Math.cos(a)+(j%4)*9);
   bird.rotation.set(0,Math.atan2(-22*Math.cos(a),16*Math.sin(a)),-.12*Math.sin(t+j))
  })
 }
}

const SI_SEASONS=[
 ['겨울','우럭·망둥어','한겨울에는 수온이 낮아 입질이 뜸해요. 우럭과 망둥어가 겨울철 대표 어종이에요.'],
 ['봄','우럭·광어·노래미','물이 따뜻해지는 봄에는 바닥 가까이 사는 우럭과 광어, 노래미가 관심 어종이에요.'],
 ['여름','숭어·붕장어·망둥어','여름에는 숭어 떼가 수면 가까이 보이기도 해요. 붕장어와 망둥어도 여름철 어종이에요.'],
 ['가을','고등어·삼치·학공치','가을에는 고등어와 삼치가 먹잇감을 따라 들어오기도 해요. 무리가 머무는 시기는 해마다 달라요.']
];
function sihwaSeason(date){return SI_SEASONS[Math.floor(Number(date.slice(5,7))%12/3)]}
window.sihwaSeason=sihwaSeason;
function sihwaTime(type){
 const match=Nt.events.filter(e=>e[2]===type);
 return match.find(e=>e[0]>=zi.rise&&e[0]<zi.set)||match[0]
}
function sihwaJump(type,spot){
 if((spot==='fish'&&me('#siCast').hidden)||(spot==='dig'&&me('#siDig').hidden))return;
 if(!spot||spot==='flat'){
  const item=sihwaTime(type);if(!item)return;
  zl(item[0]);_i(false)
 }
 if(spot==='dig')Ot?.view([-8,-2.9,39],[41,50,110],innerWidth<580?3.4:4.45);
 else if(spot==='fish')Ot?.view([-62,.8,3],[66,34,111],innerWidth<580?2.75:4.3);
 else Ot?.reset();
}
function sihwaPanel(){
 const el=me('#siBar');if(!el||Zt.id!=='sihwa')return;
 const [name,fish,detail]=sihwaSeason(an);
 const late=lt<zi.rise||lt>=zi.set;
 const next=Nt.list.find(e=>e[0]>lt);
 const text=next?(next[0]>=1440?'내일 ':'')+ln(next[0])+(next[2]?' 만조':' 간조'):'다음 물때 미제공';
 const key=[an,late,text,Math.floor(lt),Wt].join();
 if(el.dataset.key===key)return;
 el.dataset.key=key;
 me('#siTime').textContent=an.slice(5).replace('-','/')+' '+ln(Math.floor(lt))+' 기준 · '+(next?'다음 ':'')+text;
 me('#siFish').textContent=name+' 어종  '+fish;
 me('#siTitle').textContent=an.slice(5).replace('-','/')+' '+name+' 어종';
 me('#siText').textContent=detail;
 me('#siDig').textContent='해루질 풍경';
 me('#siState').textContent=late?'일몰 후와 일출 전에는 갯벌에 들어가지 마세요.':next?.[2]?'밀물 구간에는 갯골을 따라 물이 먼저 차올라요.':'물이 빠지는 중에도 퇴로와 현장 통제를 확인하세요.';
 for(const [k,t] of [['Low',0],['High',1]]){
  const b=me('#si'+k),item=sihwaTime(t);
  b.disabled=!item;b.textContent=(t?'만조':'간조')+(item?' '+ln(item[0]):' 없음');
  b.onclick=()=>sihwaJump(t)
 }
 me('#siInfo').onclick=()=>os(me('#siGuide'));
 me('#siDig').onclick=()=>{me('#siGuide').close();sihwaJump(0,'dig')};
 me('#siCast').onclick=()=>{me('#siGuide').close();sihwaJump(1,'fish')};
}

function L2(i,e,nm){let t={value:0},n=new On(330,nm==="sihwa"?90:110,310,195);n.rotateX(-st/2),n.translate(0,0,nm==="sihwa"?45:55);let r=n.getAttribute("position"),s=nm==="sihwa"?sihwaBed:regionalFlat(nm),a=[];D2(i,e,s);for(let l=0;l<r.count;l++){let u=r.getX(l),f=r.getZ(l),d=s(u,f);r.setY(l,d);let h=new ze(nm==="sihwa"?(f<4?0xd5b481:0xb39676):f<6.2+2.3*Math.cos(u*.083)?14992523:10650213).multiplyScalar(.73+.31*J()+.096*Math.sin(f*3.12+Math.sin(u)));a.push(h.r,h.g,h.b)}n.setAttribute("color",new dt(a,3)),n.computeVertexNormals();let o=new ir({vertexColors:!0});o.onBeforeCompile=l=>{l.uniforms.waterLevel=t,l.vertexShader=`varying vec3 ground;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
ground=position;`),l.fragmentShader=`varying vec3 ground;uniform float waterLevel;
`+l.fragmentShader.replace("#include <opaque_fragment>",`
    float edge=ground.y-waterLevel;
    float wet=1.-smoothstep(.02,1.7,edge);
    outgoingLight*=.52+.48*smoothstep(.02,1.7,edge);
    float pud=sin(ground.x*.17+sin(ground.z*.23)*2.6)*sin(ground.z*.21+sin(ground.x*.13)*2.2);
    ${nm==="sihwa"?`
    float strand=sin(ground.z*2.1+sin(ground.x*.21+ground.z*.09)*1.8);
    outgoingLight*=.995+.02*pud+.013*strand;
    `:`float pool=smoothstep(.18,.78,pud)*(1.-smoothstep(.05,.85,edge));outgoingLight=mix(outgoingLight,vec3(.42,.63,.70),pool*.34);`}
    float creek=abs(sin(.142*ground.x+.54*sin(.21*ground.z)+.23*sin(.36*ground.z+.06*ground.x)));
    float runnel=(1.-smoothstep(.02,.45,creek))*smoothstep(4.,12.,ground.z);
    outgoingLight=mix(outgoingLight,vec3(.19,.28,.29),runnel*(.08+.12*wet));
    outgoingLight+=vec3(.14,.19,.21)*runnel*wet*max(0.,pud);
    if(edge<.072)outgoingLight=mix(outgoingLight,vec3(.86,.79,.59),.55);
    #include <opaque_fragment>`)};let c=new Et(n,o);c.name="masian-bed",c.receiveShadow=!0,i.add(c),ts.push(c),e.push((l,u)=>{t.value=u});for(let l=0;l<360;l++){let u=J()*132-66,f=1+J()*47;ae(sn,xt([5460042,8416084,13942431]),u,s(u,f),f,.09+J()*.39,.12+J()*.26,.23+J()*.34)}if(nm==="sihwa")return;
 for(let j=0;j<420;j++){
  const x=-99+(j*77.363)%198,z=14+(j*37.171)%77,y=s(x,z);
  ae(We,j%3===0?0x978673:0xd2b795,x,y+.038,z,.086+j%5*.04,.076,.114)
 }
 for(let l of[-1,1]){W(mi,l*23,-.09,7,2.77,.53,14.5);for(let u=0;u<14;u++)if(W(14922617,l*23,.21,u+.21,2.8,.14,.89),u%2===0)for(let f of[-1,1])De(mi,l*23+f*1.2,-3,u,.12,8)}ki(nm==="masian"?"MASIAN":nm.toUpperCase(),-8,.21,-.55,1.42,ie)}function sihwaBurrows(root,frames,homes,crabs,bed=sihwaBed){
 const hides=homes.map(()=>-100);
 for(const [x,z] of homes){
  const y=bed(x,z);
  ae(We,0x987554,x,y+.027,z,.86,.127,.68);
  ae(We,0x493329,x,y+.098,z,.59,.083,.46)
 }
 let time=0,water=0,down;
 frames.push((t,h)=>{time=t;water=h});
 const canvas=window.__mgSurface;
 const tap=e=>{
  const start=down;down=null;
  if(!start||e.pointerId!==start.id||Math.hypot(e.clientX-start.x,e.clientY-start.y)>7)return;
  const r=canvas.getBoundingClientRect(),cam=window.__mgCam;
  const u=(e.clientX-r.left)*2/r.width-1,v=1-2*(e.clientY-r.top)/r.height;
  const a=new _t(u,v,-1).unproject(cam),b=new _t(u,v,1).unproject(cam).sub(a);
  let y=-3,x,z;
  for(let j=0;j<7;j++){
   const d=(y-a.y)/b.y;x=a.x+d*b.x;z=a.z+d*b.z;
   if(z<0||z>96)return;
   y=bed(x,z)
  }
  if(y<water||(bed===sihwaBed&&z<30*Math.sqrt(Math.max(0,1-((x+14)/44)**2))))return;
  homes.forEach(([hx,hz],j)=>{
   const dist=Math.hypot(hx-x,hz-z);
   if(dist<26&&crabs[j].visible&&time-hides[j]>4)hides[j]=time+dist*.012
  })
 };
 if(canvas){
  canvas.addEventListener('pointerdown',e=>down=e.isPrimary&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY}:null);
  canvas.addEventListener('pointermove',e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>7)down=null});
  canvas.addEventListener('pointercancel',()=>down=null);
  canvas.addEventListener('pointerup',tap)
 }
 return hides
}
function sihwaClams(group,frames,ball){
 for(let j=0;j<27;j++){
  const x=j<7?-15+j*3.4:-91+((j*47)%181),z=j<7?34+j%3*5:33+(j*17)%39,y=sihwaBed(x,z);
  const shell=group('razor-clam',x,y,z,()=>{
   De(0xa7673b,0,.38,0,.206,.78);
   De(0xeabd7d,0,.48,0,.19,.81);
   for(let d of [-1,1]){
    De(0xffe6bb,d*.092,.87,0,.087,.23);
    De(0x70462f,d*.092,.99,0,.055,.019)
   }
   for(let k=0;k<4;k++)De(0xf2cb91,0,.12+k*.16,0,.217,.031)
  });
  const jet=group('clam-spray',x,y+1,z,()=>{
   for(let k=0;k<12;k++){
    const f=k/12;
    ball(k%3?0x87eaff:0xf4ffff,f*.54,f*2.4,.07*Math.sin(k),.062,.13,.063)
   }
  });
  frames.push((t,h)=>{
   const a=(t+j*3.17)%7.4;
   shell.visible=y>h+.14&&a<4.4;
   jet.visible=shell.visible&&a>1.7&&a<2.79;
   if(!shell.visible)return;
   shell.position.y=y-.99*Math.max(0,1-a*2,(a-3.9)*2);
   if(jet.visible){
    const p=(a-1.7)/1.09;
    jet.scale.set(.42+p,Math.sin(st*p),.74);
    jet.position.y=y+.98-.91*p*p;jet.rotation.y=j*2.1
   }
  })
 }
}

function D2(i,e,t){let n=new ft;n.name="intertidal-crabs",i.add(n);let r=[[-5,11],[1,9],[-11,13],[-8,8],[9,12],[17,14],[-17,17],[14,21],[1,26],[17,32],[-6,36],[3,18],[-15,22],[-27,11],[23,29],[33,18],[-9,28],[26,9]],s=[],a=[],o=[];if(t===sihwaBed)for(let x of [-78,-51,53,79])for(let k=0;k<4;k++)r.push([x+k*3,6+k*6]);for(let[g,m]of r){if(t===sihwaBed)m+=29;let p=new ft,S=.55+J()*.47,_=xt([13518881,14113830,10241584,11617563]);n.add(p),p.scale.setScalar(S),s.push(p),o.push([g,m]),It(p,()=>{ae(We,_,0,.45,0,.63,.33,.48),ae(We,15963475,0,.36,.09,.54,.23,.46);for(let T of[-1,1])it(_,.17*T,.54,.26,.22*T,.82,.32,.058),ae(We,2433305,.22*T,.82,.32,.096,.109,.097),ae(We,ie,.22*T,.85,.4,.031,.039,.032),it(_,T*.42,.39,.17,T*.75,.49,.57,.092),ae(We,16020528,.77*T,.54,.62,.21,.15,.19),ae(We,_,.72*T,.58,.79,.072,.087,.19,0,-T*.42),ae(We,_,.91*T,.59,.79,.078,.086,.2,0,T*.28)});let y=new er(Gt,Jf,16);y.castShadow=!0,y.frustumCulled=!1,p.add(y),a.push(y);for(let T=0;T<16;T++)y.setColorAt(T,new ze(_))}const hides=sihwaBurrows(i,e,o,s,t);
let c=new _t(0,1,0),l=new et,u=new Ht,f=new _t,d=new _t,h=new _t;function x(g,m,p,S){f.subVectors(S,p),h.set(.061,f.length(),.061),u.setFromUnitVectors(c,f.normalize()),d.addVectors(p,S).multiplyScalar(.5),g.setMatrixAt(m,l.compose(d,u,h))}e.push((g,m)=>{s.forEach((p,S)=>{let[_,y]=o[S],T=g*(.7+S*.032)+S*5,A=_+2.1*Math.sin(T),E=y+.73*Math.sin(T*.8),R=t(A,E);if(p.visible=R>m+.16,!p.visible)return;if(hides){
 const age=g-hides[S],run=age<0?0:Math.min(1,age/.43,Math.max(0,(4-age)/.66));
 const sink=age<0?0:Math.max(0,Math.min(1,(age-.35)/.23,(3.54-age)/.22));
 A+=(_-A)*run;E+=(y-E)*run;R=t(A,E)-sink*1.62;
 if(sink>=1){p.visible=false;return}
}
p.position.set(A,R+.044*Math.cos(12*g+S),E),p.rotation.set(Math.atan2(t(A,E-.35)-t(A,E+.35),.7),.17*Math.sin(T),Math.atan2(t(A+.35,E)-t(A-.35,E),.7));let b=a[S];for(let v=0;v<8;v++){let P=v<4?1:-1,U=v%4-1.5,O=g*12+v*st+(P<0?st:0),B=new _t(P*(.73+.13*Math.cos(O)),.52+.08*Math.sin(O),U*.32);x(b,v*2,new _t(P*.4,.36,U*.14),B),x(b,v*2+1,B,new _t(P*.98+.19*Math.cos(O),.044+.22*Math.max(0,Math.sin(O)),U*.41))}b.instanceMatrix.needsUpdate=!0})})}var U2={host:"mulgyeolmap.com",client:"ca-pub-1629094444317889",slot:"6599997398",ready:!0};function Lh(i=U2){if(!i.ready||window.location?.protocol!=="https:"||window.location.hostname!==i.host||!/^ca-pub-\d{16}$/.test(i.client)||!/^\d+$/.test(i.slot))return!1;let e=document.querySelector("#demoBanner"),t=document.createElement("ins");t.className="adsbygoogle",t.dataset.adClient=i.client,t.dataset.adSlot=i.slot,e.hidden=!1,t.style.display="none",e.append(t),e.setAttribute("aria-label","\uAD11\uACE0"),setInterval(()=>{if(t.dataset.adStatus==="filled"){t.style.display="inline-block";let r=e.querySelector(".relayAd");r&&(r.style.display="none")}},1500),document.querySelector(".previewOption").hidden=!0,document.body.classList.add("liveAd");let n=document.createElement("script");return n.async=!0,n.crossOrigin="anonymous",n.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+i.client,n.onerror=()=>{},n.onload=()=>{(window.adsbygoogle=window.adsbygoogle||[]).push({})},document.head.append(n),!0}var me=i=>document.querySelector(i),Bt=(i,e)=>me(i).onclick=e,Fh={MapPin:oc,ChevronDown:Kl,ChevronLeft:$l,ChevronRight:jl,Info:sc,Maximize:lc,Minimize:cc,Plus:pc,Minus:fc,LocateFixed:ac,Play:hc,Pause:dc,X:_c,TrendingUp:gc,TrendingDown:xc,Check:Jl,Waves:Sa,Eye:rc,EyeOff:ic};Object.assign(Fh,{Binoculars:Zl,Cloud:nc,Sun:mc,CloudRain:ec,CloudSnow:tc,CloudFog:Ql,Moon:uc});var Vi=i=>Yl(Fh[i],{width:22,height:22,"aria-hidden":!0,"stroke-width":2.1});document.querySelectorAll("[data-i]").forEach(i=>i.replaceWith(Vi(i.dataset.i)));var rs=[["incheon","\uC778\uCC9C","\uC6D4\uBBF8\uB3C4","\uC11C\uD574",128],["masian","\uC778\uCC9C","\uB9C8\uC2DC\uC548 \uAC2F\uBC8C","\uC11C\uD574",531],["sihwa","안산","시화방조제","서해",669],["daebudo","\uC548\uC0B0","\uB300\uBD80\uB3C4","\uC11C\uD574",617],["jebudo","\uD654\uC131","\uC81C\uBD80\uB3C4","\uC11C\uD574",733],["anmyeondo","\uD0DC\uC548","\uC548\uBA74\uB3C4","\uC11C\uD574",849],["ganghwa","\uAC15\uD654","\uB3D9\uB9C9\uD574\uBCC0","\uC11C\uD574",915],["busan","\uBD80\uC0B0","\uAD11\uC548\uB9AC","\uB0A8\uD574",76],["haeundae","\uBD80\uC0B0","\uD574\uC6B4\uB300","\uB0A8\uD574",214],["yeosu","\uC5EC\uC218","\uB3CC\uC0B0","\uB0A8\uD574",270],["mokpo","\uBAA9\uD3EC","\uBAA9\uD3EC\uD56D","\uC11C\uD574",326],["jeju","\uC81C\uC8FC","\uC81C\uC8FC\uD56D","\uC81C\uC8FC\uB3C4",964],["sokcho","\uC18D\uCD08","\uC18D\uCD08\uD56D","\uB3D9\uD574",429]].map(([i,e,t,n,r])=>({id:i,city:e,name:t,coast:n,seed:r,title:e+" "+t})),zi,Ot,Zt,pr,Nt,Hn,Qn,an,lt,Wt=!0,mr=!1,Dh=0,Qf,q2=mu(({w:i,a:e,live:t,loading:n,model:r,time:s})=>{window.__wxSnow=!!r.snow,window.__wxRain=!!r.rain,window.__wxMissing=!i;let a=(f,d)=>Number.isFinite(f)?Math.round(f)+d:"\uC790\uB8CC \uC5C6\uC74C",o=r.glyph==="Sun"&&(lt<zi.rise||lt>zi.set)?"Moon":r.glyph,c=me("#weather"),l=document.createElement("span");l.textContent=i?r.name+" "+a(i.temperature_2m,"\xB0"):n?"\uB0A0\uC528 \uD655\uC778 \uC911":"\uB0A0\uC528 \uC790\uB8CC \uC5C6\uC74C \u21BB";let u=l;c.title=i?"\uC2DC\uAC04\uBCC4 \uB0A0\uC528 \uC608\uBCF4":n?"\uB0A0\uC528 \uBD88\uB7EC\uC624\uB294 \uC911":"\uB20C\uB7EC\uC11C \uB2E4\uC2DC \uBD88\uB7EC\uC624\uAE30";c.replaceChildren(...i?[Vi(o),u]:[u]),me("#weatherSite").textContent=Zt.title+(t?" \xB7 \uD604\uC7AC":" \xB7 \uC120\uD0DD \uC2DC\uAC04\uB300"),me("#weatherText").textContent=[i?"\uB0A0\uC528 "+s.replace("T"," ")+" KST":"\uB0A0\uC528 \uC790\uB8CC \uC5C6\uC74C",i?r.name+" "+a(i.temperature_2m,"\xB0C")+" \xB7 \uBC14\uB78C "+a(i.wind_speed_10m,"km/h"):"",Number.isFinite(i?.precipitation)?"\uB2E4\uC74C 1\uC2DC\uAC04 \uAC15\uC218\uB7C9 "+i.precipitation+"mm":""].filter(Boolean).join(`
`),Ot?.weather(r)});function os(i){let e=me("dialog[open]");e&&e.close(),e!==i&&(i.id!=="dates"&&_i(!1),i.show())}document.addEventListener("pointerdown",i=>{let e=me("dialog[open]");e&&!e.contains(i.target)&&!i.target.closest("#select,#weather,#help,#spots,#safety,#date")&&e.close()});document.addEventListener("keydown",i=>{i.key==="Escape"&&me("dialog[open]")?.close()});Bt("#weather",()=>{window.__wxMissing?window.__wxRetry?.():os(me("#weatherInfo"))});var In=me("#plot"),Nh=me("#marks"),ma=me("#cursor"),Uh,Hi,xa,is;function tu(){if(!Nt||!In.clientWidth)return;Hi=In.clientWidth,Uh=In.clientHeight,xa=Uh-22;let i=s=>Hi*s/1440;is=s=>xa-9-Nt.percent(s)*(xa-41);let e="M0 "+is(0);for(let s=2;s<=1440;s+=2)e+="L"+i(s).toFixed(2)+" "+is(s).toFixed(2);let t='<defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#33acff" stop-opacity=".36"/><stop offset="1" stop-color="#57d8ff" stop-opacity=".06"/></linearGradient></defs>',n="";for(let s=0;s<=24;s+=Hi<550?4:3){let a=i(s*60);t+='<path d="M'+a+" 29 V"+xa+'" stroke="#acc3d2" stroke-opacity=".54" stroke-dasharray="3 4"/>',n+='<span style="bottom:0;left:'+a+'px">'+String(s).padStart(2,"0")+"\uC2DC</span>"}t+='<path d="'+e+"V"+xa+'H0Z" fill="url(#fill)"/><path d="'+e+'" stroke="#1688eb" stroke-linecap="round" stroke-width="2.8" fill="none"/>';let r=[-100,-100];for(let[s,a,o]of Nt.events){let c=i(s),l=is(s);t+='<circle cx="'+c+'" cy="'+l+'" r="4.8" fill="'+(o?"#0a70dd":"#19889d")+'" stroke="white" stroke-width="2"/>';let u=Math.max(29,Math.min(Hi-29,c));u-r[o]<63||(r[o]=u,n+='<span class="event '+(o?"":"low")+'" data-t="'+s+'" style="left:'+u+"px;top:"+(l-25)+'px">'+(o?"\uB9CC\uC870 ":"\uAC04\uC870 ")+ln(s)+"</span>")}me("#graph").innerHTML=t,Nh.innerHTML=n,Oh()}function Oh(){if(me("#details").hidden||!is)return;let i=lt/1440*Hi,e=is(lt);In.setAttribute("aria-valuenow",lt),In.setAttribute("aria-valuetext",ln(lt)+" "+Math.round(Nt.points[lt])+"cm"),ma.style.left=i+"px",ma.firstChild.textContent=ln(lt),ma.firstChild.style.left=Math.max(14-i,Math.min(0,Hi-i-14))+"px",ma.lastChild.style.top=e-17+"px",Nh.querySelectorAll(".event").forEach(t=>{let n=Math.abs(parseFloat(t.style.left)-i)<68;t.style.visibility=n?"hidden":"inherit",n&&Math.abs(Number(t.dataset.t)-lt)<6&&(ma.firstChild.textContent=t.textContent)})}function ss(i,e=!1){lt=Math.max(0,Math.min(1439,Math.floor(i)));let t=Nt.list.find(o=>o[0]>lt),n=!!t?.[2],r=Nt.events.find(o=>o[0]===lt);me("#waterLabel").textContent=Nt.ten?"\uC218\uC704 \uC608\uBCF4":"\uCD94\uC815 \uC218\uC704",me("#now").hidden=Wt,me("#live").classList.toggle("current",Wt);let s=Gn()[0];me("#mode").textContent=Wt?"\uD604\uC7AC \xB7 KST":(an===s?"":an.slice(5).replace("-","/")+" ")+(mr?"\uC7AC\uC0DD \uC911":"\uC120\uD0DD \uC2DC\uAC01"),document.activeElement!==me("#clock")&&(me("#clock").value=ln(lt));for(let o of document.querySelectorAll("#presets button"))o.setAttribute("aria-pressed",String(!Wt&&+o.dataset.minute===lt));me("#phase").className=n?"":"down",me("#phase").replaceChildren(Vi(r?"Waves":n?"TrendingUp":"TrendingDown"),r?r[2]?"\uB9CC\uC870":"\uAC04\uC870":n?"\uBC00\uBB3C":"\uC370\uBB3C"),me("#phase").title=r?"":n?"\uBB3C\uC774 \uB4E4\uC5B4\uC624\uACE0 \uC788\uC5B4\uC694":"\uBB3C\uC774 \uBE60\uC9C0\uACE0 \uC788\uC5B4\uC694";me("#tideGuide").textContent=r?(r[2]?"지금 만조예요 · 물이 가장 높아요":"지금 간조예요 · 물이 가장 낮아요"):t?(n?"지금 물이 들어오고 있어요 · "+(t[0]>=1440?"내일 ":"")+ln(t[0])+"에 만조가 돼요":"지금 물이 빠지고 있어요 · "+(t[0]>=1440?"내일 ":"")+ln(t[0])+"까지 계속 빠져요"):"";let a=t?t[0]-lt:0;(Zt.id==="masian"||Zt.id==="sihwa")&&(me("#turn").textContent=n?"\uBC00\uBB3C \uC608\uBCF4 \xB7 \uC218\uC704 \uC0C1\uC2B9 \uC911":t?(t[0]>=1440?"\uB0B4\uC77C ":"")+ln(t[0])+" \uAC04\uC870 \uD6C4 \uC0C1\uC2B9 \uC608\uBCF4":"\uB2E4\uC74C \uAC04\uC870 \uC790\uB8CC \uC5C6\uC74C"),me("#next").textContent=t?(n?"\uB9CC\uC870 ":"\uAC04\uC870 ")+ln(t[0]):"\uB2E4\uC74C \uC608\uBCF4 \uC5C6\uC74C",me("#until").textContent=t?(a>=60?Math.floor(a/60)+"\uC2DC\uAC04 ":"")+(a%60?a%60+"\uBD84 ":"")+"\uD6C4":"",Oh(),Bh(Wt?Gn()[2]:0,e),q2(Zt,an,lt,Wt),window.__mgInfo?.(Zt,an,lt,Wt,Nt,zi,ln),Zt.id==="sihwa"&&sihwaPanel()}function Bh(i,e=!1){let{h:t,p:n}=cu(Nt,lt,i);n=Math.min(1,Math.max(0,(n-.04)/.81));me("#live time").textContent=ln(lt)+":"+va(i),me("#height").textContent=Math.round(t),Ot?.setTide(n,(lt+i/60)/60,e,zi)}function zl(i){!Nt||!Number.isFinite(i)||(Ot?.leaveVista(),as(),Wt=!1,ss(i,!0))}function _i(i){me("#details").hidden=!i,me("#expand").setAttribute("aria-expanded",String(i)),i&&tu()}Bt("#expand",()=>_i(me("#details").hidden));me("#view").addEventListener("pointerdown",()=>_i(!1));me("#clock").onfocus=()=>{mr&&as()};me("#clock").onchange=i=>zl(i.target.valueAsNumber/6e4);me("#clock").onblur=i=>{Nt&&(i.target.value=ln(lt))};function F2(){zi=Ma(an,ba[Zt.id]);let i={rise:zi.rise,gold:zi.set-25,set:zi.set,dusk:zi.set+15,night:1260};for(let[e,t]of Object.entries(i)){let n=me("#"+e);n.dataset.minute=t,n.dataset.label||(n.dataset.label=n.textContent),n.innerHTML=n.dataset.label+" <small>"+ln(t)+"</small>",n.onclick=()=>{zl(t),_i(!1),document.body.classList.contains("skyOrbit")||Ot?.scenic(e,Zt.id)}}}function as(){mr&&Nt&&(me("#mode").textContent=(an===Gn()[0]?"":an.slice(5).replace("-","/")+" ")+"\uC120\uD0DD \uC2DC\uAC01"),mr=!1,cancelAnimationFrame(Qf),me("#play").replaceChildren(Vi("Play")),me("#play").setAttribute("aria-label","\uD558\uB8E8 \uC7AC\uC0DD"),me("#play").title="\uD558\uB8E8 \uC7AC\uC0DD"}function gi(i,e,t=!1){Ot?.leaveVista(),as(),an=i,Wt=t,lt=e,Nt=fu(pr,i);let n=new Date(i),r=Gn()[0]===an;me("#date").textContent=(r?"\uC624\uB298  ":i.slice(0,4)!==Gn()[0].slice(0,4)?i.slice(0,4)+". ":"")+(n.getUTCMonth()+1)+"\uC6D4 "+n.getUTCDate()+"\uC77C ("+"\uC77C\uC6D4\uD654\uC218\uBAA9\uAE08\uD1A0"[n.getUTCDay()]+")",me("#prev").disabled=i<=Hn,me("#after").disabled=i>=Qn,me("#low").textContent="\uCD5C\uC800 "+Math.round(Nt.low)+"cm",me("#high").textContent="\uCD5C\uACE0 "+Math.round(Nt.high)+"cm",me("#source").textContent="\uAD6D\uB9BD\uD574\uC591\uC870\uC0AC\uC6D0 "+(Zt.id==="masian"?"\uC601\uC885\uC655\uC0B0(\uC778\uADFC \uC9C0\uC810)":Zt.id==="sihwa"||Zt.id==="daebudo"||Zt.id==="jebudo"?"\uC548\uC0B0(\uC778\uADFC \uC9C0\uC810)":Zt.id==="anmyeondo"?"\uBC29\uD3EC\uD56D(\uC778\uADFC \uC9C0\uC810)":Zt.id==="ganghwa"?"\uB3D9\uB9C9\uD574\uBCC0":Zt.id==="haeundae"?"\uD574\uC6B4\uB300":Zt.city)+" \uC9C0\uC810\uC758 \uC870\uC11D\uC608\uBCF4\uB97C \uC0AC\uC6A9\uD569\uB2C8\uB2E4. "+(Nt.ten?"\uC774 \uB0A0\uC9DC\uB294 10\uBD84 \uAC04\uACA9 \uC608\uBCF4\uC640 \uACE0\xB7\uC800\uC870 \uAC12 \uC0AC\uC774\uB97C \uC120\uD615 \uBCF4\uAC04\uD588\uC2B5\uB2C8\uB2E4.":"\uC774 \uB0A0\uC9DC\uB294 \uACE0\xB7\uC800\uC870 \uC608\uBCF4 \uC0AC\uC774\uB97C \uCF54\uC0AC\uC778 \uACE1\uC120\uC73C\uB85C \uCD94\uC815\uD588\uC2B5\uB2C8\uB2E4.")+" \uC2E4\uC2DC\uAC04 \uC2E4\uCE21\uAC12\uACFC\uB294 \uCC28\uC774\uAC00 \uC788\uC2B5\uB2C8\uB2E4. \uC2DC\uAC01\uC740 \uD55C\uAD6D \uD45C\uC900\uC2DC(KST)\uC785\uB2C8\uB2E4. \uC81C\uACF5 \uAE30\uAC04\uC740 "+Hn+" ~ "+Qn+"\uC785\uB2C8\uB2E4.",F2(),tu(),ss(e,!0)}var qh=window.coastData||{};async function Hl(i){let e=++Dh,t=me("#notice");try{if(qh[i.id]??=await fetch((document.body?.dataset?.coast?"/mulgyeol/data/":"./data/")+(i.id==="sihwa"?"daebudo":i.id)+".json").then(o=>o.json()),e!==Dh)return;t.hidden=!0,Zt=i,me("#toFlat").hidden=me("#wolmidoNote").hidden=i.id!=="incheon",window.__nolLoad?.(i.id),pr=qh[i.id],me("#flatInfo").hidden=me("#flatKey").hidden=!["sihwa","masian","daebudo","jebudo","anmyeondo","ganghwa"].includes(i.id);let n=Object.keys(pr).sort();Hn=n[1],Qn=n.at(-2),me("#pick").min=Hn,me("#pick").max=Qn;let[r,s]=Gn(),a=Wt?r:an;return me("#location").textContent=i.title,a<Hn||a>Qn?(gi(a<Hn?Hn:Qn,s),t.textContent="\uC624\uB298 \uC608\uBCF4\uAC00 \uC5C6\uC5B4 \uC81C\uACF5 \uAE30\uAC04\uC758 \uAC00\uC7A5 \uAC00\uAE4C\uC6B4 \uB0A0\uC9DC\uB97C \uD45C\uC2DC\uD569\uB2C8\uB2E4.",t.hidden=!1,setTimeout(()=>t.hidden=!0,4500)):gi(a,Wt?s:lt,Wt),Ot?.change(i),_i(!1),!0}catch(n){console.error(n),t.textContent="\uD574\uC548 \uC815\uBCF4\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD588\uC2B5\uB2C8\uB2E4. \uB2E4\uB978 \uC9C0\uC5ED\uC744 \uC120\uD0DD\uD558\uAC70\uB098 \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694.",t.hidden=!1}}Bt("#select",()=>{me("#list").replaceChildren(...rs.map(i=>{let e=document.createElement("button"),t=document.createElement("small");return e.setAttribute("aria-current",Zt===i),t.textContent=i.coast,e.append(Vi(Zt===i?"Check":"MapPin"),i.title,t),e.onclick=()=>{me("#places").close(),Hh(i)||Hl(i)},e})),os(me("#places"))});Bt("#help",()=>os(me("#about")));var nu=me("#demoBanner"),kl=me("#previewToggle");kl.checked=!nu.hidden;kl.onchange=()=>{nu.hidden=!kl.checked};Bt("#dismissPreview",()=>{nu.hidden=!0,kl.checked=!1,me("#help").focus({preventScroll:!0})});window.__mgReady=()=>{if(window.__mgDone)return;window.__mgDone=!0;let o=document.querySelector("#mgLoading");requestAnimationFrame(()=>requestAnimationFrame(()=>{if(o){o.classList.add("done");setTimeout(()=>o.remove(),700)}let idle=window.requestIdleCallback||(f=>setTimeout(f,600));idle(()=>setTimeout(()=>Lh(),350))}))};setTimeout(()=>window.__mgReady(),4500);window.__mgFollow=n=>Ot?.follow(n);window.__mgResetView=()=>Ot?.reset();window.mgLandmarkView=p=>{
 const [x,z]=p.scene,h=p.height||4;
 Ot?.view([x,h*.42,z],[22,64,130],(innerWidth<560?1.85:2.7)*Math.min(1,17/h))
};
var N2={sihwa:[["비눗방울 광장",-35,10,3],["가족 캠핑",-12,14,3],["갈매기와 새우깡",-36,24,3],["시화나래휴게소",-38,-10,3],["조력공원",-4,-15,2],["조력발전소",50,-12,2],["달전망대",14,-13.7,2],["달과 토끼",-5,-10,4],["방조제 낚시 풍경","cast"],["간조 갯벌 전경","flat"],["맛조개와 꽃게",-6,42,3]],incheon:[["월미짱랜드 인형뽑기","claw"],["관람차 탑승","ride"],["월미빛등대",22,16,3.8],["국립인천해양박물관",-52,-22,2.8],["종이학 · 학공연장",-40,7.4,2.5],["\uC6D4\uBBF8 \uB180\uC774\uACF5\uC6D0",2,-21,1.53],["\uBC14\uC774\uD0B9\uACFC \uD68C\uC804\uBAA9\uB9C8",19,-20,2.44],["\uC778\uCC9C\uC0C1\uB959\uC791\uC804 \uAE30\uB150 \uC870\uD615\uBB3C",-21,3,3.8],["\uBC29\uD30C\uC81C \uACC4\uB2E8",-2,10,2.8]],busan:[["\uAD11\uC548\uB300\uAD50",5,42,1.38],["\uC138\uC77C\uB9C1 \uC694\uD2B8 \uB530\uB77C\uAC00\uAE30","sailing-yacht"],["\uBAA8\uD130\uC694\uD2B8 \uB530\uB77C\uAC00\uAE30","motor-yacht"],["\uAD11\uC548\uB9AC \uD574\uBCC0",0,6,2.3],["\uD574\uC548\uB3C4\uB85C",0,-10,2.6]],haeundae:[["\uC5D8\uC2DC\uD2F0",19,-23,1.47],["\uB204\uB9AC\uB9C8\uB8E8",-27,12,2.5],["\uC138\uC77C\uB9C1 \uC694\uD2B8 \uB530\uB77C\uAC00\uAE30","sailing-yacht"],["\uBAA8\uD130\uC694\uD2B8 \uB530\uB77C\uAC00\uAE30","motor-yacht"],["\uD574\uC6B4\uB300 \uD574\uBCC0",0,6,2.5],["\uD574\uC548\uB3C4\uB85C",0,-10,2.6]],masian:[["\uAC2F\uBC8C \uC0DD\uBB3C",-6,11,4.45],["\uAC2F\uBC8C\uACFC \uAC2F\uACE8 \uBAA8\uD615",8,24,1.66],["\uD574\uBCC0 \uC0B0\uCC45\uB85C",-19,6,2.73]],daebudo:[["\uAD6C\uBD09\uB3C4 \uB099\uC870\uC804\uB9DD\uB300",-40,21,2.2],["\uD0C4\uB3C4\uD56D \uD48D\uB825\uBC1C\uC804\uAE30",52,10,2.2],["\uBC29\uC544\uBA38\uB9AC \uD574\uBCC0",20,-3,2.6],["\uB300\uBD80\uD3EC\uB3C4 \uC870\uD615\uBB3C",-24,-24,2.6]],jebudo:[["\uC81C\uBD80\uB3C4 \uBC14\uB2F7\uAE38",8,24,2.2],["\uB9E4\uBC14\uC704",-40,22,2.2],["\uC81C\uBD80\uB3C4 \uB4F1\uB300",40,16,2.2],["\uD574\uC0C1\uCF00\uC774\uBE14\uCE74",42,10,2.4]],anmyeondo:[["\uD560\uBBF8\xb7\uD560\uC544\uBE44\uBC14\uC704",-29,26,2.4],["\uAF43\uC9C0\uD574\uBCC0",24,-3,2.6],["\uBC29\uD3EC\uD56D",52,12,2.4]],ganghwa:[["\uBD84\uC624\uB9AC\uB3C8\uB300",-38,14,2.4],["\uB3D9\uB9C9 \uAC2F\uBC8C\uCCB4\uD5D8\uC7A5",44,-12,2.6],["\uAC15\uD654 \uC778\uC0BC\xb7\uC21C\uBB34",60,-6,2.6]],sokcho:[["영금정",-45,19,2.55],["\uC18D\uCD08\uC544\uC774",0,-10,1.61],["\uD574\uBCC0 \uB4F1\uB300",24,17,2.38]],mokpo:[["\uC720\uB2EC\uC0B0",-8,-38,1.43],["\uC694\uD2B8 \uC120\uCC29\uC7A5",1,15,1.93],["\uB300\uAC8C",13,35,2.2]],yeosu:[["\uB3CC\uC0B0\uB300\uAD50",0,33,1.49],["\uD574\uC0C1 \uCF00\uC774\uBE14\uCE74",0,11,1.69],["\uB3CC\uBB38\uC5B4",26,46,2.2]],jeju:[["해녀와 테왁",0,27,3.5],["용두암",-41,13,3],["\uB3CC\uD558\uB974\uBC29",0,2,2.86],["\uD604\uBB34\uC554 \uC544\uCE58",-22,13,2.59],["\uD558\uC580 \uB4F1\uB300",25,26,2.34]]};function Vl(i=!1){if(Zt?.id==="sihwa")return sihwaJump(0);if(!["masian","jebudo","daebudo","ganghwa","anmyeondo"].includes(Zt?.id))return;let e=Nt.events.filter(t=>!t[2]).sort((t,n)=>t[1]-n[1])[0];e&&(zl(e[0]),_i(!1),i?Ot?.focus([-6,0,11],4.45):Ot?.reset())}Bt("#toFlat",async()=>{me("#places").close(),!Hh(rs[1],!0)&&await Hl(rs.find(i=>i.id==="masian"))&&Vl()});Bt("#safety",()=>os(me("#mudHelp")));Bt("#spots",()=>{Zt&&(me("#spotList").replaceChildren(...[["\uBC14\uB2E4 \uC804\uACBD"],...(window.__wxSnow?[["눈싸움과 눈사람","snowplay"]]:[]),...N2[Zt.id],...(Zt.id==="busan"?[["광안대교 불꽃쇼 다시보기","replay"]]:Zt.id==="haeundae"?[["해운대 드론쇼 다시보기","replay"]]:Zt.id==="incheon"?[["월미도 드론쇼 다시보기","replay"]]:[]),...([Zt.id==="sihwa"?['해루질 풍경','dig']:['busan','haeundae','sokcho'].includes(Zt.id)?['해변 공놀이',-14,3.4,4.5]:Zt.id==='incheon'?['등대길 기념사진',22,6,4.5]:['ganghwa','daebudo','masian','anmyeondo','jebudo'].includes(Zt.id)?['호미와 양동이',-19,-1.85,4.5]:['바닷가 기념사진',4,-1.46,4.5]])].map(([i,e,t,n])=>{let r=document.createElement("button");if(Zt.id==="sihwa"&&(e==="cast"||e==="dig"))r.dataset.activity=e;return r.textContent=i==="\uAC2F\uBC8C \uC0DD\uBB3C"?"\uAC2F\uBC8C \uC0DD\uBB3C \xB7 \uAC04\uC870 \uC2DC\uAC01\uC73C\uB85C \uC774\uB3D9":i,r.onclick=()=>{if(me("#landmarks").close(),i==="\uAC2F\uBC8C \uC0DD\uBB3C")return Vl(!0);if(Zt.id==="sihwa"){if(e==="cast")return sihwaJump(1,"fish");if(e==="flat"||e==="dig")return sihwaJump(0,e);if(i==="맛조개와 꽃게"){return Ot?.view([-6,-3,42],[21,69,82],4.44)}}if(e==="snowplay"){let [sx,sy,sz]=winterSpot(Zt.id);return Ot?.view([sx,sy+1.21,sz],[9,41,126],innerWidth<560?3.4:4.45)}if(e==="claw"||e==="ride")return window.WolmiPark?.open(e);if(e==="replay")return window.__coastReplay?.();if(typeof e=="string")return Ot?.follow(e);
 const views={"비눗방울 광장":[2,[15,66,133],3.95],"가족 캠핑":[1,[18,62,131],3.42],"갈매기와 새우깡":[2,[36,48,115],4.45],"시화나래휴게소":[4,[28,58,134],2.28],"조력공원":[2,[29,121,141],1.86],"달전망대":[13,[54,44,132],1.86],"달과 토끼":[3,[16,33,117],4.19],"조력발전소":[6,[42,79,154],1.69],"영금정":[3,[-132,74,84],2.12],"월미빛등대":[5.5,[62,45,140],2.64],"국립인천해양박물관":[5.4,[29,45,160],1.97],"등대길 기념사진":[1.24,[132,58,30],4.55],"종이학 · 학공연장":[6.15,[91,121,-146],2.82],"해녀와 테왁":[-1,[40,66,145],2.65],"돌문어":[-1,[40,72,152],2.89]};
 if(views[i]){let [y,off,zoom]=views[i];return Ot?.view([e,y,t],off,zoom*(innerWidth<560?.69:1))}n?Ot?.focus([e,0,t],n):Ot?.reset()},r})),os(me("#landmarks")))});var ga=me("#menus"),ns=me("#menuToggle");function kh(){let i=ga.inert;!i&&ga.contains(document.activeElement)&&ns.focus({preventScroll:!0}),ga.inert=!i;let e=i?"\uBA54\uB274 \uC228\uAE30\uAE30":"\uBA54\uB274 \uD45C\uC2DC";ns.setAttribute("aria-expanded",String(i)),ns.setAttribute("aria-label",e),ns.title=e+" (H)",ns.replaceChildren(Vi(i?"EyeOff":"Eye"))}ns.onclick=kh;document.addEventListener("keydown",i=>{i.repeat||i.ctrlKey||i.altKey||i.metaKey||i.isComposing||me("dialog[open]")||(i.key==="Escape"&&!ga.inert&&_i(!1),(i.code==="KeyH"||i.key==="Escape"&&ga.inert)&&kh())});for(let i of document.querySelectorAll("dialog"))i.querySelector(".close").onclick=()=>i.close(),i.addEventListener("click",e=>{let t=i.getBoundingClientRect();e.target===i&&(e.clientX<t.left||e.clientY<t.top||e.clientX>t.right||e.clientY>t.bottom)&&i.close()});Bt("#date",()=>{me("#pick").value=an,os(me("#dates"))});Bt("#apply",()=>{me("#pick").value&&me("#pick").reportValidity()&&(gi(me("#pick").value,lt),me("#dates").close())});Bt("#prev",()=>gi(yi(an,-1),lt));Bt("#after",()=>gi(yi(an,1),lt));Bt("#now",()=>{_i(!1);let[i,e]=Gn();i>=Hn&&i<=Qn?gi(i,e,!0):(Wt=!0,Hl(Zt||rs[0]))});Bt("#play",()=>{if(!Nt)return;if(Ot?.leaveVista(),mr){as();return}let i=Wt;Wt=!1,mr=!0,me("#play").replaceChildren(Vi("Pause")),me("#play").setAttribute("aria-label","\uC77C\uC2DC \uC815\uC9C0"),me("#play").title="\uC77C\uC2DC \uC815\uC9C0";let e=performance.now(),t=lt>=1438?0:lt;ss(t);function n(r){if(!mr)return;let s=t+Math.floor((r-e)*.03);s!==lt&&ss(s),me("#live time").textContent=ln(s)+":"+va(Math.floor(((r-e)*.03%1)*60)),s>=1439?as():Qf=requestAnimationFrame(n)}Qf=requestAnimationFrame(n)});function zh(i){if(!Nt)return;Ot?.leaveVista(),as(),Wt=!1;let e=Math.round((i.clientX-In.getBoundingClientRect().left)*1440/Hi);for(let[t]of Nt.events)Math.abs(e-t)*Hi/1440<5&&(e=t);ss(e)}In.onpointerdown=i=>{In.setPointerCapture(i.pointerId),zh(i)};In.onpointermove=i=>{In.hasPointerCapture(i.pointerId)&&zh(i)};In.onkeydown=i=>{let e={ArrowRight:10,ArrowLeft:-10,Home:-1440,End:1440}[i.key];e&&(i.preventDefault(),zl(lt+e))};Bt("#plus",()=>Ot?.zoom(1.26));Bt("#minus",()=>Ot?.zoom(1/1.26));Bt("#screen",()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen());document.fullscreenEnabled||(me("#screen").style.display="none");document.onfullscreenchange=()=>me("#screen").replaceChildren(Vi(document.fullscreenElement?"Minimize":"Maximize"));function Gl(){let[i,e,t]=Gn();Wt&&pr&&i>=Hn&&i<=Qn&&(an!==i?gi(i,e,!0):lt!==e?ss(e):Bh(t))}Gl();setInterval(Gl,1e3);document.addEventListener("visibilitychange",()=>{document.hidden||Gl()});window.addEventListener("pageshow",Gl);new ResizeObserver(tu).observe(In);try{Ot=Rh(me("#view"))}catch(i){console.error(i)}var eu=document.body?.dataset?.coast;function Hh(i,e=!1){if((!eu&&i.id!=="sihwa")||i===Zt)return!1;let t=new URL("/mulgyeol/"+i.id+"/",location.origin);return!Wt&&an&&(t.searchParams.set("day",an),t.searchParams.set("minute",lt)),e&&t.searchParams.set("ebb","1"),location.assign(t),!0}Hl(rs.find(i=>i.id===eu)||rs[0]).then(i=>{if(eu&&i){let t=function(){let a=Gn()[0];me("#weekDate").textContent!==a&&(me("#weekDate").textContent=a,e.innerHTML=uu(pr,ba[Zt.id],a))},e=me("#weekRows");t(),setInterval(t,3e4),e.onclick=a=>{let o=a.target.closest("button[data-minute]");o&&document.dispatchEvent(new CustomEvent("coast-time",{detail:[o.dataset.date,+o.dataset.minute]}))};let n=new URLSearchParams(location.search),r=n.get("day"),s=Number(n.get("minute"));r>=Hn&&r<=Qn&&pr[r]&&Number.isInteger(s)&&s>=0&&s<1440&&gi(r,s),n.has("ebb")&&Vl(),(n.has("day")||n.has("ebb"))&&history.replaceState(null,"",location.pathname),document.addEventListener("coast-time",a=>{let[o,c]=a.detail;pr[o]&&o>=Hn&&o<=Qn&&(Ot?.reset(),gi(o,c),_i(!1),window.scrollTo(0,0))})}window.__mgReady?.();Ot||(me("#notice").hidden=!1,me("#notice").textContent="3D \uD654\uBA74\uC744 \uBCF4\uB824\uBA74 Chrome\uC758 \uADF8\uB798\uD53D \uAC00\uC18D\uC744 \uCF1C\uACE0 \uC0C8\uB85C\uACE0\uCE68\uD574 \uC8FC\uC138\uC694. \uBB3C\uB54C \uADF8\uB798\uD504\uB294 \uACC4\uC18D \uC0AC\uC6A9\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4.")});})();
/*! Bundled license information:

lucide/dist/esm/defaultAttributes.mjs:
lucide/dist/esm/createElement.mjs:
lucide/dist/esm/icons/binoculars.mjs:
lucide/dist/esm/icons/check.mjs:
lucide/dist/esm/icons/chevron-down.mjs:
lucide/dist/esm/icons/chevron-left.mjs:
lucide/dist/esm/icons/chevron-right.mjs:
lucide/dist/esm/icons/cloud-fog.mjs:
lucide/dist/esm/icons/cloud-rain.mjs:
lucide/dist/esm/icons/cloud-snow.mjs:
lucide/dist/esm/icons/cloud.mjs:
lucide/dist/esm/icons/eye-off.mjs:
lucide/dist/esm/icons/eye.mjs:
lucide/dist/esm/icons/info.mjs:
lucide/dist/esm/icons/locate-fixed.mjs:
lucide/dist/esm/icons/map-pin.mjs:
lucide/dist/esm/icons/maximize.mjs:
lucide/dist/esm/icons/minimize.mjs:
lucide/dist/esm/icons/minus.mjs:
lucide/dist/esm/icons/moon.mjs:
lucide/dist/esm/icons/pause.mjs:
lucide/dist/esm/icons/play.mjs:
lucide/dist/esm/icons/plus.mjs:
lucide/dist/esm/icons/sun.mjs:
lucide/dist/esm/icons/trending-down.mjs:
lucide/dist/esm/icons/trending-up.mjs:
lucide/dist/esm/icons/waves-horizontal.mjs:
lucide/dist/esm/icons/x.mjs:
lucide/dist/esm/lucide.mjs:
  (**
   * @license lucide v1.94.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

;window.__nolLoad=c=>{let card=document.querySelector("#nolCard");if(!c||!card)return;
if(!window.__nolObs){let target=document.querySelector("#view")||document.querySelector("#panel");if(target&&"IntersectionObserver" in window){window.__nolObs=new IntersectionObserver(es=>{card.classList.toggle("mgOff",!es[0].isIntersecting)},{threshold:.08});window.__nolObs.observe(target)}}let token=(window.__nolToken=(window.__nolToken||0)+1);clearTimeout(window.__nolTimer);Promise.all([fetch("/mulgyeol/naver.json",{cache:"no-cache"}).then(r=>r.json()).catch(()=>({})),fetch("/mulgyeol/trip.json",{cache:"no-cache"}).then(r=>r.json()).catch(()=>({}))]).then(([d,td])=>{if(token!==window.__nolToken)return;let list=(d[c]||[]).map(p=>({...p,provider:"naver"}));let trip=[...((td[c]||{}).hotels||[]),...((td[c]||{}).leisure||[])];list.forEach(p=>{if(p.img){let i=new Image;i.decoding="async";i.src=p.img}});let KEY="mulgyeolNolCard",SHOW=60000,CYCLE=180000,load=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}},save=st=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}},timer=null,later=(fn,ms)=>{clearTimeout(timer);clearTimeout(window.__nolTimer);timer=window.__nolTimer=setTimeout(()=>{if(token===window.__nolToken)fn()},Math.max(0,ms))},ads=[{key:"relay",name:"릴레이온",img:"/mulgyeol/relayon-icon.svg",rating:5,reviews:55,desc:"문자전달·알림기록<br>카카오톡 삭제 메시지 확인",url:"https://play.google.com/store/apps/details?id=net.relayon.app&referrer=utm_source%3Dmulgyeolmap%26utm_medium%3Dad_card"},{key:"kinder",name:"킨더케어",img:"/mulgyeol/kindercare-icon.svg",rating:5,reviews:26,desc:"등원 준비를 한눈에!<br>AI 가정통신문 정리·준비물 체크",url:"https://play.google.com/store/apps/details?id=com.kindeerecare.app&referrer=utm_source%3Dmulgyeolmap%26utm_medium%3Dad_card"},{key:"hakwon",name:"학원콕",img:"/mulgyeol/hakwonkok-icon.svg",desc:"학원 시간표·학원비 관리<br>등하원 차량·결석 보강까지",url:"https://play.google.com/store/apps/details?id=com.hakwonkok.app&referrer=utm_source%3Dmulgyeolmap%26utm_medium%3Dad_card"}],promo={promo:!0,provider:"trip",name:"트립닷컴 할인 특가·쿠폰",img:"/mulgyeol/trip-promo.svg",desc:"매일 오전 11시 선착순<br>항공·호텔 쿠폰",url:"https://kr.trip.com/sale/deals/?Allianceid=11824044&SID=339054500"},_pre=ads.forEach(a=>{let i=new Image;i.src=a.img}),bag=[],lastKey="",pick=()=>{let q=new URLSearchParams(location.search).get("ad");let cq=new URLSearchParams(location.search).get("card");if(cq==="naver"&&list.length)return list[0];if(cq==="trip"&&trip.length)return trip[0];if(cq==="leisure"&&trip.length>1)return trip[1];if(cq==="promo")return promo;if(q==="1"||q==="relay")return ads[0];if(q==="kinder")return ads[1];if(q==="hakwon")return ads[2];if(!bag.length){let th=((td[c]||{}).hotels||[]).length;bag=[];list.forEach(p=>{for(let w=0;w<3;w++)bag.push(p)});trip.forEach((p,i)=>{let n=i<th?(i===0?32:2):(i===th?24:2);for(let w=0;w<n;w++)bag.push(p)});ads.forEach(p=>{for(let w=0;w<3;w++)bag.push(p)});for(let w=0;w<12;w++)bag.push(promo);for(let i=bag.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}if(bag.length>1&&(bag[bag.length-1].key||bag[bag.length-1].name)===lastKey)[bag[0],bag[bag.length-1]]=[bag[bag.length-1],bag[0]]}if(bag.length>1&&(bag[bag.length-1].key||bag[bag.length-1].name)===lastKey){let si=bag.findIndex(p=>(p.key||p.name)!==lastKey);if(si>=0)[bag[si],bag[bag.length-1]]=[bag[bag.length-1],bag[si]]}let p=bag.pop();lastKey=p.key||p.name;return p},render=first=>{let p=pick(),ad=!!p.key,img=document.querySelector("#nolImg");card.classList.toggle("nolAd",ad);card.classList.toggle("nolKinder",p.key==="kinder");card.classList.toggle("nolNaver",p.provider==="naver");{let h=card.querySelector("h2");if(h)h.innerHTML=(ad?"추천 광고 · AD":(p.promo?"할인 특가 · AD":(p.kind==="leisure"?"이 지역 레저·입장권":"이 지역 추천 숙소")));let g=card.querySelector(".nolGo");if(g)g.innerHTML=ad?'<svg width="14" height="15" viewBox="0 0 24 24" style="vertical-align:-2px;margin-right:6px" aria-hidden="true"><path fill="#00d2ff" d="M4.2 2.6c-.5.3-.8.9-.8 1.6v15.6c0 .7.3 1.3.8 1.6L13.6 12z"/><path fill="#00f076" d="M4.2 2.6 13.6 12l3.6-3.4L6.4 1.9c-.8-.5-1.6-.2-2.2.7z"/><path fill="#ffce00" d="M17.2 8.6 13.6 12l3.6 3.4 3.1-1.8c1-.6 1-2.2 0-2.8z"/><path fill="#ff3a44" d="M4.2 21.4c.6.9 1.4 1.2 2.2.7l10.8-6.7L13.6 12z"/></svg>Play 스토어에서 보기 <span class="nolArrow">→</span>':(p.provider==="trip"?"트립닷컴에서 보기 <span class='nolArrow'>→</span>":"네이버에서 보기 <span class='nolArrow'>→</span>");let rf=card.querySelector(".reference");if(rf){rf.style.display=ad?"none":"";rf.textContent=p.provider==="naver"?"이 링크를 통해 예약하면 수수료를 제공받아요.":"이 링크를 통해 구매하면 소정의 수익이 발생할 수 있어요."}}let def=p.kind==="leisure"?"/mulgyeol/leisure-default.svg":"/mulgyeol/stay-default.svg";img.onerror=()=>{if(!img.src.endsWith(def))img.src=def};img.src=p.img||def;img.style.display="";document.querySelector("#nolLink").classList.remove("noimg");document.querySelector("#nolName").textContent=p.name;{let rt=document.querySelector("#nolRating");if(rt){let rv=Number(p.rating),rc=Number(p.reviews);if(p.provider==="naver"){rt.hidden=!1;rt.innerHTML=rv>0?'<span class="nolStar">★</span> '+rv.toFixed(1)+(p.area?' <span class="nolRev">· '+p.area+'</span>':''):((p.stars?p.stars+'성급':'')+(p.stars&&p.area?' · ':'')+(p.area||''))}else if(rv>0&&rc>0){rt.hidden=!1;rt.innerHTML='<span class="nolStar">★</span> '+rv.toFixed(1)+' <span class="nolRev">· 리뷰 '+rc.toLocaleString()+(ad?'개':'')+'</span>'}else{rt.hidden=!0;rt.textContent=""}}}{let pe=document.querySelector("#nolPrice"),todayKst=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date()),pastDate=p.priceDate&&p.priceDate<todayKst;
pe.innerHTML=(ad||p.promo)?p.desc:(pastDate&&p.provider!=="trip"?'<span style="font-size:13px;font-weight:600;color:#7a8a99">가격은 링크에서 확인</span>':(p.price&&Number(String(p.price).replace(/[^0-9]/g,""))?Number(String(p.price).replace(/[^0-9]/g,"")).toLocaleString()+"원~"+(p.priceDate&&!pastDate?' <span style="font-size:11px;font-weight:600;color:#7a8a99">'+(+p.priceDate.slice(5,7))+"/"+(+p.priceDate.slice(8,10))+" 기준</span>":""):""));}let ou=p.url;if(p.provider==="trip"&&/Android/i.test(navigator.userAgent)){try{let u=new URL(p.url);ou="intent://"+u.host+u.pathname+u.search+"#Intent;scheme=https;package=ctrip.english;S.browser_fallback_url="+encodeURIComponent(p.url)+";end"}catch(e){}}{let nl=document.querySelector("#nolLink");nl.href=ou;nl.target=ou.startsWith("intent:")?"":"_blank"}card.dataset.url=ou;card.hidden=!1},startShow=first=>{let now=Date.now();save({r:c,s:now,n:0});render(first)},resumeShow=st=>{render(!1)},waitShow=st=>{card.hidden=!0;later(()=>startShow(!1),st.n-Date.now())};card.onclick=e=>{if(e.target.closest("#nolShuffle,#nolClose,a"))return;if(card.dataset.url){if(card.dataset.url.startsWith("intent:"))location.href=card.dataset.url;else window.open(card.dataset.url,"_blank","noopener")}};card.style.cursor="pointer";document.querySelector("#nolShuffle").onclick=()=>startShow(!1);document.querySelector("#nolClose").onclick=()=>{clearInterval(window.__nolCd);let now=Date.now(),st={r:c,s:0,n:now+CYCLE};save(st);waitShow(st)};let st=load(),now=Date.now();window.__mgCardShowNow=()=>{if(token===window.__nolToken)startShow(!1)};if(window.__mgCardPending){window.__mgCardPending=!1;startShow(!1)}else if(!st||st.r!==c||!st.n||now>=st.n)startShow(!0);else if(st.s)resumeShow(st);else waitShow(st)}).catch(()=>{})};window.__nolLoad(document.body?.dataset?.coast);

;(()=>{let key="",cur=null;const MG_SEASON={
incheon:["요즘 우럭과 숭어가 나오는 시기예요","요즘 우럭이 입질하는 시기예요","요즘 숭어와 주꾸미가 나오는 시기예요","요즘 주꾸미와 숭어가 나오는 시기예요","요즘 숭어와 망둥어가 나오는 시기예요","요즘 망둥어와 숭어가 나오는 시기예요","요즘 망둥어가 잘 나오는 시기예요","요즘 망둥어와 전갱이가 나오는 시기예요","요즘 주꾸미가 나오는 시기예요","요즘 주꾸미와 갑오징어가 나오는 시기예요","요즘 갑오징어와 우럭이 나오는 시기예요","요즘 우럭과 숭어가 나오는 시기예요"],
masian:["요즘 굴과 해삼이 제철인 시기예요","요즘 굴이 맛있는 시기예요","요즘 바지락이 살 오르는 시기예요","요즘 맛조개와 바지락이 나오는 시기예요","요즘 맛조개가 제철인 시기예요","요즘 맛조개와 조개가 나오는 시기예요","요즘 갯벌에 조개와 게가 나오는 시기예요","요즘 갯벌에 조개와 게가 나오는 시기예요","요즘 낙지와 조개가 나오는 시기예요","요즘 낙지와 조개가 나오는 시기예요","요즘 낙지와 굴이 나오는 시기예요","요즘 굴과 해삼이 제철인 시기예요"],
daebudo:["요즘 굴과 해삼이 제철인 시기예요","요즘 굴이 맛있는 시기예요","요즘 바지락이 살 오르는 시기예요","요즘 맛조개와 바지락이 나오는 시기예요","요즘 맛조개가 제철인 시기예요","요즘 맛조개와 조개가 나오는 시기예요","요즘 갯벌에 조개와 게가 나오는 시기예요","요즘 갯벌에 조개와 게가 나오는 시기예요","요즘 주꾸미와 낙지가 나오는 시기예요","요즘 주꾸미와 갑오징어가 나오는 시기예요","요즘 낙지와 우럭이 나오는 시기예요","요즘 굴과 해삼이 제철인 시기예요"],
jebudo:["요즘 굴과 해삼이 제철인 시기예요","요즘 굴이 맛있는 시기예요","요즘 바지락이 살 오르는 시기예요","요즘 맛조개와 바지락이 나오는 시기예요","요즘 맛조개가 제철인 시기예요","요즘 맛조개와 조개가 나오는 시기예요","요즘 갯벌에 게와 조개가 나오는 시기예요","요즘 갯벌에 조개와 게가 나오는 시기예요","요즘 낙지와 조개가 나오는 시기예요","요즘 낙지와 조개가 나오는 시기예요","요즘 조개와 낙지가 나오는 시기예요","요즘 굴과 해삼이 제철인 시기예요"],
anmyeondo:["요즘 굴과 해삼이 제철인 시기예요","요즘 굴이 맛있는 시기예요","요즘 바지락이 살 오르는 시기예요","요즘 광어와 맛조개가 나오는 시기예요","요즘 맛조개가 제철인 시기예요","요즘 맛조개와 조개가 나오는 시기예요","요즘 갯벌에 조개와 게가 나오는 시기예요","요즘 갯벌에 조개와 게가 나오는 시기예요","요즘 낙지와 주꾸미가 나오는 시기예요","요즘 주꾸미와 갑오징어가 나오는 시기예요","요즘 우럭과 낙지가 나오는 시기예요","요즘 굴과 해삼이 제철인 시기예요"],
ganghwa:["요즘 굴과 숭어가 제철인 시기예요","요즘 굴이 맛있는 시기예요","요즘 바지락이 살 오르는 시기예요","요즘 맛조개와 바지락이 나오는 시기예요","요즘 맛조개가 제철인 시기예요","요즘 맛조개와 조개가 나오는 시기예요","요즘 갯벌에 게와 조개가 나오는 시기예요","요즘 갯벌에 조개와 망둥어가 나오는 시기예요","요즘 망둥어와 조개가 나오는 시기예요","요즘 망둥어와 낙지가 나오는 시기예요","요즘 낙지와 망둥어가 나오는 시기예요","요즘 굴과 숭어가 제철인 시기예요"],
busan:["요즘 감성돔과 볼락이 나오는 시기예요","요즘 감성돔과 볼락이 나오는 시기예요","요즘 감성돔과 볼락이 나오는 시기예요","요즘 감성돔과 전갱이가 나오는 시기예요","요즘 전갱이와 벵에돔이 나오는 시기예요","요즘 전갱이와 벵에돔이 나오는 시기예요","요즘 전갱이와 고등어가 나오는 시기예요","요즘 갈치와 전갱이가 나오는 시기예요","요즘 갈치와 고등어가 나오는 시기예요","요즘 감성돔과 갈치가 나오는 시기예요","요즘 감성돔과 볼락이 나오는 시기예요","요즘 감성돔과 볼락이 나오는 시기예요"],
haeundae:["요즘 볼락과 감성돔이 나오는 시기예요","요즘 감성돔과 볼락이 나오는 시기예요","요즘 감성돔과 볼락이 나오는 시기예요","요즘 감성돔과 전갱이가 나오는 시기예요","요즘 벵에돔과 전갱이가 나오는 시기예요","요즘 전갱이와 벵에돔이 나오는 시기예요","요즘 전갱이와 고등어가 나오는 시기예요","요즘 갈치와 전갱이가 나오는 시기예요","요즘 고등어와 갈치가 나오는 시기예요","요즘 감성돔과 고등어가 나오는 시기예요","요즘 감성돔과 볼락이 나오는 시기예요","요즘 볼락과 감성돔이 나오는 시기예요"],
sokcho:["요즘 도루묵과 임연수가 나오는 시기예요","요즘 임연수와 볼락이 나오는 시기예요","요즘 가자미와 임연수가 나오는 시기예요","요즘 가자미와 볼락이 나오는 시기예요","요즘 가자미와 볼락이 나오는 시기예요","요즘 오징어와 가자미가 나오는 시기예요","요즘 오징어와 고등어가 나오는 시기예요","요즘 오징어와 전갱이가 나오는 시기예요","요즘 고등어와 오징어가 나오는 시기예요","요즘 가자미와 고등어가 나오는 시기예요","요즘 대구와 가자미가 나오는 시기예요","요즘 대구와 도루묵이 나오는 시기예요"],
mokpo:["요즘 숭어와 우럭이 나오는 시기예요","요즘 숭어와 낙지가 나오는 시기예요","요즘 주꾸미와 숭어가 나오는 시기예요","요즘 주꾸미와 숭어가 나오는 시기예요","요즘 병어와 숭어가 나오는 시기예요","요즘 민어와 병어가 나오는 시기예요","요즘 민어와 병어가 나오는 시기예요","요즘 갈치와 민어가 나오는 시기예요","요즘 주꾸미와 갈치가 나오는 시기예요","요즘 갑오징어와 주꾸미가 나오는 시기예요","요즘 낙지와 갑오징어가 나오는 시기예요","요즘 숭어와 낙지가 나오는 시기예요"],
yeosu:["요즘 감성돔과 볼락이 나오는 시기예요","요즘 감성돔과 볼락이 나오는 시기예요","요즘 감성돔과 전갱이가 나오는 시기예요","요즘 감성돔과 전갱이가 나오는 시기예요","요즘 전갱이와 벵에돔이 나오는 시기예요","요즘 전갱이와 벵에돔이 나오는 시기예요","요즘 전갱이와 고등어가 나오는 시기예요","요즘 갈치와 전갱이가 나오는 시기예요","요즘 갈치와 주꾸미가 나오는 시기예요","요즘 갑오징어와 갈치가 나오는 시기예요","요즘 감성돔과 갑오징어가 나오는 시기예요","요즘 감성돔과 볼락이 나오는 시기예요"],
jeju:["요즘 벵에돔과 방어가 나오는 시기예요","요즘 벵에돔과 방어가 나오는 시기예요","요즘 참돔과 벵에돔이 나오는 시기예요","요즘 참돔과 벵에돔이 나오는 시기예요","요즘 벵에돔과 자리돔이 나오는 시기예요","요즘 한치와 벵에돔이 나오는 시기예요","요즘 한치와 자리돔이 나오는 시기예요","요즘 자리돔과 한치가 나오는 시기예요","요즘 무늬오징어와 갈치가 나오는 시기예요","요즘 무늬오징어와 갈치가 나오는 시기예요","요즘 갈치와 방어가 나오는 시기예요","요즘 방어와 벵에돔이 나오는 시기예요"]};
const flatIds=["masian","daebudo","jebudo","anmyeondo","ganghwa"];
function ensure(){let done=document.querySelector("#mgRotate");if(done)return done;let g=document.querySelector("#tideGuide");if(!g)return null;
let btn=document.createElement("button");btn.id="mgShare";btn.type="button";btn.setAttribute("aria-label","공유하기");btn.title="공유하기";
btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>';
let cam=document.querySelector("#camera");if(cam)cam.append(btn);else document.body.append(btn);
let rot=document.createElement("div");rot.id="mgRotate";g.before(rot);rot.append(g);
let flat=document.createElement("div");flat.id="mgFlat";rot.append(flat);
let seasonEl=document.createElement("div");seasonEl.id="mgSeason";rot.append(seasonEl);
let rotStep=0;setInterval(()=>{if(!flat.textContent)return;rotStep=(rotStep+1)%3;rot.classList.toggle("showFlat",rotStep===1);rot.classList.toggle("showSeason",rotStep===2)},4500);
btn.onclick=async()=>{if(!cur)return;
try{if(navigator.share){await navigator.share({title:"물결지도",text:cur.text,url:cur.url})}else{await navigator.clipboard.writeText(cur.text+" "+cur.url);btn.classList.add("copied");setTimeout(()=>btn.classList.remove("copied"),1600)}}
catch(e){if(e&&e.name!=="AbortError"){try{await navigator.clipboard.writeText(cur.text+" "+cur.url);btn.classList.add("copied");setTimeout(()=>btn.classList.remove("copied"),1600)}catch(_){}}}};
return rot}
window.__mgInfo=(Zt,an,lt,Wt,Nt,zi,ln)=>{try{
let lows=(Nt.list||[]).filter(e=>!e[2]);if(!lows.length||!zi)return;
let low=lows.find(e=>e[0]+60>lt)||lows[lows.length-1];
let start=low[0]-120,end=low[0]+60,flat=flatIds.includes(Zt.id);
let label=flat?"해루질·갯벌":"간조 해변 산책";
let day=start>=1440?"내일 ":end>1440?"오늘 밤 ":low[0]<0?"어제 ":"오늘 ";
let status;
if(Wt&&lt>=start&&lt<=end)status=(flat?"지금 갯벌에 들어갈 수 있어요":"지금 간조 시간대예요")+" · "+ln(end)+"까지";
else if(Wt&&lt>end)status=day+label+" 시간은 지났어요";
else status=day+label+" "+ln(start)+"~"+ln(end);
let flatText=status+" · 물 들어오기 전에 나오세요";
let sunText="일출 "+ln(zi.rise)+" · 일몰 "+ln(zi.set);
let seasonText=(MG_SEASON[Zt.id]||[])[Number(an.slice(5,7))-1]||"";
if(Zt.id==="sihwa"){
 const [name,fish]=sihwaSeason(an);
 seasonText=({"겨울":"겨울엔 우럭과 망둥어를 눈여겨보세요","봄":"봄에는 우럭·광어를 만날 수 있어요","여름":"여름에는 숭어 떼를 볼 수 있어요","가을":"가을엔 고등어·삼치가 찾아오기도 해요"})[name];
 flatText=lt<zi.rise||lt>=zi.set?"야간 갯벌 출입은 피하세요":"낚시·채취 전 현장 통제를 확인하세요";
}
let k=Zt.id+an+flatText+sunText+seasonText;if(k===key)return;key=k;
let el=ensure();if(!el)return;
document.querySelector("#mgFlat").textContent=flatText;
let seasonNode=document.querySelector("#mgSeason");if(seasonNode)seasonNode.textContent=seasonText;
cur={text:Zt.title+" "+day.trim()+" 간조 "+ln(low[0])+" · "+label+" "+ln(start)+"~"+ln(end)+" · "+sunText,
url:"https://mulgyeolmap.com/mulgyeol"};
if(Zt.id==="sihwa")cur={text:Zt.title+' '+an+' · 안산 예보 '+Nt.events.map(e=>(e[2]?'만조 ':'간조 ')+ln(e[0])).join(' · ')+' · '+seasonText+' · 현장 통제 확인',url:'https://mulgyeolmap.com/mulgyeol/sihwa/'};
}catch(e){}}})();

/* ===== 한마디 말풍선 ===== */
(()=>{const API="https://mulgyeol-shout.bongarus.workers.dev";const DEMO=new URLSearchParams(location.search).has("shout");
const REGION_NAMES={incheon:"인천 월미도",masian:"마시안",busan:"부산 광안리",haeundae:"해운대",sokcho:"속초",mokpo:"목포",yeosu:"여수",jeju:"제주",sihwa:"시화방조제",daebudo:"대부도",jebudo:"제부도",anmyeondo:"안면도",ganghwa:"강화 동막"};
const REGION=(()=>{const c=document.body?.dataset?.coast;if(REGION_NAMES[c])return c;const seg=location.pathname.split("/").filter(Boolean).pop();return REGION_NAMES[seg]?seg:"incheon"})();
const BAD=["하지마","하지말","그만해","없애","폐지","항의","민원","신고","대통령","국회","선거","투표","정당","좌파","우파","빨갱이","수구","탄핵","시위","집회","여론","조작","가짜뉴스","논란","사건사고","씨발","시발","병신","개새끼","좆","fuck","shit","카톡주세요","텔레그램","대출","코인","주식리딩","http","www.",".com",".kr","010","주민번호","계좌","바보","멍청","죽어","혐오"];
const SAMPLE=["물 빠진다!","조개 캐러 왔어요","노을 예쁘다","해루질 가즈아","바람 시원해요","오늘 만조 몇시?","갯벌 최고!"];
function bad(t){const s=t.replace(/\s/g,"").toLowerCase();return BAD.some(w=>s.includes(w))||/\d{3,}/.test(s)||/(.)\1{4,}/.test(s)||/[@#<>:\/\\`]/.test(t)}
const cam=document.querySelector("#camera");if(!cam)return;
const btn=document.createElement("button");btn.id="mgShout";btn.type="button";btn.setAttribute("aria-label","한마디 남기기");btn.title="한마디 남기기";
btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="mgShoutG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb03a"/><stop offset=".55" stop-color="#ff6b6b"/><stop offset="1" stop-color="#e84393"/></linearGradient></defs><path d="M3.5 10.2v3.6c0 .6.4 1 1 1h1.7l8.3 4.6c.7.4 1.5-.1 1.5-.9v-13c0-.8-.8-1.3-1.5-.9L6.2 9.2H4.5c-.6 0-1 .4-1 1z" fill="url(#mgShoutG)"/><path d="M8.2 15.2l1.1 4.1c.2.7.9 1.1 1.6.9.6-.2 1-.8.8-1.4l-.9-3.1z" fill="#ff8a5c"/><path d="M18.6 9.2a4.2 4.2 0 0 1 0 5.6" fill="none" stroke="#0fb3c2" stroke-width="1.9" stroke-linecap="round"/><path d="M20.6 6.8a7.6 7.6 0 0 1 0 10.4" fill="none" stroke="#0876ed" stroke-width="1.9" stroke-linecap="round" opacity=".65"/></svg>';
cam.append(btn);
const bubble=document.createElement("div");bubble.id="shoutBubble";bubble.hidden=true;document.body.append(bubble);
let msgs=DEMO?SAMPLE.slice():[];
async function load(){if(!API)return;try{const r=await fetch(API+"/messages?region="+encodeURIComponent(REGION));const j=await r.json();msgs=j.messages||[]}catch(e){}}
let anchor=null,raf=0,hideT=0;
function pickPerson(){const pool=[];for(const d of(window.__mgCrowd||[]))if(d.pose)pool.push(()=>({x:d.pose.elements[12],y:d.pose.elements[13],z:d.pose.elements[14]}));for(const c of(window.__mgWalkers||[]))pool.push(()=>({x:c.position.x,y:c.position.y,z:c.position.z}));return pool.length?pool[Math.floor(Math.random()*pool.length)]:null}
function follow(){if(bubble.hidden||!anchor)return;const cam=window.__mgCam;if(!cam){bubble.hidden=true;return}const p=anchor();const v={x:p.x,y:p.y+3.6,z:p.z};cam.updateMatrixWorld();const e=cam.matrixWorldInverse.elements,pr=cam.projectionMatrix.elements;const vx=e[0]*v.x+e[4]*v.y+e[8]*v.z+e[12],vy=e[1]*v.x+e[5]*v.y+e[9]*v.z+e[13],vz=e[2]*v.x+e[6]*v.y+e[10]*v.z+e[14],vw=e[3]*v.x+e[7]*v.y+e[11]*v.z+e[15];const cx=pr[0]*vx+pr[4]*vy+pr[8]*vz+pr[12]*vw,cy=pr[1]*vx+pr[5]*vy+pr[9]*vz+pr[13]*vw,cw=pr[3]*vx+pr[7]*vy+pr[11]*vz+pr[15]*vw;if(!cw){bubble.style.visibility="hidden"}else{const nx=cx/cw,ny=cy/cw;if(Math.abs(nx)>.92||Math.abs(ny)>.9){bubble.style.visibility="hidden"}else{bubble.style.visibility="visible";bubble.style.left=((nx+1)/2*innerWidth)+"px";bubble.style.top=((1-ny)/2*innerHeight)+"px"}}raf=requestAnimationFrame(follow)}
function show(text){if(!msgs.length&&!text){bubble.hidden=true;return}bubble.textContent="📢 "+(text||msgs[Math.floor(Math.random()*msgs.length)]);anchor=pickPerson();bubble.hidden=false;bubble.style.visibility=anchor?"visible":"hidden";bubble.classList.remove("pop");void bubble.offsetWidth;bubble.classList.add("pop");cancelAnimationFrame(raf);follow();clearTimeout(hideT);hideT=setTimeout(()=>{bubble.hidden=true;cancelAnimationFrame(raf)},4000)}
load().then(()=>{show();setInterval(show,20000)});
const dlg=document.createElement("div");dlg.id="shoutDlg";dlg.hidden=true;
dlg.innerHTML='<div class="shoutCard"><h3>📣 한마디 남기기</h3><p id="shoutDesc">12자까지 적어주세요. '+REGION_NAMES[REGION]+'에서만 일주일간 말풍선으로 랜덤하게 떠요. 하루에 한 번만 등록할 수 있어요.</p><div class="shoutRow" id="shoutRow"><input id="shoutInput" maxlength="12" placeholder="예: 물 빠진다!"><span id="shoutCount">0/12</span></div><div id="shoutDone" hidden><div class="shoutDoneBubble" id="shoutDoneText"></div></div><p id="shoutErr"></p><p id="shoutDoneNote" hidden>✅ 오늘은 이미 등록했어요. 내일 다시 와주세요.</p><div class="shoutBtns"><button id="shoutCancel">취소</button><button id="shoutOk">등록</button></div></div>';
document.body.append(dlg);
const input=dlg.querySelector("#shoutInput"),err=dlg.querySelector("#shoutErr"),cnt=dlg.querySelector("#shoutCount");
const row=dlg.querySelector("#shoutRow"),doneBox=dlg.querySelector("#shoutDone"),doneText=dlg.querySelector("#shoutDoneText"),doneNote=dlg.querySelector("#shoutDoneNote"),desc=dlg.querySelector("#shoutDesc"),cancelBtn=dlg.querySelector("#shoutCancel"),okBtn=dlg.querySelector("#shoutOk");
function shoutToday(){return new Date().toDateString()}
async function fetchMine(){let dev="";try{dev=localStorage.getItem("mgShoutDev")||""}catch(e){}
if(!API||!dev){doneText.textContent="오늘 등록한 한마디가 있어요";return}
try{const r=await fetch(API+"/mine?deviceId="+encodeURIComponent(dev)+"&region="+REGION);const j=await r.json();
if(j&&j.done){try{localStorage.setItem("mgShoutDay",shoutToday());if(j.text)localStorage.setItem("mgShoutText",j.text);if(j.region)localStorage.setItem("mgShoutRegion",j.region)}catch(e){}
if(j.text){doneText.textContent=j.text;if(j.region&&REGION_NAMES[j.region])desc.textContent=REGION_NAMES[j.region]+"에 오늘 등록한 한마디예요. 일주일간 말풍선으로 랜덤하게 떠요.";return}}
doneText.textContent="오늘 등록한 한마디가 있어요"}catch(e){doneText.textContent="오늘 등록한 한마디가 있어요"}}
function refreshShoutDlg(){let done=false,text="",reg="";try{done=!DEMO&&localStorage.getItem("mgShoutDay")===shoutToday();text=localStorage.getItem("mgShoutText")||"";reg=localStorage.getItem("mgShoutRegion")||""}catch(e){}
row.hidden=done;okBtn.hidden=done;doneBox.hidden=!done;doneNote.hidden=!done;err.textContent="";
cancelBtn.textContent=done?"닫기":"취소";
if(done){doneText.textContent=text||"불러오는 중…";desc.textContent=(reg&&REGION_NAMES[reg]?REGION_NAMES[reg]+"에 ":"")+"오늘 등록한 한마디예요. 일주일간 말풍선으로 랜덤하게 떠요.";if(!text)fetchMine()}
else{desc.textContent="12자까지 적어주세요. "+REGION_NAMES[REGION]+"에서만 일주일간 말풍선으로 랜덤하게 떠요. 하루에 한 번만 등록할 수 있어요."}
return done}
input.oninput=()=>{cnt.textContent=input.value.length+"/12";err.textContent=""};
btn.onclick=async()=>{let done=refreshShoutDlg();dlg.hidden=false;if(done)return;
let dev="";try{dev=localStorage.getItem("mgShoutDev")||""}catch(e){}
if(API&&dev&&!DEMO){try{const r=await fetch(API+"/mine?deviceId="+encodeURIComponent(dev)+"&region="+REGION);const j=await r.json();
if(j&&j.done){try{localStorage.setItem("mgShoutDay",shoutToday());if(j.text)localStorage.setItem("mgShoutText",j.text);if(j.region)localStorage.setItem("mgShoutRegion",j.region)}catch(e){}refreshShoutDlg();return}}catch(e){}}
if(!dlg.hidden)setTimeout(()=>input.focus(),50)};
dlg.querySelector("#shoutCancel").onclick=()=>dlg.hidden=true;
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.hidden=true});
dlg.querySelector("#shoutOk").onclick=async()=>{const t=input.value.trim();
if(t.length<2){err.textContent="두 글자 이상 적어주세요.";return}
if(bad(t)){err.textContent="욕설·개인정보·광고·비난 문구는 등록할 수 없어요.";return}
const today=new Date().toDateString();
if(localStorage.getItem("mgShoutDay")===today&&!DEMO){err.textContent="오늘은 이미 등록했어요. 내일 다시 와주세요.";return}
if(API){try{const r=await fetch(API+"/messages",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({text:t,region:REGION,deviceId:(()=>{try{let d=localStorage.getItem("mgShoutDev");if(!d){d=(crypto.randomUUID?crypto.randomUUID():"d"+Date.now().toString(36)+Math.random().toString(36).slice(2,12));localStorage.setItem("mgShoutDev",d)}return d}catch(e){return undefined}})()})});const j=await r.json();if(!r.ok){if(r.status===429&&(j.error||"").includes("이미 등록")){try{localStorage.setItem("mgShoutDay",today)}catch(e){}refreshShoutDlg();return}err.textContent=j.error||"등록에 실패했어요.";return}}catch(e){err.textContent="등록에 실패했어요.";return}}
try{localStorage.setItem("mgShoutDay",today);localStorage.setItem("mgShoutText",t);localStorage.setItem("mgShoutRegion",REGION)}catch(e){}msgs.push(t);dlg.hidden=true;input.value="";cnt.textContent="0/12";show(t)};
})();
/* 해안 위험 속보: Open-Meteo 파고·돌풍 (무료·키 불필요). 위험=파고3m↑ 또는 돌풍25m/s↑, 주의=파고2m↑ 또는 돌풍20m/s↑. ?danger=1 미리보기 */
(()=>{const COORD={incheon:[37.473,126.596],masian:[37.428,126.417],sihwa:[37.31,126.61],daebudo:[37.24,126.58],jebudo:[37.17,126.62],anmyeondo:[36.50,126.32],ganghwa:[37.60,126.46],busan:[35.153,129.119],haeundae:[35.159,129.162],sokcho:[38.19,128.604],yeosu:[34.73,127.745],mokpo:[34.78,126.38],jeju:[33.522,126.538]};
const region=document.body?.dataset?.coast;if(!COORD[region])return;
const NAMES={incheon:"인천 월미도",masian:"마시안",busan:"부산 광안리",haeundae:"해운대",sokcho:"속초",mokpo:"목포",yeosu:"여수",jeju:"제주",sihwa:"시화방조제",daebudo:"대부도",jebudo:"제부도",anmyeondo:"안면도",ganghwa:"강화 동막"};
function show(level,wave,gust){
 const todayKST=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Seoul",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
 const hideKey="mgDangerHide:"+region,rank=level==="danger"?2:1;
 try{if(new URLSearchParams(location.search).get("dangerReset")==="1")localStorage.removeItem(hideKey);
  const h=JSON.parse(localStorage.getItem(hideKey)||"null");
  if(h&&h.d===todayKST&&h.r>=rank)return}catch(e){}
 const old=document.getElementById("mgDanger");if(old)old.remove();
 document.body.classList.toggle("mgDangerOn",level==="danger");document.body.classList.add("mgAlertOn");
 const d=document.createElement("div");d.id="mgDanger";d.className=level;
 const why=[wave!=null?"파고 "+wave.toFixed(1)+"m":null,gust!=null?"돌풍 "+Math.round(gust)+"m/s":null].filter(Boolean).join(" · ");
 const waveHit=wave!=null&&wave>=(level==="danger"?3:2),gustHit=gust!=null&&gust>=(level==="danger"?25:20);
 const cause=waveHit&&gustHit?"파도와 바람이 강하니":gustHit?"바람이 강하니":"파도가 높으니";
 const autoSecs=level==="warn"?Math.min(60,Math.max(1,parseInt(new URLSearchParams(location.search).get("dangerSec"))||15)):0;
 d.innerHTML=(level==="danger"?"🚨 위험! "+cause+" 바다 근처에 가지 마세요":"⚠️ 해안 주의 · "+cause+" 조심하세요")+"<small>"+NAMES[region]+(why?" · 6시간 최대 "+why:"")+(autoSecs?"<span class='mgDangerCd'> · "+autoSecs+"초 뒤 닫힘</span>":"")+"</small><button aria-label='닫기'>×</button>";
 let closed=false,autoT=null,cdT=null;
 const close=()=>{if(closed)return;closed=true;clearTimeout(autoT);clearInterval(cdT);try{localStorage.setItem(hideKey,JSON.stringify({d:todayKST,r:rank}))}catch(e){}
  d.style.transition="opacity .3s,transform .3s";d.style.opacity="0";d.style.transform="translateY(-8px)";d.style.pointerEvents="none";
  setTimeout(()=>{d.remove();document.body.classList.remove("mgDangerOn","mgAlertOn");
   if(window.__mgCardShowNow)window.__mgCardShowNow();else window.__mgCardPending=true;},300)};
 d.querySelector("button").onclick=close;
 document.body.append(d);
 if(autoSecs){const endAt=Date.now()+autoSecs*1000,cdEl=d.querySelector(".mgDangerCd");
  cdT=setInterval(()=>{const left=Math.max(0,Math.ceil((endAt-Date.now())/1000));if(cdEl)cdEl.textContent=" · "+left+"초 뒤 닫힘"},250);
  autoT=setTimeout(close,autoSecs*1000)}
}
const q=new URLSearchParams(location.search).get("danger");
if(q){if(q==="wind")show("warn",1.2,24);else if(q==="wave")show("warn",2.4,12);else show(q==="warn"?"warn":"danger",3.4,27);return}
const[lat,lon]=COORD[region];
const max6=a=>{const h=new Date().getHours();const v=(a||[]).slice(h,h+7).filter(x=>x!=null);return v.length?Math.max(...v):null};
Promise.all([
 fetch("https://marine-api.open-meteo.com/v1/marine?latitude="+lat+"&longitude="+lon+"&hourly=wave_height&timezone=Asia%2FSeoul&forecast_days=1").then(r=>r.json()).catch(()=>null),
 fetch("https://api.open-meteo.com/v1/forecast?latitude="+lat+"&longitude="+lon+"&hourly=wind_gusts_10m&wind_speed_unit=ms&timezone=Asia%2FSeoul&forecast_days=1").then(r=>r.json()).catch(()=>null)
]).then(([m,w])=>{
 const wave=max6(m?.hourly?.wave_height),gust=max6(w?.hourly?.wind_gusts_10m);
 if((wave!=null&&wave>=3)||(gust!=null&&gust>=25))show("danger",wave,gust);
 else if((wave!=null&&wave>=2)||(gust!=null&&gust>=20))show("warn",wave,gust);
}).catch(()=>{});
})();
/* 마시안 갯벌체험장 정보 버튼 */
(function(){try{
 if(!document.body||(document.querySelector("[data-coast]")||{}).dataset?.coast!=="masian")return;
 var st=document.createElement("style");st.textContent="#masianBtn{position:fixed;left:50%;top:38%;transform:translate(-50%,-100%);z-index:20;background:radial-gradient(circle,rgba(140,240,255,.35) 1px,transparent 1.4px) 0 0/6px 6px,linear-gradient(180deg,#12263f,#081426);border:2px solid #39d5e8;border-radius:9px;box-shadow:0 0 10px rgba(57,213,232,.85),0 0 22px rgba(57,213,232,.45),inset 0 0 12px rgba(57,213,232,.35);padding:7px 14px 8px;margin:0;font-size:16px;font-weight:800;letter-spacing:2px;color:#aef4ff;text-shadow:0 0 6px #39d5e8,0 0 14px #39d5e8;line-height:1;cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent;animation:ledGlow 1.6s ease-in-out infinite alternate}#masianBtn::before,#masianBtn::after{content:'';position:absolute;top:100%;width:4px;height:14px;background:#33475e}#masianBtn::before{left:22%}#masianBtn::after{right:22%}@keyframes ledGlow{from{box-shadow:0 0 7px rgba(57,213,232,.6),0 0 16px rgba(57,213,232,.3),inset 0 0 10px rgba(57,213,232,.25)}to{box-shadow:0 0 13px rgba(57,213,232,1),0 0 28px rgba(57,213,232,.6),inset 0 0 16px rgba(57,213,232,.5)}}@keyframes facBob{from{transform:translate(-50%,calc(-100% - 3px))}to{transform:translate(-50%,calc(-100% + 3px))}}@media (prefers-reduced-motion:reduce){#masianBtn{animation:none}}#masianCard{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:61;width:min(320px,88vw);background:#fff;border-radius:18px;padding:18px;box-shadow:0 18px 50px rgba(0,0,0,.4);font-family:Pretendard,sans-serif;color:#123}#masianCard h3{margin:0 24px 8px 0;font-size:17px}#masianCard p{margin:4px 0;font-size:13.5px;line-height:1.55}#masianCard .x{position:absolute;right:10px;top:8px;border:0;background:none;font-size:18px;cursor:pointer}#masianCard a{display:block;text-align:center;margin-top:10px;background:none;color:#5f7d86;text-decoration:underline;text-underline-offset:3px;font-weight:600;font-size:12.5px;padding:2px}#masianBtn.mgFacPin{display:grid;justify-items:center;gap:1px;padding:2px;background:none;border:0;box-shadow:none;animation:none;letter-spacing:-.02em;text-shadow:none;font-size:11px;font-weight:750;color:#132941;line-height:normal}#masianBtn.mgFacPin::before,#masianBtn.mgFacPin::after{display:none}#masianBtn.mgFacPin:active{transform:translate(-50%,-100%)}#masianBtn.mgFacPin .mgFacPinLabel{white-space:nowrap;background:rgba(255,255,255,.93);border:1px solid rgba(19,41,65,.14);border-radius:999px;padding:2px 7px;box-shadow:0 2px 8px rgba(10,45,75,.22)}#masianBtn.mgFacPin .mgFacPinDot{width:13px;height:13px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:2px solid #fff;box-shadow:0 2px 6px rgba(10,45,75,.4);background:#0876ed}@media(max-width:480px){#masianBtn.mgFacPin{font-size:10px}#masianBtn.mgFacPin .mgFacPinLabel{padding:1px 6px}}";
 document.head.appendChild(st);
 var b=document.createElement("button");b.id="masianBtn";b.className="mgFacPin";b.innerHTML='<span class="mgFacPinLabel">갯벌체험장</span><span class="mgFacPinDot"></span>';b.title="갯벌체험장 정보";b.setAttribute("aria-label","갯벌체험장 정보");document.body.appendChild(b);
 b.onclick=function(){
  if(document.getElementById("masianCard"))return;
  var c=document.createElement("div");c.id="masianCard";
  var kstDay=new Date(Date.now()+9*3600e3).toISOString().slice(0,10);
  var closed=kstDay>="2026-11-04"&&kstDay<="2027-02-28";
  c.innerHTML='<button class="x" aria-label="닫기">✕</button><h3>마시안 갯벌체험장</h3>'+(closed?'<p style="background:#eaf2fb;border:1.5px solid #9cc3e8;border-radius:12px;padding:10px 12px;color:#14406e"><b>❄️ 동절기 휴장 중이에요</b><br>2026년 11월 4일~2027년 2월 28일 휴장<br>2027년 3월 1일 다시 개장 예정이에요.</p>':'')+'<p>동죽·골뱅이·소라를 직접 캐는 모래갯벌 체험이에요.</p><p><b>이용료</b> 대인 10,000원 · 초등 5,000원 · 미취학 3,000원</p><p><b>대여</b> 장화 2,000원 · 갈고리 1,000원 · 갯벌마차 들어갈 때 2,000원/나올 때 1,000원</p><p>체험 시간은 물때마다 달라요. 가기 전 홈페이지 체험시간표를 확인하세요.</p><p>인천 영종구 마시란로 107-8 · 032-746-3093</p><a href="http://www.masian.co.kr/" target="_blank" rel="noopener">공식 홈페이지에서 확인 →</a>';
  document.body.appendChild(c);
  c.querySelector(".x").onclick=function(){c.remove()};
  c.querySelectorAll("[data-vr]").forEach(function(btn){btn.onclick=function(){openVr(+btn.dataset.vr)}});
 };
}catch(e){}})();

/* 속초아이 탑승 정보: 속초 지역에만 버튼+정보 카드 (공식 인스타그램 연결) */
(()=>{if(document.body?.dataset?.coast!=="sokcho")return;
 var st=document.createElement("style");st.textContent="#sokchoBtn{position:fixed;left:42%;top:30%;transform:translate(-50%,-100%);z-index:20;background:radial-gradient(circle,rgba(140,240,255,.35) 1px,transparent 1.4px) 0 0/6px 6px,linear-gradient(180deg,#12263f,#081426);border:2px solid #39d5e8;border-radius:9px;box-shadow:0 0 10px rgba(57,213,232,.85),0 0 22px rgba(57,213,232,.45),inset 0 0 12px rgba(57,213,232,.35);padding:7px 12px 8px;margin:0;font-size:15px;font-weight:800;letter-spacing:1.5px;color:#aef4ff;text-shadow:0 0 6px #39d5e8,0 0 14px #39d5e8;line-height:1;cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent;animation:ledGlow 1.6s ease-in-out infinite alternate}#sokchoBtn::before,#sokchoBtn::after{content:'';position:absolute;top:100%;width:4px;height:14px;background:#33475e}#sokchoBtn::before{left:22%}#sokchoBtn::after{right:22%}@keyframes ledGlow{from{box-shadow:0 0 7px rgba(57,213,232,.6),0 0 16px rgba(57,213,232,.3),inset 0 0 10px rgba(57,213,232,.25)}to{box-shadow:0 0 13px rgba(57,213,232,1),0 0 28px rgba(57,213,232,.6),inset 0 0 16px rgba(57,213,232,.5)}}@media (prefers-reduced-motion:reduce){#sokchoBtn{animation:none}}#sokchoCard{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:61;width:min(330px,88vw);background:#fff;border-radius:18px;padding:18px;box-shadow:0 18px 50px rgba(0,0,0,.4);font-family:Pretendard,sans-serif;color:#123;box-sizing:border-box}#sokchoCard h3{margin:0 24px 8px 0;font-size:17px}#sokchoCard p{margin:4px 0;font-size:13.5px;line-height:1.55}#sokchoCard .x{position:absolute;right:10px;top:8px;border:0;background:none;font-size:18px;cursor:pointer}#sokchoCard a{display:block;text-align:center;margin-top:10px;background:none;color:#5f7d86;text-decoration:underline;text-underline-offset:3px;font-weight:600;font-size:12.5px;padding:2px}#sokchoCard small{color:#678}#sokchoBtn.mgFacPin{display:grid;justify-items:center;gap:1px;padding:2px;background:none;border:0;box-shadow:none;animation:none;letter-spacing:-.02em;text-shadow:none;font-size:11px;font-weight:750;color:#132941;line-height:normal}#sokchoBtn.mgFacPin::before,#sokchoBtn.mgFacPin::after{display:none}#sokchoBtn.mgFacPin:active{transform:translate(-50%,-100%)}#sokchoBtn.mgFacPin .mgFacPinLabel{white-space:nowrap;background:rgba(255,255,255,.93);border:1px solid rgba(19,41,65,.14);border-radius:999px;padding:2px 7px;box-shadow:0 2px 8px rgba(10,45,75,.22)}#sokchoBtn.mgFacPin .mgFacPinDot{width:13px;height:13px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:2px solid #fff;box-shadow:0 2px 6px rgba(10,45,75,.4);background:#0876ed}@media(max-width:480px){#sokchoBtn.mgFacPin{font-size:10px}#sokchoBtn.mgFacPin .mgFacPinLabel{padding:1px 6px}}";
 document.head.appendChild(st);
 var b=document.createElement("button");b.id="sokchoBtn";b.className="mgFacPin";b.innerHTML='<span class="mgFacPinLabel">속초아이</span><span class="mgFacPinDot"></span>';b.title="속초아이 탑승 정보";b.setAttribute("aria-label","속초아이 탑승 정보");document.body.appendChild(b);
 b.onclick=function(){
  if(document.getElementById("sokchoCard"))return;
  var c=document.createElement("div");c.id="sokchoCard";
  c.innerHTML="<button class='x' aria-label='닫기'>×</button><h3>🎡 속초아이 대관람차</h3>"
   +"<p><b>운영</b> 평일 10:00~20:00 (매표 마감 19:30)<br>주말·공휴일 10:00~21:00 (매표 마감 20:30) · 연중무휴</p>"
   +"<p><b>요금</b> 일반 12,000원 · 소인/속초시민 6,000원<br>경로 9,000원 · 단체(20인 이상) 9,000원<br>영유아(36개월 미만) 무료</p>"
   +"<p><b>탑승</b> 약 15분 · 6인승 캐빈 · 생수 외 음식 반입 금지</p>"
   +"<p><b>위치</b> 속초시 청호해안길 2 (속초해수욕장) · 주차 가능</p>"
   +"<p><small>강풍 등 기상이나 운영 사정에 따라 운행이 바뀔 수 있어요. 방문 전 공식 채널에서 확인하세요. 문의 0507-1482-0107</small></p>"
   +"<a href='https://www.instagram.com/sokchoeye' target='_blank' rel='noopener'>공식 인스타그램에서 보기 →</a>";
  c.querySelector(".x").onclick=function(){c.remove()};
  document.body.appendChild(c);
 };
})();

/* ===== 지역별 공유 카드 (미리보기) ===== */
;(()=>{let data=null,origShare=null,blobUrl=null;
const flatIds=["masian","daebudo","jebudo","anmyeondo","ganghwa"];
const prevInfo=window.__mgInfo;
window.__mgInfo=(Zt,an,lt,Wt,Nt,zi,ln)=>{try{prevInfo&&prevInfo(Zt,an,lt,Wt,Nt,zi,ln)}catch(e){}
data={Zt,an,lt,Wt,Nt,zi,ln};hook()};
function hook(){let btn=document.querySelector("#mgShare");if(!btn||btn.dataset.mgCard)return;
btn.dataset.mgCard="1";origShare=btn.onclick;btn.title="공유 카드 만들기";btn.setAttribute("aria-label","공유 카드 만들기");
btn.onclick=()=>{if(data)openCard()}}
const dlg=document.createElement("div");dlg.id="mgCardDlg";dlg.hidden=true;
dlg.innerHTML='<div class="mgCardSheet" role="dialog" aria-modal="true" aria-label="공유 카드 미리보기">'
+'<div class="mgCardHead"><h3>공유 카드</h3><button id="mgCardClose" aria-label="닫기">✕</button></div>'
+'<div class="mgCardPreview"><img id="mgCardImg" alt="지역 물때 공유 카드 미리보기"><p id="mgCardWait">카드 만드는 중…</p></div>'
+'<div class="mgCardBtns"><button id="mgCardShare">이미지 공유</button><button id="mgCardSave">저장</button><button id="mgCardText">텍스트 공유</button></div>'
+'<p class="mgCardNote">카카오톡·인스타그램에 바로 보낼 수 있는 이미지예요.</p></div>';
document.body.append(dlg);
const img=dlg.querySelector("#mgCardImg"),wait=dlg.querySelector("#mgCardWait");
dlg.querySelector("#mgCardClose").onclick=()=>dlg.hidden=true;
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.hidden=true});
document.addEventListener("keydown",e=>{if(e.key==="Escape")dlg.hidden=true});
function loadImg(src){return new Promise((res,rej)=>{let i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src})}
function heroSource(id){try{
let q=new URLSearchParams(location.search),now=new Date(),
kst=new Date(now.getTime()+(now.getTimezoneOffset()+540)*60000),
mins=kst.getHours()*60+kst.getMinutes();
if((id==="incheon"||id==="haeundae")&&(q.has("drone")||(window.__droneGrp&&window.__droneGrp.visible)))return null;
if(id==="busan"&&(q.get("fireworks")==="1"||(mins>=1260&&mins<1270)))return null;
let v=document.querySelector("#view");
if(v&&v.width>50){let t=document.createElement("canvas");t.width=64;t.height=64;
let c=t.getContext("2d",{willReadFrequently:true});c.drawImage(v,0,0,64,64);
let px=c.getImageData(0,0,64,64).data,seen=new Set();
for(let i=0;i<px.length;i+=64)seen.add(px[i]+","+px[i+1]+","+px[i+2]+","+px[i+3]);
if(seen.size>12)return{img:v,kind:"live"}}}catch(e){}
return null}
async function openCard(){dlg.hidden=false;img.removeAttribute("src");img.hidden=true;wait.textContent="카드 만드는 중…";wait.classList.add("loading");wait.hidden=false;
try{let cv=await drawCard();let blob=await new Promise(r=>cv.toBlob(r,"image/png"));
if(blobUrl)URL.revokeObjectURL(blobUrl);blobUrl=URL.createObjectURL(blob);
img.onload=()=>{img.hidden=false;wait.hidden=true;wait.classList.remove("loading")};img.src=blobUrl;
let name="mulgyeol-"+data.Zt.id+"-"+data.an+".png";
dlg.querySelector("#mgCardSave").onclick=()=>{let a=document.createElement("a");a.href=blobUrl;a.download=name;a.click()};
dlg.querySelector("#mgCardShare").onclick=async()=>{let f=new File([blob],name,{type:"image/png"});
if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:data.Zt.title+" 물때",text:data.Zt.title+" 오늘 물때 · https://mulgyeolmap.com/mulgyeol"});return}catch(e){if(e&&e.name==="AbortError")return}}
let a=document.createElement("a");a.href=blobUrl;a.download=name;a.click()};
dlg.querySelector("#mgCardText").onclick=()=>{dlg.hidden=true;origShare&&origShare()};
}catch(e){wait.classList.remove("loading");wait.textContent="카드를 만들지 못했어요. 다시 시도해 주세요."}}
async function drawCard(){let{Zt,an,lt,Wt,Nt,zi,ln}=data;
await document.fonts.ready;
let hero=heroSource(Zt.id),qr=null;
if(!hero){try{hero={img:await loadImg("/mulgyeol/"+Zt.id+"/share.png"),kind:"share"}}catch(e){}}
try{qr=await loadImg(({"sihwa":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAXIAAAFyAQAAAADAX2ykAAAC30lEQVR4nO2awW3rMAyGSdpAjvYGGcXZoCN1NWmUDlDAPgZwwIKUlKB6eLJyaCrX/A9GbH4HAgwlkhIyPCNPT+EAxpdFG/ZcxpdFG/ZcxpdFG/ZcxpdFG/Zcxh+Bx6ge4mO8hVeAJdkuL/SnXvQEe2B+YtEMwMxXhGnu5P2KAKC/mNv2v1p0UH5JGepHAHYha3vQbzGTX+pPraiaPCbfZ+84ffSAAN2Kk7v1DMtr/SHjfzS+4M8s8b0heOy4ef/J+Cp+YGYnPyR/2YGEdtD9V/fkNedrRca3wHvdb8f4Ed9njfSJ8QJaSSO27X+16GA8ZkuwxpFhiaHmDLf55C551DL5siBqp6Sv7IY1NcZjRFr1v150yPqKPWqurj378TN8Q4ATg9ewLtiq/2R8Xf52jJclNryxCQbRwKw5/Y2vFxn/qzyE6ZTT+nlYZVWWgM6pNZpkkiWGMOJyrflPxpfFOnyceAXmeyxlKhlSVxsn6Y/i/6A1/8n4sjgMlyV1Q5urv7Q/Ys3kBFr+7jm+IKkrWSuZHAxOjxbkzCEaLL575ZnnG2rqhlfdhKM6xvdwktSu//Wi4+6/EGuptFy7VG7Z/vsH9l++RzVOoh/rc0hsW5/3yEPIS83QGNDHJtzFXTd+s/ju93xwGQFhmOUhoV1GYP82p/lzOklqz38yvqhenwiDRHLpV/YXBJb5FQDcUvSHmbFN/8n4uvU5KjS8sdyC1ASnh63Pu+1/4T61Sk0Sa3zDpNL2379yf9LppEPKaT8+Smetvl7oT7WoHj10/zunXA2lc+p/o8L00vJ3//fr2I9SS8lJIQwdIwyfvSzQjJNr0X8y/jl++uhDacVOLlHq1iu3s/7Hb4iMb+v+pD9fEfxZm+BTOj96rNSt+l8rOub67EN+doCTDDX8m1bSs3yTS+6Pm3at+U/GP3V/ckO+Nf/J+KKobP5HxpdFG/ZcxpdFG/ZcxpdFG/Zcxpf10/ONL4vOwU06tcPuAAAAAElFTkSuQmCC","incheon": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUoAAAFKAQMAAABB54RGAAAABlBMVEUTKUH////P4p3FAAABpElEQVR42u2by43DMAxEiVUBLCmtuyQXYEAr8yd6T1kgAeYwOgi2w5MexBlSisx3xyEMZShD/xV6SozXelpfxpTX+smnGGOF/sjbg6HfCb1pDSe38FxB5v624AU3DyEtFFrGyPZW22VO8LRX0sKjZXtL13Q/zUNJC5zWYmS0UrdIC1a3LBNqKhh1C5LWVqvyFjXRE4LReoxkdE/6NPtcLBTd8tpKrQIbmfpsR2kQJC2gvWWFsdaTxNQIkhYGrcunkCfDo1cgm+k3SAuLVvaiRms6OTfqFlQm7NZP07J7IaZ08IC0RjHK1q5VXtQt3Op4pFt33RodI2nh0DqjTt7mPRpRMlhvgbmMGLq7g1lqUbdQPaGb93KCTbyoWziZsBoa1cYNZHP27MjFQullHNsd6vYbl7RmIWnh7K0qh1vzokI8RXKxsHrwmQ5ba3fyNBJub/kIJ1j5r+BRtxCr493a/VMYMxMi0RLZtwh36qNuYdO6nkdb8UrdgqS1DyLrmlo7ReZi4elWMcorUDzfQvWEIq3V5OZ9bzAuFtydJ/7Fg6EM/UzoL0EEMG190OwiAAAAAElFTkSuQmCC", "masian": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUoAAAFKAQMAAABB54RGAAAABlBMVEUTKUH////P4p3FAAABl0lEQVR42u2bSw7DIAxEreYAHClXz5E4ABIl/gFdtVIrTaVhgdLEqzzZYw+p9HfXJQxlKEM/Cq3i6xxX487R5RyPbPN1jNCHvL0Y+pvQm9Zh5AaeNm6U+7reyKpzsxDSQqGl2eN4qli+OcGqSUdaeLS09JUWNbGQFjSt5jI2dYu0YHUr1MqRUbcQac2e8OivG3tCMFrLal4YXcH2Zp8vC0W3ssHQeWvdipdI0gLKrepkLMEuEdsswS5WQhxaTWLeSjwlkOlT5hZYT6g8tp/2VLlRt/AqoQ3G6WrEPXbwcJVQxyrTrbR2b1DULUgvQ/2mULDQLTc5mFtY0/GyJSMzojStqFtgtGIcDlc3Ri3qFp5uTcnaOvgUL+oWXCU03TrDNlyaDuYWVAc/nfdl/OrzKJm6hahbiid1S7YsIy0wD77uneB20kVaqOdbIVmrq0FacN889R72+zYYU7fAvIxlHM4mkLr1H7QMVBybULcgaVW3CKdtGFlGWoC6tXbwcTjJ8y3gnnB+nJH+BntCyHmLf/FgKEO/FvoERYcp2nsfyecAAAAASUVORK5CYII=", "busan": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUoAAAFKAQMAAABB54RGAAAABlBMVEUTKUH////P4p3FAAABtUlEQVR42u2bS24EIQxErfQBOBJX50gcAIk0+AdZTaREqkWxGM2HVT+Vq2wYmZ+uJtzKrdz6q61dbNX9TZlTpIz3836n63l/+JKPF7f+z9ZF61FyUte7tr5rzkgJ7i2khUIryWxFvbQeU1ldyqukhUhraA3V0md6Iy1QWrsmbhsL3yItWN96tWXlUM7qSN9CohWZsJvAjhdmQjBax9raGpYJ64+wz4eF4lsqJk0ZjkxLZLd0SFpIKWN1WTtWhFHNJEjfQvKt3WAZskweLiv6FhitGUOn6pXQAr3/QFo4Cb6VK7zXLhE1hthogw8LiZYiW42xpvp65w3SAqqEBkoFZlFj92BCbYH1W+5RluB9/GTI6Ftgs4yaOvJTratZprZgtDXE+60rCR7mRd/Cm2VINF0zCqPKitpC0paRKdFbHaONQd9CS/B5qqWXMySH8w+numCZ0I3KuOU0Ks8qSQvtfMs74UyC7LcgK6H3xFYO43zfpEZaSJkw72W0Ixi6b1FbiLRyEN/PKxn0LVxtlXnfLGQlRPWtEaXPimDqjbTg7jydY0NzsLy6y4cFdueJf/HgVm79q63fYvom0VWEM5wAAAAASUVORK5CYII=", "haeundae": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUoAAAFKAQMAAABB54RGAAAABlBMVEUTKUH////P4p3FAAABqElEQVR42u2bza3DMAyDhecBMlJWz0geIIDqH9FWeuoDWoAH+hAkqU75QImSXfNP12UKVahC/xVaLdbZXoyLX8fdno/2GKu0d3/28VLob0I7rTLJAVRn1Gmd7Yf5boSIFgutoZ5G5rZ913TX77ryTtHipAVtOfQmWszaGsUrlTHRYq1bjczIf+1i4TJUt9hoLU84bMXzIk9IRiut+11b2ezrY7FkwmtadrNUqBymQ7S4tBU+4oDAZi2r8ImqW0S0dm8VKsOco0SfPHKiaNE4+CmhmfrubAd3+yVaNNpylCxIzeZlTzVEi4bWvIvUF8VrJEF5Qk5PuLrjbTWAUf0WmydEjUpefqpsERQtmu54ecJkDJM7FC0uBw8dxdbWzoSH+i1CB+/LxmOMmwdRosVXtwzc3u2gaFF5Qse2MVqtgsQIgqLFNoPfA926kcVepWix7W9h73jS8mQRpS2uTIhd/eQ8ak6HosV4isZxLiOB0uSJkVYtyQ7GIH5NNUSLTVvr2MyyiK4zT6x1C40xfiuPAaI+FtmZp+cMPk0MRYuv39JfPBSq0K+FvgAlz0MPVjojawAAAABJRU5ErkJggg==", "sokcho": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUoAAAFKAQMAAABB54RGAAAABlBMVEUTKUH////P4p3FAAABoUlEQVR42u2by43DMAxEiXUBKcmtqyQXYEDR8q9gDwmQBeYwOji2w1MeOBxSisx31xCGMpShH4Ve4uu8jmmP5/q0i6/1xfiRtxdD/yf0l9Zh5JSWkjFu4+HILIS0UGgFo5csi3cnaQHSsjxa70boH2lh51biEVElJC3UujVv0Wrl6zpYt/Bo9Wr1eqEnBKPV1t1KViWdm33+WChKOPJxRLVad3eraqSF5DLcCTq3BUov69H9BmmBKKF7i8AT3PapBmnB1C2XvrQamWr2BT0hZL8VEwyVvv2OtGCU0E2g3qkmSnKjg8dTQrMVZjBm2IrHbJ0XaQG5DAnLPgKUt82BjLSwlFAnT80EWk+sTRc9IdLkyX1EtMPeZclmOkgLhlY2wbXJVXJIT4hFyytTyWGzg94ikxZYbllamRzWlqRbDdJCm8HnbmQ5QVNC5haUEkpOmUbMcivfSAtr8tSGhT7kDWQzplGkhXrm6a89L9ICpNW2u8xqcKqLSmvGdFBqA1m4dwxat/LA7rkf0+CcENYT1tb+7u9JC+3ME//iwVCGfiv0CZU5AfAd9bRJAAAAAElFTkSuQmCC", "mokpo": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUoAAAFKAQMAAABB54RGAAAABlBMVEUTKUH////P4p3FAAABqElEQVR42u1bSw5CIRCbyAE40rs6R3oHIEEY5oOuNNGki7IgT53VazrtFJTx6WrCUpay9KvSW2xd/qQ/ybU2W2WWPuTjxdL/lC60ynB4uoxW1/P8boJXNmS7hGihoKXsUW5NthnLDMFbPxItPLQmt0SqbcoyogWM1hKq6pJ1kVvQurVxc79B3YJEKz1heIvY6AnB0DpWN2+hjVHqq9nny0LRrZQsc4eLTMqoOgZ1C6wT6qg11MGrHRT38kqwxk6I1AktxlBk9uaQre5IbqE5+J1gRGN0g7Fxo26BOfjEqDqZThjJLTxubfEyg2Gmg7oFOm9F67PkSSzkILcAXcYGKsy7RfJSOG+h6VaTPCIJyKITkltA3HIKGY96DF3lmJiJFoxuZRDvuEmcSwb9+LJwdKtETtgjl+9yhIVEC8gTejp4kOnwiUQLiFu2Mn4K3z54Ggk6b11v/e9OvhEtqOTJj/ZzJj4HY3pCrOQp7mUcFzHeRjK+LLg7T4mRx0/ULVC03B1aBvUS8hItwLu6iZGfUPJ8C9gTtoiazisA5BbevMW/eLCUpT8rfQIsfhthBmOOHAAAAABJRU5ErkJggg==", "yeosu": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUoAAAFKAQMAAABB54RGAAAABlBMVEUTKUH////P4p3FAAABqElEQVR42u2by43DMAxEiU0BLkmtqyQXYEArUfxpT1kgAeYwOhiOzVMehhySiYx3TxeGMpSh/wq9xU4bz7xe6/Fld/7qNZ/9yNuHod8JXbRem9yktfBMUJtWmy/02Q4hLRRaqp6tLWW0kemzpbxGWpi0UmV2R1qwtDTryZKVljHSQq5bCkWclroM1i00WuEJ1VacF3pCMFrluLcQd/DV7PPLQsmEYdn1zrOjennSQtOWg9J+ywvVuMMnsm7h0HqkeMIetP7kRNJCcRk76+Wlhx1MvZEWjsu43fqNHD/tpsucB2nhZMKW2nKDsZHRE+LROoYXbgetoLHfwqtbYeO3om7xfksHUaxbeP2WFBNoaxNLgqQF1m+5ynqZxqfUmAmhtHUwqrMMsbekhePgl8uwhHcmQXtLWkja2jbemy7rvOJjo4PH6o5jjWWZ0CpY7ipJC22/VZbFvlSOcS9pwe2ObW1cQA1u+uFoZXnKjXGZHdJlINIqXt4m7+Y8mAkRtfWUBUoxhsyEiHUrfkrY5TTv1BagJ7xjEJX7/evhVBez3+JfPBjK0I+F/gKHjEIEYtpJRwAAAABJRU5ErkJggg==", "jeju": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUoAAAFKAQMAAABB54RGAAAABlBMVEUTKUH////P4p3FAAABqElEQVR42u2bS44DIQxErXAAjpSr95E4ABLT+Esym0SakWpRLFh0Oxueyi67iaxP1yUMZShDvwod4us52v2kT/u5PPfma794yMeLof8Tumm1VXhuWgFqw7NnGkJaKLRUPTee/UC1NSQENlJ0PCwsWpH6LB2aykgLmlZlQmoLum4Nl1UxYt2Co3V6wveNnhCM1ssKv9EsJ55mn4eFUre8ZEUSNDHp1t3LkxaMtm5a2hNPL2OXGkN931dw42Hh1K3myNRlSNBSgtQWFq0Qk3t5y3/VebFuYdFaMWo6xLTKalBbUJ5QK5OtkSrr3iyzbiHRmmEMY/PJUyZGagtrlpF4DN5VpiNFR1o4dUtHTYYlbXxmQmoLrN8a53z3zIR9LU6eILVlAst+q4fpoLawtGXWr59zQvPyNSwkLaB+65xguDHMEFUZaYHN4K0dnnL49sWvkXDaslWfH69wgjXVIC3MO0+/G2PSgqIlNYM/TOBbA83DgrtF4zNBfWUqY90CpTXqi/GUkFrjVBe0brkdjPluCIz9FqonrCsZK0YbrFuQ/Rb/4sFQhv5Z6A8M3Sluuu0jdQAAAABJRU5ErkJggg==", "daebudo": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUoAAAFKAQMAAABB54RGAAAABlBMVEUTKUH////P4p3FAAABqElEQVR42u2by43DMAxEiagAleTWXZILEKClxZ/ivSTALjCH0UFQbJ78QM6QdmR+uk5hKEMZ+lXoJb4OPdnPQ2/Z5qtp6Es+Xgz9n9AbTzNyzujya3pqds1CSAuF1sqeLbekD3GCK9VIC5DWqo0KSk9K6+ykBU1rWG49CiNpQepWqVUwom7B0SpP2OZzoycEo7WtcRuMNO/93ezzYaHo1oZnVT3JrXuJJC2Q3Bph2cNgKCg9net+n8GNDwsmt6LLsqYraRlL5hZaJRzhDmOzu2f0yaQF4wk38TpStwxZp4PH646XPPVlNe4xhvg16hZiv5U98UJm9c+QRZaRFlJ33GZp1DaIsppI3cJy8FKD+Bbi1Sd1C3SWMcS3K5zgJl7ULaxKaO9JapYRCpaOkbSAcutt3mSVMMeG1C04lyFJJocXGWI+kQ8Lawafs4zsjsvfkxbi+60ty9IdUregZhnxan9E1Xs0xqyEWJMnab8/xKBuwdPyOaG7ejtRtxBpXTXkjc/UNmvPh4X4rW6bjzeU7LcwPWFJVpr3SjA+LLBvnvgXD4Yy9K9CfwCQiyoTgPLI4QAAAABJRU5ErkJggg==", "jebudo": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUoAAAFKAQMAAABB54RGAAAABlBMVEUTKUH////P4p3FAAABpklEQVR42u2bTY6DMAxGreEAHImr50g9AJInOP5jNAsqtdK3+LJAULziKfaLk4o+HUMYylCGvhX6Eh/HvLNHeyXHdfGxzdAfeTwY+p3QC8+mjmfeOTIjuTuyFUJaKLRs9jgtPcXu1osL3nokLTBaE9ScUWdmR9KCnlvF6PrNMiFpodatcI+qVqxbcLTKCbN45YVOCEarjShZaRld9vmxUDLhkNsEsxfuG17VSAtmbrlHVGKcoOwyf3PfIC2gubXwuAQ2jT9SOkgLxzJsHtkUksyErRvFTAhEK/oWruytl2FJkLSwaI1/tEJp8KAGbx3cko6lFbu2lRdpgdCKNu4qVAEvCpqSFt56KxqDsvcelGdHOiESrVv7PeHJTTVIC8cy9lO8B28rryUdng7phKhOWFskLYarY6zVsZ/B2LTaGK13yEyIZfBrZE4sE9Q6psGPBba/VYkxVOMgLTyD90Z8IBvRfve3tAwog2/nMprGS7dD0oI8RfNH7dnVBaWVzYtRO13CvWPQuhXFqx3TGCI8oQbrhNGD0tj45yka1PUW/+LBUIZ+LPQXr78SW6TQ5B8AAAAASUVORK5CYII=", "anmyeondo": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAXIAAAFyAQMAAADS6sNKAAAABlBMVEUTKUH////P4p3FAAACAklEQVR42u1bSY7DMAwTJg/ok/x1PykPMKAmsha7mEtPMwzoQ5DWQg9hJJKSK/rV6sJ4xjP+P8Wf4qudh4q8xv0bQ+zuuqjG/nHF/8h3i/F/G3/je0ysDV/tN749UL1egAvzZvsn8UXF15Lzwje+65mwtmsbjfg+AN9ZrptGaW7E91n5O0G+8XU6VuL7FP5VVZdR4krLgSf/IuO76effLtTPyPjWMqRfZptEKn9XP8XniYfv+LS+hvS89ORf5i8yvhpZO6VzFO4lp8m/yPxrDY3Xh2q20lztDuILm7+lpLuBPGv2qrnIv8D4TlQlXZE7pbXdYUlMfGH185h3MVDwIh34kn/x67OnafY3WirpTv+Lra82VFNaFf8a9bI+g+J7pDWqgjxm1q4b1Few/OtcO01wdTo+elqsz9D6KmpxyOkcF/orQHxx9VUxrKdzeaZgZ+pnXH0VDY0jZFTmbylp6itg/k3BHEfrtplSY33G1s91TGPpdLRsfEzNRXxh+XfxvyLbcaye0pn8C+9/a2AkcVJWc/RL/wvtj7zDXNbX5ZYEMdP/AutnqfzNcXC2o5chIfHFrM8uqMZWpGd9DuplfUbWz7KN8dMaVXbT/+LjWyc5cuBbd+Tfx+TvSrhSJ+2ILzj/nvVxLFP9tXHJ5wmsn9Mk7Uc36I8e4n/5/3fGMx4q/g1cP6JUibnyTwAAAABJRU5ErkJggg==", "ganghwa": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAUoAAAFKAQMAAABB54RGAAAABlBMVEUTKUH////P4p3FAAABqklEQVR42u2bS44DIQxEUTiAj8TV+0gcAIkB/AEym0SakWpRLFDU7RVPdpVNJ/VP15MYylCGfhVak61Scx/b/DVe6WYrj9BX+ngx9H9CJ62s5IzRprXgrVeVtIBorexRPPqst2QEqyUdaaHRGox0SzJoPUJa0LSWkuV+6BZpwerWILNoqfOgbkHSevOE10ZPCEbrWpZMy7zLbfZ5WCi6pb2VtLTFyzYxL09aILnVrNbNmuimYynYXBLweFgguqVOcJIxjVoOPlgyt9Byy+3g48jsmVifTFpIDt5SyHJLC2N2q8HcwqK1t2iRtTBSt+AcvJc+Hz/p5MmfMbewdMsdRT91q/Tmow3qFlZuedXbYwzjRt3C84TFE8zH7+23q+dhocwJS70GUY+a9350zKSFUwlLMOp+bWyNmHBOiDfLuHpi060IWVlGWmAz+Ljfiu5433SRFtz9ViiYO0GriaQFNnkK8ZKYZezGmJUQiVba32UcQ3fqFjatdow2fPxE3QKlVUPGxDtmrYTsjhF1qzmo+MY68X4L2BNeDj5dCcbDgvvmiX/xYChD/yb0B/jUIHGcZs8UAAAAAElFTkSuQmCC"})[Zt.id])}catch(e){}
dlg.dataset.hero=hero?hero.kind:"none";
let W=1080,H=1350,cv=document.createElement("canvas");cv.width=W;cv.height=H;
let c=cv.getContext("2d"),F=(w,s)=>w+" "+s+"px Pretendard, 'Malgun Gothic', sans-serif";
let grad=c.createLinearGradient(0,0,0,H);grad.addColorStop(0,"#7cc7ee");grad.addColorStop(.45,"#e8f6fd");grad.addColorStop(1,"#dff2fb");
c.fillStyle=grad;c.fillRect(0,0,W,H);
let heroH=600;
if(hero){let im=hero.img,iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;
// share.png에는 제목 글자가 박혀 있어 아래쪽을 잘라 쓰고, 라이브 3D 캡처는 전체를 쓴다
let sh=hero.kind==="share"?ih*.66:ih;
let sc=Math.max(W/iw,heroH/sh),dw=iw*sc,dh=sh*sc;
c.save();c.beginPath();c.rect(0,0,W,heroH);c.clip();
c.drawImage(im,0,0,iw,sh,(W-dw)/2,(heroH-dh)/2,dw,dh);c.restore()}
let shade=c.createLinearGradient(0,heroH-300,0,heroH);
shade.addColorStop(0,"rgba(8,42,70,0)");shade.addColorStop(1,"rgba(8,42,70,.62)");
c.fillStyle=shade;c.fillRect(0,heroH-300,W,300);
let rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
// logo chip
c.fillStyle="rgba(255,255,255,.94)";rr(48,44,268,76,24);c.fill();
c.fillStyle="#087af1";rr(64,58,48,48,15);c.fill();
c.fillStyle="#ffdc74";c.beginPath();c.arc(96,73,5,0,7);c.fill();
c.strokeStyle="#fff";c.lineWidth=5;c.lineCap="round";
for(let k=0;k<2;k++){c.beginPath();c.moveTo(72,86+k*10);c.quadraticCurveTo(80,79+k*10,88,86+k*10);c.quadraticCurveTo(96,93+k*10,104,86+k*10);c.stroke()}
c.fillStyle="#132941";c.font=F(850,38);c.textBaseline="middle";c.fillText("물결지도",128,84);
// title + date
let d=new Date(an+"T12:00:00"),dow="일월화수목금토"[d.getDay()];
c.fillStyle="#fff";c.shadowColor="rgba(4,30,55,.45)";c.shadowBlur=14;
c.font=F(850,88);c.fillText(Zt.title,52,heroH-108);
c.font=F(700,40);c.fillText((Wt?"오늘 · ":"")+(d.getMonth()+1)+"월 "+d.getDate()+"일 ("+dow+") 물때",56,heroH-42);
c.shadowBlur=0;
// rows
let ev=(Nt.events&&Nt.events.length?Nt.events:(Nt.list||[]).filter(e=>e[0]>=0&&e[0]<1440));
let lows=ev.filter(e=>!e[2]),highs=ev.filter(e=>e[2]);
let fmtList=a=>a.length?a.map(e=>ln(e[0])+" ("+e[1]+"cm)").join("  ·  "):"—";
let allLows=(Nt.list||[]).filter(e=>!e[2]);
let low=allLows.find(e=>e[0]+60>lt)||allLows[allLows.length-1];
let flat=flatIds.includes(Zt.id);
let rows=[["간조","#0b7ea8","#e2f4fb",fmtList(lows)],
["만조","#0759b8","#e2efff",fmtList(highs)],
Zt.id==="sihwa"?["계절 어종","#165665","#dcf6ee",sihwaSeason(an)[1]+" · 현장 통제 확인"]:[flat?"해루질·갯벌":"간조 산책","#9a5b06","#fff1dc",low?ln(((low[0]-120)%1440+1440)%1440)+" ~ "+ln(((low[0]+60)%1440+1440)%1440):"—"],
["일출 · 일몰","#c24a12","#ffeadd",zi?ln(zi.rise)+"  ·  "+ln(zi.set):"—"]];
let cardY=heroH+40,rowH=rows.length>4?92:104,cardH=rows.length*rowH+36;
c.fillStyle="rgba(255,255,255,.97)";c.shadowColor="rgba(16,56,78,.16)";c.shadowBlur=26;c.shadowOffsetY=8;
rr(48,cardY,W-96,cardH,36);c.fill();c.shadowBlur=0;c.shadowOffsetY=0;
rows.forEach((r,i)=>{let y=cardY+18+i*rowH+rowH/2;
if(i>0){c.strokeStyle="#e6eff6";c.lineWidth=2;c.beginPath();c.moveTo(92,y-rowH/2);c.lineTo(W-92,y-rowH/2);c.stroke()}
c.font=F(800,34);let lw=c.measureText(r[0]).width+44;
c.fillStyle=r[2];rr(88,y-31,lw,62,31);c.fill();
c.fillStyle=r[1];c.fillText(r[0],110,y+2);
c.fillStyle="#17334e";c.font=F(760,rows.length>4?38:41);
c.fillText(r[3],88+lw+30,y+2,W-88-lw-118)});
// footer
let fy=cardY+cardH+34;
c.fillStyle="#0876ed";c.font=F(850,37);c.fillText("https://mulgyeolmap.com/mulgyeol",56,fy+44);
c.fillStyle="#53687e";c.font=F(620,31);
c.fillText("QR을 찍으면 "+Zt.title+" 오늘 물때를 바로 볼 수 있어요",56,fy+104,W-330);
c.font=F(560,26);c.fillStyle="#8aa2b5";
c.fillText("조석예보 기준 · 안전 판단에는 사용하지 마세요",56,fy+150);
if(qr){c.fillStyle="#fff";rr(W-248,fy-6,200,200,24);c.fill();
c.drawImage(qr,W-236,fy+6,176,176)}
return cv}})();

/* ===== 명소·맛집 핀 (미리보기): pins.json의 verified 장소만 3D 장면 위에 핀+목록+설명 카드로 표시 ===== */
(()=>{
const region=document.body?.dataset?.coast;
if(!region)return;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const kakao=p=>p.search?"https://map.kakao.com/link/search/"+encodeURIComponent(p.search):"https://map.kakao.com/link/to/"+encodeURIComponent(p.name)+","+p.lat+","+p.lng;
const naver=p=>p.search?"https://map.naver.com/p/search/"+encodeURIComponent(p.search):"https://map.naver.com/p/directions/-/"+p.lng+","+p.lat+","+encodeURIComponent(p.name)+",,/-/walk";
const tripCatalog=fetch('/mulgyeol/trip.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(d=>d?.[region]).catch(()=>null);
async function showTripOffers(card,p){
 if(p.category!=='sight')return;
 const slot=document.createElement('section');
 slot.className='mgOffers';slot.hidden=true;
 card.querySelector('.mgPinGo').before(slot);
 const data=await tripCatalog;
 if(!data||!card.contains(slot))return;
 const hotels=(data.hotels||[]).filter(h=>h.url.startsWith('https://kr.trip.com/hotels/')&&h.url.includes('Allianceid=')&&h.url.includes('SID='));
 slot.innerHTML='<div class="mgAffHead"><img class="mgAffLogo" src="/mulgyeol/trip-logo.svg" alt="Trip.com"><span class="mgAffChip">제휴</span></div><div class="mgAffList"></div>';
 const list=slot.querySelector('.mgAffList');
 const link=(emoji,label,url,main,badge)=>{
  const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='sponsored noopener noreferrer';
  a.className='mgAffRow'+(main?' main':'');
  a.innerHTML='<span class="mgAffEm" aria-hidden="true">'+emoji+'</span><span class="mgAffName"></span>'+(badge?'<span class="mgAffBadge">'+badge+'</span>':'')+'<span class="mgAffGo" aria-hidden="true">↗</span>';
  a.querySelector('.mgAffName').textContent=label;list.append(a)
 };
 if(p.tripPath&&hotels.length){
  const url=new URL(p.tripPath,'https://kr.trip.com');
  const tags=new URL(hotels[0].url).searchParams;
  for(const key of ['Allianceid','SID','trip_sub1','trip_sub3'])if(tags.has(key))url.searchParams.set(key,tags.get(key));
  if(url.origin==='https://kr.trip.com'){
   if(p.ticketLabel)link('🎟️',p.ticketLabel,url.href);
   else{const info=document.createElement('a');info.className='mgSightInfo';info.href=url.href;info.target='_blank';info.rel='sponsored noopener noreferrer';info.textContent='자세히 보기 ↗';card.querySelector('h2').append(info)}
  }
 }
 if(p.id==='gwangalli-beach'||p.id==='busan-near-1'){
  const tour=data.leisure?.find(x=>x.url.includes('/detail/96899974'));
  if(tour)link('🎟️','광안리 요트 투어',tour.url)
 }
 const displayed=new Set([...card.querySelectorAll('.mgAffRow,.mgSightInfo')].map(a=>a.pathname.replace(/\/$/,'')));
 const activities=(data.leisure||[]).filter(item=>item.price&&item.url.startsWith('https://kr.trip.com/')&&item.url.includes('Allianceid=')&&item.url.includes('SID=')&&!displayed.has(new URL(item.url).pathname.replace(/\/$/,'')));
 for(const item of activities)link('🎟️',item.name,item.url);
 hotels.forEach((item,i)=>link('🏨',item.name,item.url,false,i===0?'추천':''));
 if(!list.querySelector('a'))return;
 const note=document.createElement('p');note.className='mgAffNote';
 note.textContent='위 링크로 예약하면 물결지도가 수수료를 받을 수 있어요.';
 card.append(note);
 slot.hidden=false
}
fetch("/mulgyeol/pins.json?v=coast22-badge").then(r=>r.ok?r.json():null).then(data=>{
 const places=(data?.regions?.[region]?.places||[]).filter(p=>(p.status==="verified"||p.status==="scene")&&(p.listOnly||Array.isArray(p.scene)));
 if(!places.length)return;
 let visible=true,selected=null;
 const layer=document.createElement("div");layer.id="mgPinLayer";layer.setAttribute("aria-label","명소·맛집 핀");
 const btn=document.createElement("button");btn.id="mgPinsBtn";btn.type="button";
 btn.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg><span>명소·맛집 '+places.length+'</span>';
 btn.setAttribute("aria-expanded","false");btn.title="명소·맛집 목록 열기";
 const list=document.createElement("div");list.id="mgPinList";list.hidden=true;
 list.innerHTML='<div class="mgPinListHead"><strong>'+esc(data.regions[region].label)+' 명소·맛집</strong><button type="button" class="mgPinClose" aria-label="목록 닫기">×</button></div>'+
  places.map(p=>'<button type="button" class="mgPinItem" data-id="'+esc(p.id)+'"><span class="mgPinChip '+p.category+'">'+(p.category==="food"?"맛집":"명소")+'</span><span class="mgPinItemName">'+esc(p.name)+'</span><span class="mgPinItemHours">'+esc(p.hours||p.address)+'</span></button>').join("")+
  '<p class="mgPinNote">모형이 있는 장소만 지도에 표시해요. 주변 장소도 목록에서 확인하세요. 지도 앱에서 장소명이나 실제 위치를 확인할 수 있어요.</p>';
 const card=document.createElement("section");card.id="mgPinCard";card.hidden=true;card.setAttribute("aria-label","장소 설명");
 const pinEls=places.filter(p=>!p.listOnly).map(p=>{
  const el=document.createElement("button");el.type="button";el.className="mgPin "+p.category;el.dataset.id=p.id;
  el.innerHTML='<span class="mgPinLabel">'+esc(p.short||p.name)+'</span><span class="mgPinDot" aria-hidden="true"></span>';
  el.setAttribute("aria-label",p.name+" 설명 보기");
  if(p.id==="wolmi-jjangland"&&window.WolmiPark){
   el.setAttribute("aria-label","월미짱랜드 입장하기");
   el.querySelector(".mgPinLabel").innerHTML="월미짱랜드 <b>입장하기</b>";
  }
  el.addEventListener("pointerdown",()=>{pinPressed=true});
  el.addEventListener("click",()=>select(p));
  layer.append(el);return{el,p};
 });
 function select(p){
  if(p.id==='sihwa-fish'||p.id==='sihwa-dig'){
   card.hidden=list.hidden=true;
   document.querySelector(p.id==='sihwa-fish'?'#siCast':'#siDig').click();
   return
  }
  selected=p;
  pinEls.forEach(({el,p:q})=>el.classList.toggle("on",q===p));
  card.innerHTML='<button type="button" class="mgPinClose" aria-label="설명 닫기">×</button>'+
   '<span class="mgPinChip '+p.category+'">'+(p.category==="food"?"맛집":"명소")+'</span>'+
   '<h2>'+esc(p.name)+'</h2><p class="mgPinDesc">'+esc(p.desc)+'</p>'+
   '<p class="mgPinMeta">'+esc(p.address)+(p.hours?'<br>'+esc(p.hours):'')+'</p>'+
   '<div class="mgPinGo"><a class="kakao" target="_blank" rel="noopener" href="'+kakao(p)+'">카카오맵 길찾기</a>'+
   '<a class="naver" target="_blank" rel="noopener" href="'+naver(p)+'">네이버지도 길찾기</a></div>'+
   (p.source?'<a class="mgPinSrc" target="_blank" rel="noopener" href="'+esc(p.source.url)+'">출처: '+esc(p.source.label)+' · '+esc(p.checkedAt||data.checkedAt)+' 확인</a>':"");
  if(p.search){card.querySelector('.kakao').textContent='카카오맵에서 보기';card.querySelector('.naver').textContent='네이버지도에서 보기'}
  if(p.id==="wolmi-jjangland"&&window.WolmiPark){
   let row=document.createElement('div');row.className='wm-links';
   for(const [type,title]of [['claw','인형뽑기'],['ride','관람차 탑승']]){
    let link=document.createElement('button');link.className='mgPlayBtn '+(type==='claw'?'claw':'ferris');link.textContent=title;
    link.onclick=()=>{card.querySelector('.mgPinClose').click();window.WolmiPark.open(type)};
    row.append(link)
   }
   card.querySelector('.mgPinGo').before(row)
  }
  if(p.id.includes('-near-')){
   const view=document.createElement('button');
   view.className='mgExplore';view.textContent='3D 모형 가까이 보기';
   view.onclick=()=>{card.querySelector('.mgPinClose').click();window.mgLandmarkView(p)};
   card.querySelector('.mgPinGo').before(view)
  }
  showTripOffers(card,p);card.scrollTop=0;
  card.hidden=false;list.hidden=true;btn.setAttribute("aria-expanded","false");
  card.querySelector(".mgPinClose").addEventListener("click",()=>{card.hidden=true;selected=null;pinEls.forEach(({el})=>el.classList.remove("on"))});
 }
 btn.addEventListener("click",()=>{
  if(!visible){visible=true;layer.hidden=false;btn.classList.remove("off")}
  list.hidden=!list.hidden;btn.setAttribute("aria-expanded",String(!list.hidden));
  if(!list.hidden)card.hidden=true;
 });
 btn.addEventListener("dblclick",()=>{visible=false;layer.hidden=true;list.hidden=true;card.hidden=true;btn.classList.add("off")});
 list.querySelector(".mgPinClose").addEventListener("click",()=>{list.hidden=true;btn.setAttribute("aria-expanded","false")});
 list.querySelectorAll(".mgPinItem").forEach(el=>el.addEventListener("click",()=>{
  const p=places.find(q=>q.id===el.dataset.id);if(p)select(p);
 }));
 document.body.append(layer,btn,list,card);
 /* 3D 좌표 -> 화면 좌표 투영 (한마디 말풍선과 같은 방식) */
 let lastCamKey="",pinPressed=false;
 addEventListener("pointerup",()=>{pinPressed=false},true);
 addEventListener("pointercancel",()=>{pinPressed=false},true);
 function frame(){
  requestAnimationFrame(frame);
  if(!visible||pinPressed)return;
  const cam=window.__mgCam;if(!cam)return;
  cam.updateMatrixWorld();
  const camKey=cam.matrixWorldInverse.elements.join(",")+cam.zoom+"@"+innerWidth+"x"+innerHeight;
  const nowMs=performance.now();
  if(camKey===lastCamKey&&nowMs-(frame._t||0)<250)return;
  frame._t=nowMs;
  lastCamKey=camKey;
  const e=cam.matrixWorldInverse.elements,pr=cam.projectionMatrix.elements;
  for(const{el,p}of pinEls){
   const[x,z]=p.scene,y=p.height??3.2;
   const vx=e[0]*x+e[4]*y+e[8]*z+e[12],vy=e[1]*x+e[5]*y+e[9]*z+e[13],vz=e[2]*x+e[6]*y+e[10]*z+e[14],vw=e[3]*x+e[7]*y+e[11]*z+e[15];
   const cx=pr[0]*vx+pr[4]*vy+pr[8]*vz+pr[12]*vw,cy=pr[1]*vx+pr[5]*vy+pr[9]*vz+pr[13]*vw,cw=pr[3]*vx+pr[7]*vy+pr[11]*vz+pr[15]*vw;
   const clipZ=pr[2]*vx+pr[6]*vy+pr[10]*vz+pr[14]*vw;if(!(cw>0)||Math.abs(clipZ)>cw){el.style.visibility="hidden";continue}
   const nx=cx/cw,ny=cy/cw;
   if(Math.abs(nx)>.97||ny>.93||ny<-.97){el.style.visibility="hidden";continue}
   el.style.visibility="visible";
   const area=document.getElementById('view').getBoundingClientRect();
   el.style.left=Math.round(area.left+(nx+1)/2*area.width)+"px";
   el.style.top=Math.round(area.top+(1-ny)/2*area.height)+"px";
  }
  /* LED 전광판(시설 간판)과 겹치는 명소 핀은 숨기고, 숙소 카드 아래로도 들어가지 않게 숨김 */
  const blockers=["#spots","#facBtn","#masianBtn","#sokchoBtn","#nolCard","#panel"].map(q=>document.querySelector(q)).filter(e=>e&&!e.hidden&&getComputedStyle(e).visibility!=="hidden"&&getComputedStyle(e).display!=="none").map(e=>e.getBoundingClientRect()).filter(r=>r.width>0&&r.height>0);
  let used=0;
  const limit=Math.max(3,Math.floor(innerWidth/175*Math.min(2,cam.zoom)));
  for(const{el,p}of [...pinEls].sort((a,b)=>Number(b.p===selected)-Number(a.p===selected))){
   if(el.style.visibility!=="visible")continue;
   if(used>=limit&&p!==selected){el.style.visibility="hidden";continue}
   el.style.filter=p===selected?"drop-shadow(0 0 4px #ffb434)":"";
   el.style.removeProperty('--lift');
   const r=el.getBoundingClientRect();
   const fits=t=>t.left>=4&&t.right<=innerWidth-4&&t.top>=4&&t.bottom<=innerHeight-4&&!blockers.some(b=>t.left<b.right&&t.right>b.left&&t.top<b.bottom&&t.bottom>b.top);
   const cur=el._lift||0,now=performance.now();
   if(cur&&fits(new DOMRect(r.x,r.y-cur,r.width,r.height))&&!(fits(r)&&now-(el._liftAt||0)>1500)){
    el.style.setProperty('--lift',cur+'px');
    used++;blockers.push(new DOMRect(r.x,r.y-cur,r.width,r.height));continue
   }
   if(fits(r)){el._lift=0;used++;blockers.push(r);continue}
   const lift=[24,44,64,84].find(d=>fits(new DOMRect(r.x,r.y-d,r.width,r.height)));
   if(lift){
    if(lift!==cur)el._liftAt=now;
    el._lift=lift;
    used++;el.style.setProperty('--lift',lift+'px');
    blockers.push(new DOMRect(r.x,r.y-lift,r.width,r.height))
   }else{el._lift=0;el.style.visibility="hidden"}
  }
 }
 frame();
 /* 미리보기 캡처용: ?pin=<id> 면 설명 카드, ?pinlist=1 이면 목록을 바로 연다 */
 const q=new URLSearchParams(location.search);
 if(q.get("pin")){const p=places.find(x=>x.id===q.get("pin"));if(p)select(p)}
 else if(q.has("pinlist"))btn.click();
}).catch(()=>{});
})();

/* 지역 핵심 시설 정보 버튼 (10개 지역) */
(function(){try{
 var coast=(document.querySelector("[data-coast]")||{}).dataset?.coast;
 var F={
  incheon:{sign:"행복크루즈",tripKey:"월미도 유람선",icon:"⛴️",btn:"월미도 크루즈 정보",name:"월미도해양관광 행복크루즈",pos:[50,34],lines:["약 1시간 20분 운항 · 선상 공연과 갈매기 먹이주기","신분증 필요 · 월요일 휴무 안내가 있어요"],price:"대인 17,000원 · 소인 11,000원 · 48개월 미만 증빙 시 무료",url:"https://wolmidocruise.com/",link:"공식 홈페이지에서 확인 →"},
  busan:{sign:"요트투어",tripKey:"요트",icon:"⛵",btn:"요트투어 정보",name:"블루윙 퍼블릭 요트투어",pos:[50,36],lines:["광안리해양레포츠센터 출항 · 약 50분","승선 30분 전 도착 · 신분증 필수"],price:"주간 대인 20,000원 · 선셋·야간 30,000원대",url:"https://www.gwanganli.co.kr/",link:"공식 홈페이지에서 확인 →"},
  haeundae:{sign:"블루라인파크",tripKey:"블루라인파크",icon:"🚃",btn:"블루라인파크 정보",name:"해운대블루라인파크",pos:[46,34],lines:["해변열차 미포~송정 약 25분 · 스카이캡슐 미포~청사포 약 30분","동절기 해변열차 09:00~19:00 · 스카이캡슐 ~18:00"],price:"해변열차 1회 10,000원(청사포 출발 8,000원) · 스카이캡슐 2인 50,000원 · 3인 55,000원 · 4인 60,000원",url:"https://www.bluelinepark.com/fare.do",link:"공식 홈페이지에서 확인 →"},
  mokpo:{sign:"해상케이블카",tripKey:"목포해상케이블카",icon:"🚠",btn:"해상케이블카 정보",name:"목포해상케이블카",pos:[50,32],lines:["북항~유달산~고하도 · 왕복 약 40분","동절기 월~목 09:00~19:00 · 금~일/공휴일 ~20:00 · 발권 마감 1시간 전","2027년 1월 1일부터 요금이 인상돼요"],price:"일반 왕복 대인 24,000원 · 소인 18,000원 / 크리스탈 왕복 29,000원 · 23,000원",url:"http://www.mmcablecar.com/utilize/fee.html",link:"공식 홈페이지에서 확인 →"},
  yeosu:{sign:"아쿠아플라넷",tripKey:"아쿠아플라넷 여수",icon:"🐠",btn:"아쿠아플라넷 정보",name:"아쿠아플라넷 여수",pos:[50,34],lines:["연중무휴 09:30~19:00 · 매표 마감 18:00","관람 약 2시간"],price:"대인 37,900원 · 청소년·경로 34,900원 · 소인 32,900원 · 36개월 미만 무료",url:"https://www.aquaplanet.co.kr/yeosu/information/use_price.do",link:"공식 홈페이지에서 확인 →"},
  jeju:{sign:"아쿠아플라넷",tripKey:"아쿠아플라넷 제주",icon:"🐠",btn:"아쿠아플라넷 정보",name:"아쿠아플라넷 제주",pos:[50,34],lines:["연중무휴 09:30~18:00 · 매표 17:00 · 입장 17:30 마감","관람 약 2시간 20분"],price:"대인 45,500원 · 청소년·경로 43,600원 · 소인 41,400원 · 36개월 미만 무료",url:"https://www.aquaplanet.co.kr/jeju/information/use_price.do",link:"공식 홈페이지에서 확인 →"},
  daebudo:{sign:"낙조전망대",icon:"🌅",btn:"낙조전망대 정보",name:"구봉도 낙조전망대",pos:[50,34],lines:["상시 개방 · 연중무휴 · 해안산책로 도보 30~40분","서해 일몰 명소예요. 물때와 일몰 시간을 확인하고 가세요"],price:"입장료 없음(무료 전망대)",url:"https://www.ansan.go.kr/tourinfo/common/cntnts/selectContents.do?cntnts_id=C0001971",link:"안산시 관광 안내에서 확인 →"},
  jebudo:{sign:"서해랑",tripKey:"서해랑",icon:"🚠",btn:"서해랑 케이블카 정보",name:"제부도해상케이블카 서해랑",pos:[50,32],lines:["주중 09:00~19:00 · 주말·공휴일 ~20:00","왕복 약 15~20분"],price:"일반 왕복 대인 22,000원 · 소인 18,000원 / 크리스탈 왕복 25,000원 · 20,000원",url:"https://seohaerang.com/info/infoFee",link:"공식 홈페이지에서 확인 →"},
  anmyeondo:{sign:"자연휴양림",icon:"🌲",btn:"자연휴양림 정보",name:"안면도자연휴양림",pos:[50,34],lines:["하절기 09:00~18:00 · 동절기 09:00~17:00 · 폐장 1시간 전 입장","매월 첫째·셋째 수요일 휴무 안내가 있어요"],price:"입장 일반 1,500원 · 청소년·군인 1,300원 · 어린이 700원 · 주차 소·중형 3,000원",url:"https://www.foresttrip.go.kr/pot/rm/ug/selectFcltUseGdncView.do?hmpgId=ID02030086&menuId=004002005&ruleId=205",link:"숲나들e에서 확인 →"},
  ganghwa:{sign:"강화루지",tripKey:"강화루지",icon:"🛷",btn:"강화루지 정보",name:"강화루지 (강화씨사이드리조트)",pos:[50,34],lines:["1.8km 2코스 · 케이블카 포함 약 20분","운영시간은 월별로 달라지고 기상에 따라 휴장할 수 있어요","동막해변에서 차로 이동해야 하는 강화 대표 체험이에요"],price:"루지&케이블카 1회 19,000원 · 2회 31,000원 · 3회 38,000원 · 어린이 1회 7,000원 · 케이블카 왕복만 17,000원",url:"https://www.ganghwa-resort.co.kr/sub/use/use02.jsp",link:"공식 홈페이지에서 확인 →"}
 };
 var f=F[coast];if(!f||!document.body)return;
 var tripUrl=null;
 function buyHtml(){var ou=tripUrl;if(/Android/i.test(navigator.userAgent)){try{var u=new URL(tripUrl);ou="intent://"+u.host+u.pathname+u.search+"#Intent;scheme=https;package=ctrip.english;S.browser_fallback_url="+encodeURIComponent(tripUrl)+";end"}catch(e){}}
  return '<a class="buy" href="'+ou+'"'+(ou.indexOf("intent:")===0?"":' target="_blank" rel="noopener"')+">🎟️ 트립닷컴에서 구매하러 가기 →</a>";}
 if(f.tripKey){fetch("/mulgyeol/trip.json",{cache:"no-cache"}).then(function(r){return r.json()}).then(function(td){
  var list=(td[coast]||{}).leisure||[];
  for(var i=0;i<list.length;i++){if(list[i].name&&list[i].name.indexOf(f.tripKey)>=0&&list[i].url){tripUrl=list[i].url;break}}
  var c=document.getElementById("facCard");
  if(tripUrl&&c&&!c.querySelector("a.buy")){var off=c.querySelector("a:not(.buy)");var tmp=document.createElement("div");tmp.innerHTML=buyHtml()+'<p class="disc">구매 링크를 통해 예약하시면 수수료를 지급받습니다.</p>';
   c.insertBefore(tmp.firstChild,off);c.appendChild(tmp.lastChild);}
 }).catch(function(){});}
 var st=document.createElement("style");
 st.textContent="#facBtn{position:fixed;transform:translate(-50%,-100%);z-index:20;background:radial-gradient(circle,rgba(140,240,255,.35) 1px,transparent 1.4px) 0 0/6px 6px,linear-gradient(180deg,#12263f,#081426);border:2px solid #39d5e8;border-radius:9px;box-shadow:0 0 10px rgba(57,213,232,.85),0 0 22px rgba(57,213,232,.45),inset 0 0 12px rgba(57,213,232,.35);padding:7px 12px 8px;margin:0;font-size:15px;font-weight:800;letter-spacing:1.5px;color:#aef4ff;text-shadow:0 0 6px #39d5e8,0 0 14px #39d5e8;line-height:1;cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent;animation:ledGlow 1.6s ease-in-out infinite alternate}#facBtn::before,#facBtn::after{content:'';position:absolute;top:100%;width:4px;height:14px;background:#33475e}#facBtn::before{left:22%}#facBtn::after{right:22%}@keyframes ledGlow{from{box-shadow:0 0 7px rgba(57,213,232,.6),0 0 16px rgba(57,213,232,.3),inset 0 0 10px rgba(57,213,232,.25)}to{box-shadow:0 0 13px rgba(57,213,232,1),0 0 28px rgba(57,213,232,.6),inset 0 0 16px rgba(57,213,232,.5)}}@media (prefers-reduced-motion:reduce){#facBtn{animation:none}}#facCard{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:61;width:min(330px,88vw);max-height:82vh;overflow:auto;background:#fff;border-radius:18px;padding:18px;box-shadow:0 18px 50px rgba(0,0,0,.4);font-family:Pretendard,sans-serif;color:#123}#facCard h3{margin:0 24px 8px 0;font-size:17px}#facCard p{margin:4px 0;font-size:13.5px;line-height:1.55}#facCard .note{color:#678;font-size:12px}#facCard .x{position:absolute;right:10px;top:8px;border:0;background:none;font-size:18px;cursor:pointer;color:#123}#facCard a{display:block;text-align:center;margin-top:10px;background:none;color:#5f7d86;border:0;text-decoration:underline;text-underline-offset:3px;font-weight:600;font-size:12.5px;padding:2px}#facCard a.buy{background:linear-gradient(135deg,#ff8a3d,#ff5f6d);color:#fff;border:0;padding:12px;text-decoration:none;font-weight:800;font-size:15px;border-radius:12px}#facCard button.ride{display:block;width:100%;text-align:center;margin-top:10px;background:#eef6f8;color:#0b6fa4;border:1px solid #c4dde6;font-weight:700;font-size:13.5px;padding:9px;border-radius:12px;cursor:pointer}#mgCruiseOff{position:fixed;left:50%;bottom:118px;transform:translateX(-50%);z-index:62;background:#0b2a3f;color:#fff;border:2px solid #39d5e8;border-radius:999px;padding:11px 20px;font-size:15px;font-weight:800;box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer}#facCard .disc{color:#89a;font-size:11px;text-align:center;margin-top:8px}#facBtn.mgFacPin{display:grid;justify-items:center;gap:1px;padding:2px;background:none;border:0;box-shadow:none;animation:none;letter-spacing:-.02em;text-shadow:none;font-size:11px;font-weight:750;color:#132941;line-height:normal}#facBtn.mgFacPin::before,#facBtn.mgFacPin::after{display:none}#facBtn.mgFacPin:active{transform:translate(-50%,-100%)}#facBtn.mgFacPin .mgFacPinLabel{white-space:nowrap;background:rgba(255,255,255,.93);border:1px solid rgba(19,41,65,.14);border-radius:999px;padding:2px 7px;box-shadow:0 2px 8px rgba(10,45,75,.22)}#facBtn.mgFacPin .mgFacPinDot{width:13px;height:13px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);border:2px solid #fff;box-shadow:0 2px 6px rgba(10,45,75,.4);background:#0876ed}@media(max-width:480px){#facBtn.mgFacPin{font-size:10px}#facBtn.mgFacPin .mgFacPinLabel{padding:1px 6px}}";
 document.head.appendChild(st);
 var b=document.createElement("button");b.id="facBtn";if(f.tripKey){b.textContent=f.sign||f.name}else{b.className="mgFacPin";b.innerHTML='<span class="mgFacPinLabel">'+(f.sign||f.name)+'</span><span class="mgFacPinDot"></span>'}b.title=f.btn;b.setAttribute("aria-label",f.btn);
 b.style.left=f.pos[0]+"%";b.style.top=f.pos[1]+"%";
 document.body.appendChild(b);
 function open(){
  if(document.getElementById("facCard"))return;
  var c=document.createElement("div");c.id="facCard";
  var html='<button class="x" aria-label="닫기">✕</button><h3>'+f.icon+" "+f.name+"</h3>";
  f.lines.forEach(function(l){html+="<p>"+l+"</p>"});
  html+="<p><b>요금</b> "+f.price+"</p>";
  html+='<p class="note">운영시간·요금은 기상과 운영 사정에 따라 달라질 수 있어요. 가기 전 공식 홈페이지에서 확인하세요.</p>';
  if(coast==="incheon")html+='<button class="ride">🚢 행복크루즈 승선하기</button><p class="note">선착장에서 출항해 월미도 앞바다를 넓게 한 바퀴 돌고 돌아와요.</p>';
  if(tripUrl)html+=buyHtml();
  html+='<a href="'+f.url+'" target="_blank" rel="noopener">'+f.link+"</a>";
  if(tripUrl)html+='<p class="disc">구매 링크를 통해 예약하시면 수수료를 지급받습니다.</p>';
  c.innerHTML=html;document.body.appendChild(c);
  var ride=c.querySelector("button.ride");
  if(ride)ride.onclick=function(){
   c.remove();
   var off=document.createElement("button");off.id="mgCruiseOff";off.textContent="⛴️ 항해 중 · 내리기";
   document.body.appendChild(off);
   var done=function(){off.remove();window.__mgCruiseStart=null;window.__mgResetView&&window.__mgResetView()};
   off.onclick=done;
   window.__mgCruiseDone=function(){off.textContent="⚓ 선착장 도착 · 내리기";setTimeout(function(){if(off.isConnected)done()},1200)};
   window.__mgCruiseLookYaw=window.__mgCruiseLookPitch=0;window.__mgCruiseStart=Date.now();
   if(window.__mgFollow)window.__mgFollow("wolmi-cruise");
  };
  c.querySelector(".x").onclick=function(){c.remove()};
 }
 b.onclick=open;
 if(new URLSearchParams(location.search).get("facility")==="1")setTimeout(open,600);
}catch(e){}})();

/* 시설 이모지 3D 고정: 처음 화면 위치를 3D 지점으로 역산해 카메라 회전·이동·줌을 따라간다 */
(()=>{try{
 const btn=document.querySelector("#masianBtn,#sokchoBtn,#facBtn");if(!btn)return;
 const r0=btn.getBoundingClientRect();
 const sx=(r0.left+r0.width/2)/innerWidth, sy=(r0.bottom)/innerHeight; /* 버튼 아래쪽(시설 지점) 기준 */
 let anchor=null,lastKey="",stableSince=0;if(btn.id==="facBtn"&&document.body.dataset.coast==="incheon")btn.style.visibility="hidden";
 function capture(cam){
  cam.updateMatrixWorld();
  const pr=cam.projectionMatrix.elements,mw=cam.matrixWorld.elements;
  const nx=sx*2-1, ny=1-sy*2;
  /* 직교 카메라: NDC -> 뷰 좌표 (vz=0 평면의 한 점) */
  const vx=(nx-(pr[8]||0))/pr[0], vy=(ny-(pr[9]||0))/pr[5];
  const px=mw[0]*vx+mw[4]*vy+mw[12], py=mw[1]*vx+mw[5]*vy+mw[13], pz=mw[2]*vx+mw[6]*vy+mw[14];
  const dx=mw[8],dy=mw[9],dz=mw[10]; /* 카메라 뒤쪽 방향 */
  const targetY=3.2;
  if(Math.abs(dy)<1e-6)return null;
  const t=(targetY-py)/dy;
  return{x:px+dx*t,y:targetY,z:pz+dz*t};
 }
 function frame(now){
  requestAnimationFrame(frame);
  const cam=window.__mgCam;if(!cam)return;
  cam.updateMatrixWorld();
  if(!anchor){
   const key=cam.matrixWorldInverse.elements.map(v=>v.toFixed(4)).join(",");
   if(key!==lastKey){lastKey=key;stableSince=now;return}
   if(now-stableSince<450)return; /* 기본 뷰가 자리 잡은 뒤 고정 */
   anchor=btn.id==="facBtn"&&document.body.dataset.coast==="incheon"?{x:-6,y:4,z:31}:capture(cam);if(!anchor)return;
   btn.dataset.anchor3d=anchor.x.toFixed(2)+","+anchor.y+","+anchor.z.toFixed(2);
  }
  const e=cam.matrixWorldInverse.elements,pr=cam.projectionMatrix.elements;
  const vx=e[0]*anchor.x+e[4]*anchor.y+e[8]*anchor.z+e[12],
        vy=e[1]*anchor.x+e[5]*anchor.y+e[9]*anchor.z+e[13],
        vz=e[2]*anchor.x+e[6]*anchor.y+e[10]*anchor.z+e[14],
        vw=e[3]*anchor.x+e[7]*anchor.y+e[11]*anchor.z+e[15];
  const cx=pr[0]*vx+pr[4]*vy+pr[8]*vz+pr[12]*vw,
        cy=pr[1]*vx+pr[5]*vy+pr[9]*vz+pr[13]*vw,
        cw=pr[3]*vx+pr[7]*vy+pr[11]*vz+pr[15]*vw;
  if(!cw||vz>0){btn.style.visibility="hidden";return}
  const nx=cx/cw,ny=cy/cw;
  if(Math.abs(nx)>.97||ny>.95||ny<-.97){btn.style.visibility="hidden";return}
  btn.style.visibility="visible";
  btn.style.left=((nx+1)/2*innerWidth)+"px";
  btn.style.top=((1-ny)/2*innerHeight)+"px";
  /* 물때표 패널과 겹치면 LED 전광판 숨김 (패널 위로 보이지 않게) */
  const panel=document.querySelector("#panel");
  if(panel){const r=btn.getBoundingClientRect(),pr2=panel.getBoundingClientRect();
   if(r.left<pr2.right&&r.right>pr2.left&&r.top<pr2.bottom&&r.bottom>pr2.top)btn.style.visibility="hidden";}
 }
 requestAnimationFrame(frame);
}catch(e){}})();

/* LED 전광판 팝업: 딤(바깥 어두운 영역) 터치하면 닫힘 */
(()=>{try{
 const IDS=["facCard","masianCard","sokchoCard","mgPinCard"];
 function sync(){
  const card=IDS.map(id=>document.getElementById(id)).find(e=>e&&!e.hidden);
  let dim=document.getElementById("facDim");
  if(card&&!dim){
   dim=document.createElement("div");dim.id="facDim";
   dim.style.cssText="position:fixed;inset:0;z-index:60;background:rgba(8,18,32,.45);-webkit-tap-highlight-color:transparent";
   dim.addEventListener("click",()=>{if(card.id==="mgPinCard"){const x=card.querySelector(".mgPinClose");if(x)x.click();else card.hidden=true}else card.remove();dim.remove()});
   document.body.appendChild(dim);
  }else if(!card&&dim){dim.remove()}
 }
 new MutationObserver(sync).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden"]});
 sync();
}catch(e){}})();

/* 팝업 뒤로가기: 팝업이 열려 있으면 이전 페이지로 가지 않고 팝업만 닫음. UI로 닫을 때 history.back()을 부르면 지역 이동(location.assign)이 취소되므로 dummy 항목을 남기고 다음 뒤로가기에서 건너뜀 */
(()=>{try{
 const IDS=["mgPinCard","facCard","masianCard","sokchoCard","mgCardDlg","mgMuseumCard","mgVrCard"];
 let pushed=false,dummy=false;const stack=[];
 const openSet=()=>{const set=IDS.map(id=>document.getElementById(id)).filter(e=>e&&!e.hidden);const d=document.querySelector("dialog[open]");if(d)set.push(d);return set};
 function closeOne(el){
  if(el.tagName==="DIALOG"){el.close();return}
  if(el.id==="mgPinCard"){const x=el.querySelector(".mgPinClose");if(x){x.click();return}el.hidden=true;return}
  if(el.id==="mgCardDlg"){el.hidden=true;return}
  el.remove();
 }
 function push(){pushed=true;try{history.pushState(Object.assign({},history.state,{mgOverlay:true}),"",location.href)}catch(e){}}
 function sync(){
  const set=openSet();
  for(const el of set)if(!stack.includes(el))stack.push(el);
  for(let i=stack.length-1;i>=0;i--)if(!set.includes(stack[i]))stack.splice(i,1);
  if(set.length&&!pushed)push();
  else if(!set.length&&pushed){pushed=false;dummy=true;try{history.replaceState(Object.assign({},history.state,{mgOverlay:false}),"",location.href)}catch(e){}}
 }
 window.addEventListener("popstate",()=>{
  const el=stack[stack.length-1]||openSet()[0];
  if(el){pushed=false;dummy=true;closeOne(el);setTimeout(sync,0)}
  else if(dummy){history.back()}
 });
 new MutationObserver(sync).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","open"]});
 sync();
}catch(e){}})();

/* 국립인천해양박물관 가상체험관 — 박물관 자료 복사 없이 공식 VR 링크 연결만 */
(function(){try{
 var coast=(document.querySelector("[data-coast]")||{}).dataset?.coast;
 if(coast!=="incheon")return;
 var VR=[["그리스, 바다가 빚은 위대한 문명","https://my.matterport.com/show/?m=1LDuGCPy944"],["개관기념 기증특별전 순항","https://my.matterport.com/show/?m=7B814SwJMca"],["바다 너머 세상을 본 조선 상인 표류인 문순득","https://my.matterport.com/show/?m=vDKV6aAHUC3"],["고래와 인간","https://my.matterport.com/show/?m=RzbmSCy2RWN"]];
 var style=document.createElement("style");
 style.textContent="#mgMuseumBtn{position:fixed;left:0;top:0;transform:translate(-50%,-100%);visibility:hidden;white-space:nowrap;z-index:25;border:0;border-radius:999px;padding:8px 12px;background:rgba(10,47,71,.88);color:#fff;font:700 13px Pretendard,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.25);cursor:pointer}"
 +"#mgMuseumCard{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:70;width:min(340px,calc(100vw - 32px));max-height:calc(100dvh - 120px);overflow:auto;background:#fff;border-radius:20px;padding:20px 18px 16px;box-shadow:0 18px 50px rgba(0,0,0,.35);font-family:Pretendard,sans-serif;color:#123}"
 +"#mgMuseumCard h2{margin:0 28px 4px 0;font-size:20px}#mgMuseumCard .sub{margin:0 0 14px;color:#567;font-size:13px}"
 +"#mgMuseumCard .x{position:absolute;right:12px;top:10px;border:0;background:none;font-size:20px;cursor:pointer;color:#678}"
 +"#mgMuseumCard .hall{display:flex;gap:10px;padding:10px 0;border-top:1px solid #e6eef3}#mgMuseumCard .hall b{font-size:14px}#mgMuseumCard .hall p{margin:2px 0 0;font-size:12.5px;color:#567;line-height:1.45}"
 +"#mgMuseumCard .vr{display:block;background:#0a6ebd;color:#fff;text-decoration:none;font-weight:700;font-size:13.5px;border-radius:12px;padding:11px 13px;margin:8px 0 0}#mgMuseumCard .vrt{margin:16px 0 2px;font-size:14px;font-weight:800}"
 +"#mgMuseumCard .note{font-size:11.5px;color:#789;line-height:1.5;margin:6px 0 0}#mgMuseumCard .info{font-size:13px;line-height:1.6;background:#f2f8fb;border-radius:12px;padding:10px 12px;margin-top:12px}";
 document.head.appendChild(style);
 var b=document.createElement("button");b.id="mgMuseumBtn";b.innerHTML='🏛️ 해양박물관 <span style="background:#ffcf3f;color:#5a3b00;border-radius:999px;padding:1px 7px;font-size:11px;font-weight:900;vertical-align:1px">VR</span>';
 function openVr(idx){
  var old=document.getElementById("mgVrCard");if(old)old.remove();
  var v=VR[idx];
  var c=document.createElement("div");c.id="mgVrCard";
  c.style.cssText="position:fixed;inset:8px;z-index:80;background:#0b1c2c;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 18px 50px rgba(0,0,0,.45);font-family:Pretendard,sans-serif";
  var tabs=VR.map(function(t,i){return '<button data-tab="'+i+'" style="flex:1;border:0;padding:9px 4px;font:700 11.5px Pretendard,sans-serif;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:'+(i===idx?"#0a6ebd":"#14344d")+';color:#fff">'+t[0].split(" ").slice(0,2).join(" ")+'</button>'}).join("");
  c.innerHTML='<div style="display:flex;align-items:center;gap:8px;padding:10px 12px;color:#fff"><b style="flex:1;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">🥽 '+v[0]+'</b>'
  +'<a href="'+v[1]+'" target="_blank" rel="noopener" style="color:#9fd3f5;font-size:12px;font-weight:700;text-decoration:none;white-space:nowrap">새 창에서 열기 ↗</a>'
  +'<button class="x" aria-label="닫기" style="border:0;background:none;color:#fff;font-size:20px;cursor:pointer;padding:0 2px">✕</button></div>'
  +'<div style="display:flex">'+tabs+'</div>'
  +'<iframe src="'+v[1]+'" style="flex:1;width:100%;border:0;background:#000" allowfullscreen allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen" title="'+v[0]+' VR 전시"></iframe>'
  +'<p style="margin:0;padding:7px 12px;color:#8fb3cc;font-size:11px">화면이 안 뜨면 위의 \'새 창에서 열기\'를 눌러주세요. 국립인천해양박물관 공식 VR 전시예요.</p>';
  document.body.appendChild(c);
  c.querySelector(".x").onclick=function(){c.remove()};
  c.querySelectorAll("[data-tab]").forEach(function(t){t.onclick=function(){openVr(+t.dataset.tab)}});
 }
 function open(){
  if(document.getElementById("mgMuseumCard"))return;
  var c=document.createElement("div");c.id="mgMuseumCard";
  c.innerHTML='<button class="x" aria-label="닫기">✕</button>'
  +'<h2>국립인천해양박물관</h2><p class="sub">가상체험관 · 월미도</p>'
  +'<div class="hall"><span>⚓</span><div><b>상설전시 3실</b><p>해양교류사 · 해양·항만 · 해양문화 전시실</p></div></div>'
  +'<div class="hall"><span>🧒</span><div><b>어린이박물관</b><p>아이들이 배를 몰아보며 노는 체험 공간 (예약제)</p></div></div>'
  +'<div class="hall"><span>🎬</span><div><b>디지털 실감영상실</b><p>270° 대형 화면으로 보는 바다 이야기</p></div></div>'
  +'<p class="vrt">🥽 공식 VR 전시 체험</p>'
  +VR.map(function(v,i){return '<button class="vr" data-vr="'+i+'" style="width:100%;border:0;text-align:left;cursor:pointer;font-family:inherit">🥽 '+v[0]+'</button>'}).join('')
  +'<p class="note">누르면 이 화면 안에서 바로 VR 전시가 열려요.</p>'
  +'<div class="info">관람료 <b>무료</b> · 화~일 10:00~18:00 (입장 마감 17:30)<br>휴관 매주 월요일 · 1월 1일 · 설·추석 당일</div>';
  document.body.appendChild(c);
  c.querySelector(".x").onclick=function(){c.remove()};
  c.querySelectorAll("[data-vr]").forEach(function(btn){btn.onclick=function(){openVr(+btn.dataset.vr)}});
 }
 b.onclick=open;document.body.appendChild(b);
 /* 버튼을 박물관 건물(지붕 위)에 3D 고정: 카메라 이동·회전·줌을 따라가고 화면 밖이면 숨김 */
 var A={x:-52,y:14.6,z:-21};
 (function frame(){
  requestAnimationFrame(frame);
  var cam=window.__mgCam;if(!cam){b.style.visibility="hidden";return}
  cam.updateMatrixWorld();
  var e=cam.matrixWorldInverse.elements,pr=cam.projectionMatrix.elements;
  var vx=e[0]*A.x+e[4]*A.y+e[8]*A.z+e[12],vy=e[1]*A.x+e[5]*A.y+e[9]*A.z+e[13],
      vz=e[2]*A.x+e[6]*A.y+e[10]*A.z+e[14],vw=e[3]*A.x+e[7]*A.y+e[11]*A.z+e[15];
  var cx=pr[0]*vx+pr[4]*vy+pr[8]*vz+pr[12]*vw,cy=pr[1]*vx+pr[5]*vy+pr[9]*vz+pr[13]*vw,
      cw=pr[3]*vx+pr[7]*vy+pr[11]*vz+pr[15]*vw;
  if(!cw||vz>0){b.style.visibility="hidden";return}
  var nx=cx/cw,ny=cy/cw;
  if(Math.abs(nx)>.97||ny>.95||ny<-.97){b.style.visibility="hidden";return}
  b.style.left=((nx+1)/2*innerWidth)+"px";
  b.style.top=((1-ny)/2*innerHeight)+"px";
  b.style.visibility="visible";
  var panel=document.querySelector("#panel");
  if(panel){var r=b.getBoundingClientRect(),pr2=panel.getBoundingClientRect();
   if(r.left<pr2.right&&r.right>pr2.left&&r.top<pr2.bottom&&r.bottom>pr2.top)b.style.visibility="hidden";}
 })();
 var q=new URLSearchParams(location.search);if(q.get("museum")==="1")setTimeout(open,800);if(q.get("vr")!==null)setTimeout(function(){openVr(Math.min(3,Math.max(0,+q.get("vr")||0)))},900);
}catch(e){}})();

/* 팝업 열리면 다른 메뉴 숨김: 명소·시설·다이얼로그·가상체험관 등 모든 팝업 공통, 닫으면 복귀 */
(()=>{try{
 const IDS=["mgPinCard","facCard","masianCard","sokchoCard","mgCardDlg","mgMuseumCard","mgVrCard"];
 const style=document.createElement("style");
 style.textContent="body.mgPopupOpen :is(#menus,#menuToggle,#nolCard,#mgMuseumBtn,#mgShare,#mgPinLayer,#mgPinsBtn,#facBtn,#shoutBubble,#speech,.mgPin){visibility:hidden!important}";
 document.head.appendChild(style);
 function sync(){
  const open=IDS.some(id=>{const e=document.getElementById(id);return e&&!e.hidden})||!!document.querySelector("dialog[open]");
  document.body.classList.toggle("mgPopupOpen",open);
 }
 new MutationObserver(sync).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","open"]});
 sync();
}catch(e){}})();

/* 행복크루즈 탑승 시점: 드래그로 둘러보기 */
(function(){try{var coast=(document.querySelector("[data-coast]")||{}).dataset?.coast;if(coast!=="incheon")return;var drag=null;var st=document.createElement("style");st.textContent="#cruiseSkyView{position:fixed;top:max(15px,env(safe-area-inset-top));right:16px;border:1px solid #ffffff88;background:#092e49cc;color:white;z-index:62;border-radius:24px;font:600 14px sans-serif;padding:11px 18px;cursor:pointer}body.mgCruising :is(#menus,#menuToggle,#mgPinLayer,#mgMuseumBtn,#facBtn,#spots,#mgShare,#speech){visibility:hidden!important}body.mgCruising #nolCard{visibility:hidden!important}body.mgCruising #panel,body.mgCruising .downGuide{display:none!important}body.mgCruising #mgCruiseOff{bottom:max(12px,env(safe-area-inset-bottom))!important}#mgCruiseRail{display:none;position:fixed;left:0;right:0;bottom:0;height:118px;z-index:28;pointer-events:none;background:linear-gradient(to bottom,transparent 0,transparent 34px,#e8eef2 34px,#e8eef2 40px,transparent 40px,transparent 62px,#cfd9de 62px,#cfd9de 66px,transparent 66px),repeating-linear-gradient(to right,transparent 0,transparent 46px,rgba(232,238,242,.92) 46px,rgba(232,238,242,.92) 52px,transparent 52px,transparent 98px),linear-gradient(to bottom,transparent 0,transparent 82px,#d7263d 82px,#d7263d 88px,#8c1d2f 88px,#5f1220 100%);background-size:100% 100%,100% 52px,100% 100%;background-repeat:no-repeat,no-repeat,no-repeat;background-position:0 0,0 34px,0 0}body.mgCruising #mgCruiseRail{display:block}";document.head.appendChild(st);var rail=document.createElement("div");rail.id="mgCruiseRail";document.body.appendChild(rail);var cap=document.createElement("div");cap.id="mgCruiseCaption";cap.style.cssText="display:none;position:fixed;left:50%;bottom:76px;transform:translateX(-50%);z-index:61;background:rgba(8,42,63,.82);color:#fff;border-radius:999px;padding:8px 16px;font-size:14px;font-weight:700;white-space:nowrap;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,.25)";document.body.appendChild(cap);setInterval(function(){if(!window.__mgCruiseStart||Math.abs(window.__mgCruiseLookYaw)>.26||Math.abs(window.__mgCruiseLookPitch)>.2||document.getElementById("cruiseSkyView")?.textContent==="항로 보기"){cap.style.display="none";return}var pr=(Date.now()-window.__mgCruiseStart)/96000;cap.textContent=pr<.22?"월미도 문화의거리가 보여요":pr<.42?"저쪽이 영종도예요":pr<.6?"영종도 방향 바다예요 · 갈매기가 따라와요":pr<.76?"영종대교 방향이에요":pr<.9?"월미빛등대와 관람차가 보여요":"선착장으로 돌아가고 있어요";cap.style.display="block"},300);setInterval(function(){document.body.classList.toggle("mgCruising",!!window.__mgCruiseStart)},300);window.__mgCruiseLookYaw=0;window.__mgCruiseLookPitch=0;addEventListener("pointerdown",function(e){if(window.__mgCruiseStart&&!e.target.closest("button"))drag={x:e.clientX,y:e.clientY,id:e.pointerId}},true);addEventListener("pointermove",function(e){if(!drag||e.pointerId!==drag.id||!window.__mgCruiseStart)return;window.__mgCruiseLookYaw=Math.max(-2.4,Math.min(2.4,window.__mgCruiseLookYaw-(e.clientX-drag.x)*.005));window.__mgCruiseLookPitch=Math.max(-.35,Math.min(1.37,window.__mgCruiseLookPitch-(e.clientY-drag.y)*.003));drag.x=e.clientX;drag.y=e.clientY},true);addEventListener("pointerup",function(){drag=null},true);addEventListener("pointercancel",function(){drag=null},true);}catch(e){}})();
