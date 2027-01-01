/* 물결지도 주간 물때 달력 이미지 저장·공유 (미리보기)
   기존 지역별 물때 JSON(/mulgyeol/data/{id}.json)의 오늘부터 7일치를
   Canvas 세로형 이미지(1080x1680)로 그려 저장/공유한다. */
(function () {
  'use strict';
  var REGIONS = {
    incheon: '인천 월미도', masian: '인천 마시안 갯벌', sihwa: "안산 시화방조제", daebudo: '안산 대부도',
    jebudo: '화성 제부도', anmyeondo: '태안 안면도', ganghwa: '강화 동막해변',
    busan: '부산 광안리', haeundae: '부산 해운대', yeosu: '여수 돌산',
    mokpo: '목포 목포항', jeju: '제주 제주항', sokcho: '속초 속초항'
  };
  var DOW = ['일', '월', '화', '수', '목', '금', '토'];
  var cache = {};          // id -> Promise<json>
  var state = { blob: null, fileName: '', regionId: '', title: '', range: '' };

  function currentRegionId() {
    // 지도에서 지역을 바꾼 경우 #location 제목으로 현재 지역을 맞춘다.
    var loc = (document.getElementById('location') || {}).textContent || '';
    loc = loc.trim();
    for (var id in REGIONS) if (REGIONS[id] === loc) return id;
    var fromBody = document.body && document.body.dataset && document.body.dataset.coast;
    return REGIONS[fromBody] ? fromBody : 'incheon';
  }
  function todayKST() {
    // 한국 시각 기준 오늘 날짜(YYYY-MM-DD)
    var parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(new Date());
    return parts; // en-CA => YYYY-MM-DD
  }
  function addDays(iso, n) {
    var d = new Date(iso + 'T00:00:00Z');
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  }
  function fmtTime(min) {
    var h = Math.floor(min / 60), m = min % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  }
  function loadData(id) {
    if (!cache[id]) {
      cache[id] = fetch('/mulgyeol/data/' + (id === 'sihwa' ? 'daebudo' : id) + '.json')
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .catch(function (e) { delete cache[id]; throw e; });
    }
    return cache[id];
  }

  /* ---------- Canvas 그리기 ---------- */
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function drawCalendar(canvas, regionId, days) {
    var W = 1080, H = 1720;
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext('2d');
    var F = function (w, s) { return w + ' ' + s + 'px Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'; };

    ctx.fillStyle = '#e9f3fa'; ctx.fillRect(0, 0, W, H);

    // 헤더
    var g = ctx.createLinearGradient(0, 0, W, 280);
    g.addColorStop(0, '#0a3a63'); g.addColorStop(0.55, '#0f63ad'); g.addColorStop(1, '#1593c9');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, 280);
    // 물결 장식
    ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = '#ffffff';
    [[880, 40, 190], [1010, 150, 130], [760, 210, 90]].forEach(function (c) {
      ctx.beginPath(); ctx.arc(c[0], c[1], c[2], 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
    ctx.beginPath();
    for (var x = 0; x <= W; x += 8) {
      var y = 258 + Math.sin(x / 90) * 13;
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.lineTo(W, 280); ctx.lineTo(0, 280); ctx.closePath();
    ctx.fillStyle = '#e9f3fa'; ctx.fill();

    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#bfe3ff'; ctx.font = F(700, 34);
    ctx.fillText('🌊 물결지도 · 주간 물때 달력', 56, 78);
    ctx.fillStyle = '#ffffff'; ctx.font = F(800, 72);
    ctx.fillText(REGIONS[regionId], 56, 162);
    var first = days[0].iso, last = days[days.length - 1].iso;
    var range = first.replace(/-/g, '.') + ' ~ ' + last.slice(5).replace('-', '.');
    ctx.fillStyle = '#d9efff'; ctx.font = F(600, 36);
    ctx.fillText(range + '  ·  오늘부터 7일', 56, 222);

    // 범례
    ctx.font = F(700, 30); ctx.textAlign = 'right';
    ctx.fillStyle = '#ffd166'; ctx.fillText('● 간조(물 빠짐)', W - 56, 78);
    ctx.fillStyle = '#ffffff'; ctx.fillText('● 만조(물 참)', W - 56, 122);
    ctx.textAlign = 'left';

    // 날짜 카드 7장
    var top = 306, rowH = 172, gap = 14;
    days.forEach(function (day, i) {
      var y = top + i * (rowH + gap);
      var d = new Date(day.iso + 'T00:00:00Z');
      var dow = d.getUTCDay();
      ctx.save();
      ctx.shadowColor = 'rgba(16,53,84,.14)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 5;
      roundRect(ctx, 40, y, W - 80, rowH, 26);
      ctx.fillStyle = day.isToday ? '#fff8e6' : '#ffffff'; ctx.fill();
      ctx.restore();
      if (day.isToday) {
        roundRect(ctx, 40, y, W - 80, rowH, 26);
        ctx.strokeStyle = '#f2b63c'; ctx.lineWidth = 4; ctx.stroke();
      }
      // 날짜 블록
      ctx.fillStyle = dow === 0 ? '#d64545' : dow === 6 ? '#1266c4' : '#173a57';
      ctx.font = F(800, 56);
      ctx.fillText((d.getUTCMonth() + 1) + '/' + d.getUTCDate(), 72, y + 78);
      ctx.font = F(700, 34);
      ctx.fillStyle = '#5a748c';
      ctx.fillText(DOW[dow] + '요일', 74, y + 122);
      if (day.isToday) {
        roundRect(ctx, 72, y + 138, 80, 30, 15);
        ctx.fillStyle = '#f2b63c'; ctx.fill();
        ctx.fillStyle = '#4a3200'; ctx.font = F(800, 24); ctx.textAlign = 'center';
        ctx.fillText('오늘', 112, y + 160); ctx.textAlign = 'left';
      }
      // 구분선
      ctx.strokeStyle = '#e2edf5'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(292, y + 26); ctx.lineTo(292, y + rowH - 26); ctx.stroke();

      // 간조 / 만조
      var lows = day.events.filter(function (e) { return e[2] === 0; });
      var highs = day.events.filter(function (e) { return e[2] === 1; });
      function line(label, color, list, ly) {
        roundRect(ctx, 324, ly - 34, 76, 44, 12);
        ctx.fillStyle = color; ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = F(800, 28); ctx.textAlign = 'center';
        ctx.fillText(label, 362, ly - 3); ctx.textAlign = 'left';
        ctx.fillStyle = '#173a57'; ctx.font = F(750, 40);
        var text = list.length
          ? list.map(function (e) { return fmtTime(e[0]); }).join('   ')
          : '—';
        ctx.fillText(text, 424, ly);
        var tw = ctx.measureText(text).width;
        ctx.fillStyle = '#7b93a9'; ctx.font = F(600, 29);
        var cm = list.map(function (e) { return e[1] + 'cm'; }).join(' · ');
        if (cm) ctx.fillText(cm, 424 + tw + 30, ly);
      }
      line('간조', '#c98a12', lows, y + 56);
      line('만조', '#1266c4', highs, y + 112);

      // 하루 수위 곡선(스파크라인)
      if (day.heights && day.heights.length > 1) {
        var sx = 324, sw = W - 80 - 324 + 40 - 36, sy = y + rowH - 20, sh = 20;
        var min = Math.min.apply(null, day.heights), max = Math.max.apply(null, day.heights);
        var span = Math.max(1, max - min);
        ctx.beginPath();
        day.heights.forEach(function (v, j) {
          var px = sx + (j / (day.heights.length - 1)) * sw;
          var py = sy - ((v - min) / span) * sh;
          j === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
        });
        ctx.strokeStyle = '#35a6d8'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.stroke();
        ctx.lineTo(sx + sw, sy + 6); ctx.lineTo(sx, sy + 6); ctx.closePath();
        ctx.fillStyle = 'rgba(53,166,216,.16)'; ctx.fill();
      }
    });

    // 푸터
    var fy = top + 7 * (rowH + gap) + 26;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#0f63ad'; ctx.font = F(800, 38);
    ctx.fillText('mulgyeolmap.com/mulgyeol/' + regionId + '/', W / 2, fy);
    ctx.fillStyle = '#6d879e'; ctx.font = F(550, 28);
    ctx.fillText('조석예보 기준 · cm는 기본수준면 기준 높이 · 실제 바다 상황은 현장에서 확인하세요', W / 2, fy + 46);
    ctx.textAlign = 'left';
    return range;
  }

  /* ---------- UI ---------- */
  var els = {};
  function coastPlanner(bar){
    const make=(parent,tag,label='',cls='')=>{
      const e=document.createElement(tag);e.className=cls;e.textContent=label;
      if(tag==='button')e.type='button';
      parent.appendChild(e);return e;
    };
    const style=make(document.head,'style');
    style.textContent=`
    #places .compareStart,.mgCalBar .compareStart{width:100%;padding:12px;border-radius:15px;border:0;background:#eaf1ff;color:#1946bb;font:700 15px Pretendard,sans-serif;margin:6px 0}
    #coastPlanner{box-sizing:border-box;inset:0;margin:auto;padding:0 15px 18px;width:min(94vw,450px);height:fit-content;max-height:86dvh;overflow:auto;overscroll-behavior:contain;border:0;border-radius:24px;color:#142440;background:#f3f6fc;font:15px/1.5 Pretendard,sans-serif;box-shadow:0 18px 90px #0825514d}
    #coastPlanner::backdrop{background:#071a3f77}
    #coastPlanner .cpLine{display:flex;align-items:center;gap:7px}
    #coastPlanner .cpTop{position:sticky;top:0;background:inherit;padding:14px 0 8px;z-index:1}
    #coastPlanner :is(button,select){font:700 14px Pretendard,sans-serif;color:#214cbe;background:#e8efff;border:0;border-radius:13px;min-height:42px;padding:8px 12px}
    #coastPlanner select{min-width:0;flex:1;background:white;color:#203454}
    #coastPlanner b{flex:1;font-size:17px}#coastPlanner .cpTop b{font-size:20px}
    #coastPlanner .cpCard{background:white;margin:10px 0;padding:14px;border-radius:18px}
    #coastPlanner .cpStar{font-size:23px;width:42px;padding:0;background:transparent}#coastPlanner .cpStar[aria-pressed=true]{color:#be7500}
    #coastPlanner .cpPills{display:flex;gap:6px;overflow-x:auto;padding-top:9px}#coastPlanner .cpPills button{flex:none;background:#2350c8;color:white}
    #coastPlanner .cpRow{display:flex;gap:18px;align-items:center;font-weight:700;font-variant-numeric:tabular-nums;margin:6px 0}
    #coastPlanner .cpRow span{color:#115f87;font-size:13px}#coastPlanner .cpRow+.cpRow span{color:#3154cd}
    #coastPlanner small{display:block;color:#51637b;margin:5px 0;font-size:13px}
    #coastPlanner a{display:block;text-decoration:none;color:#204abd;font-weight:700;padding:9px 0}
    #coastPlanner .cpOffer{border-top:1px solid #dbe4f5;font-size:14px}
    #coastPlanner summary{cursor:pointer;font-weight:700;padding:9px 0}
    `;
    const dialog=make(document.body,'dialog');dialog.id='coastPlanner';dialog.setAttribute('aria-label','해안 비교');
    let stars=[],current,other,date,activity,renderId=0;
    try{stars=[...new Set(JSON.parse(localStorage.mgFavCoasts))].filter(k=>Object.hasOwn(REGIONS,k))}catch{}
    const top=make(dialog,'div','','cpLine cpTop');make(top,'b','내 바다 · 물때 비교');
    const close=make(top,'button','닫기');close.onclick=()=>dialog.close();
    const controls=make(dialog,'div','','cpLine'),when=make(controls,'select'),mode=make(controls,'select');
    when.setAttribute('aria-label','비교 날짜');mode.setAttribute('aria-label','활동');
    for(const name of ['물때 전체','해변 산책','바다 사진'])mode.add(new Option(name,name));
    when.onchange=()=>{date=when.value;draw()};mode.onchange=()=>{activity=mode.value;draw()};
    const saved=make(dialog,'div','','cpPills'),cards=make(dialog,'div');
    make(dialog,'small','한국 시간 기준 예측값입니다. 현장 통제와 기상특보를 확인하세요. 시화방조제는 대부도 기준입니다.');
    const load=path=>fetch('/mulgyeol/'+path+'.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null);
    let forecast,trips;
    function draw(){
      const turn=++renderId;
      const clock=new Date(Date.now()+32400000);
      const today=date===clock.toISOString().slice(0,10);
      const minute=today?clock.getUTCHours()*60+clock.getUTCMinutes():0;
      saved.replaceChildren();cards.replaceChildren();
      for(const id of stars){
        const b=make(saved,'button','★ '+REGIONS[id]);b.onclick=()=>{if(id!==current){other=id;draw()}else location.assign('/mulgyeol/'+id+'/')};
      }
      [current,other].forEach((id,i)=>{
        const card=make(cards,'section','','cpCard'),line=make(card,'div','','cpLine');
        const star=make(line,'button',stars.includes(id)?'★':'☆','cpStar');
        star.setAttribute('aria-label',REGIONS[id]+' 즐겨찾기');star.setAttribute('aria-pressed',stars.includes(id));
        star.onclick=()=>{
          stars=stars.includes(id)?stars.filter(k=>k!==id):[id,...stars];
          try{localStorage.mgFavCoasts=JSON.stringify(stars)}catch{}
          draw();cards.querySelectorAll('.cpStar')[i].focus({preventScroll:true});
        };
        if(!i)make(line,'b',REGIONS[id]);
        else{
          const pick=make(line,'select');pick.setAttribute('aria-label','비교할 해안');
          for(const k in REGIONS)if(k!==current)pick.add(new Option(REGIONS[k],k));
          pick.value=id;pick.onchange=()=>{other=pick.value;draw();cards.querySelector('select').focus({preventScroll:true})};
        }
        const map=make(line,'a','지도 ›');map.href='/mulgyeol/'+id+'/';
        const times=make(card,'div','예보를 불러오는 중…'),weather=make(card,'small');
        loadData(id).then(data=>{
          if(turn!==renderId)return;
          const events=data[date]?.[0]||[];times.replaceChildren();
          for(const high of [0,1]){
            const row=make(times,'div','','cpRow');make(row,'span',high?'만조':'간조');
            make(row,'strong',events.filter(e=>e[2]===high).map(e=>fmtTime(e[0])).join('   ·   ')||'—');
          }
          if(!events.length)make(times,'small','해당 날짜의 물때 자료가 없어요.');
          else if(activity==='해변 산책'){
            const t=events.find(e=>!e[2]&&e[0]>=Math.max(540,minute)&&e[0]<1020);
            make(times,'small',t?'낮 간조 '+fmtTime(t)+' 전후에 넓은 모래사장을 볼 수 있어요.':'남은 낮 시간(09~17시)에 간조가 없어요.');
          }
        }).catch(()=>{times.textContent='물때를 불러오지 못했어요.'});
        forecast.then(data=>{
          if(turn!==renderId)return;
          const rows=(data?.regions?.[id]||[]).filter(r=>r.time.startsWith(date)&&Number.isFinite(r.temperature_2m));
          const upcoming=rows.filter(r=>+r.time.slice(11,13)>=Math.floor(minute/60));
          const daytime=upcoming.filter(r=>+r.time.slice(11,13)>=9&&+r.time.slice(11,13)<=16);
          const point=today?upcoming[0]:daytime.find(r=>r.time.endsWith('12:00'))||daytime[0]||upcoming[0];
          weather.textContent=point?point.time.slice(11)+' 예보  ·  '+Math.round(point.temperature_2m)+'°C  ·  바람 '+Math.round(point.wind_speed_10m)+' km/h':'이 날짜의 날씨 예보는 준비 중이에요.';
          if(activity==='바다 사진'){
            const best=daytime.filter(r=>Number(r.time.slice(11,13))*60>=minute&&r.precipitation===0&&Number.isFinite(r.cloud_cover)).sort((a,b)=>a.cloud_cover-b.cloud_cover)[0];
            make(weather,'strong',best?'  ·  맑은 풍경 촬영 후보 '+best.time.slice(11)+' (구름 '+Math.round(best.cloud_cover)+'%)':'  ·  맑은 낮 시간 추천이 없어요.');
          }
        });
        const offers=make(card,'details');make(offers,'summary','주변 체험 · 숙소 보기  ㅣ  제휴');
        offers.ontoggle=async()=>{
          if(!offers.open||offers.childElementCount>1)return;
          const target=make(offers,'div','불러오는 중…');const data=(await (trips ||= load('trip')))?.[id];target.replaceChildren();
          if(!data){trips=null;target.textContent='지금은 추천을 불러올 수 없어요.';return}
          make(target,'small','예약 시 물결지도에 수수료가 지급될 수 있어요. 가격과 일정은 제휴처에서 확인하세요.');
          for(const kind of ['leisure','hotels'])for(const item of (data[kind]||[]).slice(0,2)){
            if(!item.url?.startsWith('https://kr.trip.com/'))continue;
            const link=make(target,'a',(kind==='leisure'?'체험  ·  ':'숙소  ·  ')+item.name+' ↗','cpOffer');link.href=item.url;link.target='_blank';link.rel='sponsored noopener noreferrer';
            link.onclick=()=>window.__mgMeasure?.('planner_partner',[id,kind]);
          }
        };
      });
    }
    function open(){
      current=currentRegionId();other=stars.find(id=>id!==current)||(current==='incheon'?'masian':'incheon');
      date=new Date(Date.now()+32400000).toISOString().slice(0,10);activity=mode.value;
      when.replaceChildren();
      for(let i=0;i<7;i++){const d=addDays(date,i);when.add(new Option((i===0?'오늘 ':i===1?'내일 ':'')+d.slice(5).replace('-','/')+' ('+DOW[new Date(d).getUTCDay()]+')',d))}
      forecast=load('weather');draw();dialog.showModal();dialog.scrollTop=0;
    }
    const start=make(bar,'button','☆  즐겨찾기 · 해안별 물때 비교','compareStart');start.onclick=open;
    const places=document.querySelector('#places');
    if(places){const b=start.cloneNode(true);b.onclick=open;places.querySelector('.line')?.after(b)}
  }
  function buildUI() {
    var style = document.createElement('style');
    style.textContent = [
      '.mgCalBar{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0 4px}',
      '.mgCalBtn{flex:1 1 200px;min-height:52px;border:0;border-radius:14px;cursor:pointer;',
      'font:inherit;font-size:16px;font-weight:800;color:#fff;background:linear-gradient(135deg,#0f63ad,#1593c9);',
      'box-shadow:0 6px 18px rgba(15,99,173,.28);display:flex;align-items:center;justify-content:center;gap:8px}',
      '.mgCalBtn:active{transform:translateY(1px)}',
      '.mgCalBtn small{font-weight:600;opacity:.85;font-size:13px}',
      '#mgCalSheet{position:fixed;inset:0;z-index:9999;display:none}',
      '#mgCalSheet.open{display:block}',
      '.mgCalDim{position:absolute;inset:0;background:rgba(8,30,50,.62)}',
      '.mgCalPanel{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:min(520px,100%);',
      'max-height:94dvh;overflow:auto;background:#f4f9fd;border-radius:22px 22px 0 0;padding:16px 16px 22px;',
      'box-sizing:border-box;box-shadow:0 -12px 40px rgba(0,0,0,.35)}',
      '@media(min-width:640px){.mgCalPanel{bottom:auto;top:50%;transform:translate(-50%,-50%);border-radius:22px}}',
      '.mgCalHead{display:flex;align-items:center;justify-content:space-between;margin:2px 2px 12px}',
      '.mgCalHead strong{font-size:18px;color:#173a57}',
      '.mgCalClose{border:0;background:#e2edf5;width:38px;height:38px;border-radius:50%;font-size:18px;cursor:pointer;color:#36506a}',
      '#mgCalCanvas{width:100%;height:auto;display:block;border-radius:16px;background:#e9f3fa}',
      '.mgCalActions{display:flex;gap:10px;margin-top:14px}',
      '.mgCalActions button{flex:1;min-height:54px;border-radius:14px;border:0;cursor:pointer;font:inherit;',
      'font-size:16px;font-weight:800}',
      '#mgCalSave{background:linear-gradient(135deg,#0f63ad,#1593c9);color:#fff}',
      '#mgCalShare{background:#fff;color:#0f63ad;border:2px solid #0f63ad!important}',
      '.mgCalActions button:disabled{opacity:.45;cursor:default}',
      '#mgCalMsg{min-height:22px;margin:10px 2px 0;font-size:14px;color:#48627a;text-align:center}'
    ].join('');
    document.head.appendChild(style);

    var bar = document.createElement('div');
    bar.className = 'mgCalBar';
    bar.innerHTML = '<button type="button" class="mgCalBtn" id="mgCalOpen">📅 주간 물때 달력 이미지 <small>저장 · 공유</small></button>';

    // 주간 물때표 바로 아래에 붙인다 (표가 없으면 가이드 맨 앞)
    var table = document.querySelector('#guide table');
    if (table && table.parentNode) table.parentNode.insertBefore(bar, table.nextSibling);
    else {
      var guide = document.querySelector('.guideInner') || document.body;
      guide.appendChild(bar);
    }

    var sheet = document.createElement('div');
    sheet.id = 'mgCalSheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-label', '주간 물때 달력 이미지');
    sheet.innerHTML =
      '<div class="mgCalDim" data-close></div>' +
      '<div class="mgCalPanel">' +
      '<div class="mgCalHead"><strong id="mgCalTitle">주간 물때 달력</strong>' +
      '<button type="button" class="mgCalClose" data-close aria-label="닫기">✕</button></div>' +
      '<canvas id="mgCalCanvas" width="1080" height="1720"></canvas>' +
      '<div class="mgCalActions">' +
      '<button type="button" id="mgCalSave">⬇ 이미지 저장</button>' +
      '<button type="button" id="mgCalShare">공유하기</button></div>' +
      '<p id="mgCalMsg" role="status"></p></div>';
    document.body.appendChild(sheet);

    els.sheet = sheet;
    els.canvas = sheet.querySelector('#mgCalCanvas');
    els.title = sheet.querySelector('#mgCalTitle');
    els.msg = sheet.querySelector('#mgCalMsg');
    els.save = sheet.querySelector('#mgCalSave');
    els.share = sheet.querySelector('#mgCalShare');

    coastPlanner(bar);
    bar.querySelector('#mgCalOpen').addEventListener('click', openSheet);
    sheet.querySelectorAll('[data-close]').forEach(function (el) {
      el.addEventListener('click', closeSheet);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sheet.classList.contains('open')) closeSheet();
    });
    els.save.addEventListener('click', saveImage);
    els.share.addEventListener('click', shareImage);
  }

  function setMsg(t) { els.msg.textContent = t || ''; }
  function closeSheet() {
    els.sheet.classList.remove('open');
    document.body.style.overflow = '';
  }

  function openSheet() {
    var regionId = currentRegionId();
    els.sheet.classList.add('open');
    document.body.style.overflow = 'hidden';
    els.title.textContent = REGIONS[regionId] + ' 주간 물때 달력';
    els.save.disabled = els.share.disabled = true;
    setMsg('물때 자료를 불러오는 중…');
    state.blob = null;

    var start = todayKST();
    loadData(regionId).then(function (data) {
      var days = [];
      for (var i = 0; i < 7; i++) {
        var iso = addDays(start, i);
        var entry = data[iso];
        if (!entry) throw new Error(iso + ' 자료가 없습니다');
        days.push({ iso: iso, isToday: i === 0, events: entry[0] || [], heights: entry[1] || [] });
      }
      // 폰트 로드 후 그려야 글자가 깨지지 않는다
      var ready = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
      return ready.then(function () {
        state.range = drawCalendar(els.canvas, regionId, days);
        state.regionId = regionId;
        state.title = REGIONS[regionId] + ' 주간 물때 달력';
        state.fileName = 'mulgyeol-' + regionId + '-' + start + '-weekly-tide.png';
        return new Promise(function (resolve) {
          els.canvas.toBlob(function (blob) { state.blob = blob; resolve(); }, 'image/png');
        });
      });
    }).then(function () {
      if (!state.blob) throw new Error('이미지를 만들지 못했습니다');
      els.save.disabled = els.share.disabled = false;
      setMsg('오늘부터 7일 · 간조/만조 시각과 높이(cm)');
    }).catch(function (e) {
      setMsg('자료를 불러오지 못했어요. 잠시 뒤 다시 눌러 주세요. (' + e.message + ')');
    });
  }

  function saveImage() {
    if (!state.blob) return;
    var url = URL.createObjectURL(state.blob);
    var a = document.createElement('a');
    a.href = url; a.download = state.fileName;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    setMsg('이미지를 저장했어요. 다운로드 폴더(또는 사진)를 확인해 주세요.');
  }

  function shareImage() {
    if (!state.blob) return;
    var pageUrl = 'https://mulgyeolmap.com/mulgyeol/' + state.regionId + '/';
    var file = null;
    try { file = new File([state.blob], state.fileName, { type: 'image/png' }); } catch (e) { /* 구형 브라우저 */ }
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: state.title, text: state.title + ' ' + state.range })
        .then(function () { setMsg('공유했어요.'); })
        .catch(function (e) { if (!e || e.name !== 'AbortError') fallbackShare(pageUrl); });
    } else {
      fallbackShare(pageUrl);
    }
  }
  function fallbackShare(pageUrl) {
    var text = state.title + ' ' + state.range;
    if (navigator.share) {
      navigator.share({ title: state.title, text: text, url: pageUrl })
        .catch(function (e) { if (!e || e.name !== 'AbortError') copyLink(text, pageUrl); });
    } else copyLink(text, pageUrl);
  }
  function copyLink(text, pageUrl) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text + ' ' + pageUrl)
        .then(function () { setMsg('공유 링크를 복사했어요. 붙여넣어 보내 주세요.'); })
        .catch(function () { setMsg('이미지 저장을 눌러 직접 보내 주세요.'); });
    } else setMsg('이미지 저장을 눌러 직접 보내 주세요.');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildUI);
  else buildUI();
})();
