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
