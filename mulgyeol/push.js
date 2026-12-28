/* 물결지도 만조·간조 푸시 알림 신청 UI
   배포 시 아래 두 값만 채우면 실제 구독이 동작한다 (worker/README.md 참고).
   비어 있으면 미리보기 모드: 신청 내용을 이 기기에만 저장하고 실제 알림은 보내지 않는다. */
(function () {
  'use strict';
  var API_BASE = 'https://mulgyeol-push.bongarus.workers.dev';
  var VAPID_PUBLIC_KEY = 'BMx5GpMq2n3kaj6SNuFvvi6BAjc45mwqvyy8OUwR1KPib7PFJJR4tNvBPYH27j0rL8VI3TPoxiX9PAvJgy1rXf4'; // VAPID 공개키 (base64url). 비밀키는 절대 여기 넣지 않는다.

  var REGIONS = [
    ['incheon', '인천 월미도'], ['masian', '인천 마시안 갯벌'], ['ganghwa', '강화 동막해변'],
    ['daebudo', '안산 대부도'], ['jebudo', '화성 제부도'], ['anmyeondo', '태안 안면도'],
    ['busan', '부산 광안리'], ['haeundae', '부산 해운대'], ['sokcho', '속초항'],
    ['mokpo', '목포항'], ['yeosu', '여수 돌산'], ['jeju', '제주항'],
  ];
  var LS_KEY = 'mgPushPrefs';
  var preview = !API_BASE || !VAPID_PUBLIC_KEY;

  var ua = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  var supported = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

  function loadPrefs() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || null; } catch (_) { return null; }
  }
  function savePrefs(p) {
    try { p ? localStorage.setItem(LS_KEY, JSON.stringify(p)) : localStorage.removeItem(LS_KEY); } catch (_) {}
  }
  function b64uToBytes(s) {
    var pad = '='.repeat((4 - (s.length % 4)) % 4);
    var raw = atob((s + pad).replace(/-/g, '+').replace(/_/g, '/'));
    return Uint8Array.from(raw, function (c) { return c.charCodeAt(0); });
  }

  /* 서비스 워커 등록 (오프라인 캐시 + 푸시 수신) */
  var regPromise = null;
  if ('serviceWorker' in navigator) {
    regPromise = navigator.serviceWorker.register('/mulgyeol/sw.js', { scope: '/mulgyeol/' }).catch(function () { return null; });
    navigator.serviceWorker.addEventListener('message', function (e) {
      if (e.data && e.data.type === 'mg-push-resubscribed' && !preview) {
        var p = loadPrefs();
        if (p) postSubscription(e.data.subscription, p).catch(function () {});
      }
    });
  }

  function postSubscription(subscription, prefs) {
    return fetch(API_BASE + '/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subscription: subscription, region: prefs.region, types: prefs.types, leadMin: prefs.leadMin }),
    }).then(function (r) { if (!r.ok) throw new Error('서버 오류 ' + r.status); });
  }

  /* ---- UI ---- */
  var bellSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';

  var pauseSignups = true;
  function build() {
    var saved = loadPrefs();
    if (pauseSignups && (!saved || saved.preview)) return;
    var tools = document.getElementById('tools');
    if (!tools || document.getElementById('mgPushBtn')) return;
    var btn = document.createElement('button');
    btn.id = 'mgPushBtn';
    btn.className = 'glass icon';
    btn.type = 'button';
    btn.title = '만조·간조 알림';
    btn.setAttribute('aria-label', '만조·간조 알림 신청');
    btn.innerHTML = bellSvg;
    var help = document.getElementById('help');
    if (pauseSignups) {
      btn.className = '';
      btn.textContent = '기존 물때 알림 관리';
      btn.setAttribute('aria-label', btn.textContent);
      (document.querySelector('#guide .guideInner') || tools).appendChild(btn);
    } else tools.insertBefore(btn, help || null);

    var coast = document.body.getAttribute('data-coast') || 'incheon';
    if(coast==='sihwa'){coast='daebudo';REGIONS=REGIONS.map(r=>r[0]==='daebudo'?[r[0],'안산 기준 · 시화방조제 / 대부도']:r)}
    var prefs = loadPrefs();
    var sel = {
      region: (prefs && prefs.region) || coast,
      high: !prefs || prefs.types.indexOf('high') >= 0,
      low: !prefs || prefs.types.indexOf('low') >= 0,
      leadMin: (prefs && prefs.leadMin) || 60,
    };

    var wrap = document.createElement('div');
    wrap.id = 'mgPushWrap';
    wrap.hidden = true;
    wrap.innerHTML =
      '<div id="mgPushPanel" role="dialog" aria-modal="true" aria-label="만조·간조 알림 신청">' +
      '<button id="mgPushClose" type="button" aria-label="닫기">✕</button>' +
      '<h2>🔔 만조·간조 알림</h2>' +
      '<p class="mgSub">물이 가장 많이 차오르는 만조, 가장 많이 빠지는 간조 시간을 미리 알려드려요. 갯벌 체험·낚시·일출 보러 가기 전에 받아보세요.</p>' +
      '<label class="mgLbl" for="mgRegion">해안</label>' +
      '<select id="mgRegion">' + REGIONS.map(function (r) {
        return '<option value="' + r[0] + '"' + (r[0] === sel.region ? ' selected' : '') + '>' + r[1] + '</option>';
      }).join('') + '</select>' +
      '<label class="mgLbl">어떤 때 알려드릴까요?</label>' +
      '<div class="mgChips">' +
      '<button type="button" id="mgHigh" aria-pressed="' + sel.high + '">🌊 만조 (물 차오를 때)</button>' +
      '<button type="button" id="mgLow" aria-pressed="' + sel.low + '">🦀 간조 (갯벌 열릴 때)</button>' +
      '</div>' +
      '<label class="mgLbl" for="mgLead">얼마나 미리?</label>' +
      '<select id="mgLead">' +
      [30, 60, 120].map(function (m) {
        return '<option value="' + m + '"' + (m === sel.leadMin ? ' selected' : '') + '>' + (m < 60 ? m + '분 전' : (m / 60) + '시간 전') + '</option>';
      }).join('') + '</select>' +
      '<div id="mgExtra"></div>' +
      '<button id="mgPushMain" type="button"></button>' +
      '<p id="mgPushMsg" role="status"></p>' +
      '</div>';
    document.body.appendChild(wrap);

    var $ = function (id) { return wrap.querySelector('#' + id); };
    var mainBtn = $('mgPushMain'), msg = $('mgPushMsg'), extra = $('mgExtra');

    function currentPrefs() {
      var types = [];
      if ($('mgHigh').getAttribute('aria-pressed') === 'true') types.push('high');
      if ($('mgLow').getAttribute('aria-pressed') === 'true') types.push('low');
      return { region: $('mgRegion').value, types: types, leadMin: Number($('mgLead').value) };
    }
    function regionName(id) {
      var r = REGIONS.filter(function (x) { return x[0] === id; })[0];
      return r ? r[1] : id;
    }
    function setMsg(text, cls) { msg.textContent = text || ''; msg.className = cls || ''; msg.id = 'mgPushMsg'; }

    function render() {
      var p = loadPrefs();
      if (pauseSignups && (!p || p.preview)) {
        wrap.hidden = true;
        btn.remove();
        return;
      }
      btn.classList.toggle('on', !!p);
      extra.innerHTML = '';
      mainBtn.className = '';
      mainBtn.disabled = false;
      if (isIOS && !standalone) {
        extra.innerHTML =
          '<div class="mgIosSteps"><b>아이폰은 홈 화면에 추가해야 알림을 받을 수 있어요.</b>' +
          '<ol><li>아래쪽 <b>공유 버튼</b>(⬆️)을 눌러주세요</li>' +
          '<li><b>“홈 화면에 추가”</b>를 선택해주세요</li>' +
          '<li>홈 화면에 생긴 <b>물결지도 아이콘</b>으로 다시 열어 이 종 버튼을 눌러주세요</li></ol>' +
          '<span style="color:#678;font-size:13px">iOS 16.4 이상에서 지원돼요.</span></div>';
        mainBtn.textContent = '홈 화면에 추가한 뒤 신청할 수 있어요';
        mainBtn.disabled = true;
        return;
      }
      if (!supported) {
        mainBtn.textContent = '이 브라우저는 알림을 지원하지 않아요';
        mainBtn.disabled = true;
        setMsg('크롬·엣지·삼성 인터넷 등 최신 브라우저에서 열어주세요.', 'err');
        return;
      }
      if (p && p.preview && !preview) {
        mainBtn.textContent = '알림 신청하기';
        setMsg('서버가 연결됐어요. 신청 버튼을 눌러야 실제 알림이 와요.', 'ok');
      } else if (p) {
        mainBtn.textContent = '알림 해지하기';
        mainBtn.className = 'danger';
        setMsg('✅ ' + regionName(p.region) + ' ' +
          p.types.map(function (t) { return t === 'high' ? '만조' : '간조'; }).join('·') +
          ' ' + (p.leadMin < 60 ? p.leadMin + '분' : (p.leadMin / 60) + '시간') + ' 전 알림이 켜져 있어요.' +
          (preview ? ' (미리보기: 서버 연결 전이라 실제 알림은 아직 오지 않아요)' : ''), 'ok');
      } else {
        mainBtn.textContent = '알림 신청하기';
        setMsg(preview ? '미리보기 화면이에요. 신청하면 이 기기에만 저장되고, 서버가 연결되면 실제 알림이 발송돼요.' : '');
      }
    }

    ['mgHigh', 'mgLow'].forEach(function (id) {
      $(id).addEventListener('click', function () {
        var el = $(id);
        el.setAttribute('aria-pressed', el.getAttribute('aria-pressed') !== 'true');
      });
    });

    mainBtn.addEventListener('click', function () {
      var existing = loadPrefs();
      if (existing && !(existing.preview && !preview)) { unsubscribe().then(render); return; }
      if (pauseSignups) return;
      var p = currentPrefs();
      if (!p.types.length) { setMsg('만조와 간조 중 하나 이상 선택해주세요.', 'err'); return; }
      subscribe(p).then(render).catch(function (err) { setMsg(err.message, 'err'); render(); });
    });

    function subscribe(p) {
      if (preview) {
        /* 미리보기: 권한 팝업 없이 신청 흐름만 확인 */
        p.preview = true;
        savePrefs(p);
        return Promise.resolve();
      }
      mainBtn.disabled = true;
      mainBtn.textContent = '신청 중…';
      return Notification.requestPermission().then(function (perm) {
        if (perm !== 'granted') throw new Error('알림 권한이 꺼져 있어요. 브라우저 설정에서 이 사이트의 알림을 허용해주세요.');
        return regPromise;
      }).then(function (reg) {
        if (!reg) throw new Error('서비스 워커를 등록하지 못했어요. 새로고침 후 다시 시도해주세요.');
        return reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: b64uToBytes(VAPID_PUBLIC_KEY),
        });
      }).then(function (sub) {
        return postSubscription(sub.toJSON(), p);
      }).then(function () { savePrefs(p); });
    }

    function unsubscribe() {
      savePrefs(null);
      if (preview || !regPromise) return Promise.resolve();
      return regPromise.then(function (reg) {
        return reg && reg.pushManager.getSubscription();
      }).then(function (sub) {
        if (!sub) return;
        var endpoint = sub.endpoint;
        return fetch(API_BASE + '/unsubscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ endpoint: endpoint }),
        }).catch(function () {}).then(function () { return sub.unsubscribe(); });
      }).catch(function () {});
    }

    /* 미리보기 때 신청해 둔 기기: 실제 구독이 없으면 재신청 안내로 전환 */
    if (!preview && loadPrefs() && regPromise) {
      regPromise.then(function (reg) { return reg && reg.pushManager.getSubscription(); })
        .then(function (sub) {
          var p = loadPrefs();
          if (p && !sub && !p.preview) { p.preview = true; savePrefs(p); render(); }
        }).catch(function () {});
    }
    btn.addEventListener('click', function () { wrap.hidden = false; render(); });
    $('mgPushClose').addEventListener('click', function () { wrap.hidden = true; });
    wrap.addEventListener('click', function (e) { if (e.target === wrap) wrap.hidden = true; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') wrap.hidden = true; });
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
