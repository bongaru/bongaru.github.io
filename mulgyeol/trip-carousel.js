/* 하단 트립닷컴 캐러셀: 주간 물때표 아래, 스크롤해야 보이는 자리.
   메인 3D 화면·물때 패널은 건드리지 않는다. 자동 넘김 없음(수동 스와이프만). */
(function () {
  var NAMES = {
    incheon: '인천 월미도', masian: '인천 마시안', daebudo: '안산 대부도',
    jebudo: '화성 제부도', anmyeondo: '태안 안면도', ganghwa: '강화 동막',
    busan: '부산 광안리', haeundae: '부산 해운대', sokcho: '속초',
    mokpo: '목포', yeosu: '여수', jeju: '제주'
  };
  var region = document.body.dataset.coast;
  if (!region || !NAMES[region]) return;
  var guide = document.getElementById('guide');
  if (!guide) return;
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      document.body.classList.toggle('mgGuideView', es[0].isIntersecting);
    }, { threshold: 0.01 }).observe(guide);
  }

  function won(n) { return n.toLocaleString('ko-KR') + '원~'; }
  function dateLabel(d) {
    if (!d) return '';
    var today = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(new Date());
    if (d < today) return '';
    var p = d.split('-');
    return ' ' + Number(p[1]) + '/' + Number(p[2]) + ' 기준';
  }
  function card(item, kind, i) {
    var a = document.createElement('a');
    a.className = 'tcCard';
    a.href = item.url;
    a.target = '_blank';
    a.rel = 'noopener sponsored';
    var img = document.createElement('img');
    img.loading = 'lazy';
    img.alt = '';
    img.src = item.img || (kind === 'leisure' ? '/mulgyeol/leisure-default.svg' : '/mulgyeol/stay-default.svg');
    if (!item.img) img.className = 'tcDefault tcHue' + (i % 4);
    img.onerror = function () {
      img.onerror = null;
      img.src = kind === 'leisure' ? '/mulgyeol/leisure-default.svg' : '/mulgyeol/stay-default.svg';
    };
    var body = document.createElement('span');
    body.className = 'tcBody';
    var tag = document.createElement('span');
    tag.className = 'tcTag ' + kind;
    tag.textContent = kind === 'leisure' ? '레저·입장권' : '숙소';
    var name = document.createElement('strong');
    name.textContent = item.name;
    body.append(tag, name);
    if (item.rating) {
      var r = document.createElement('span');
      r.className = 'tcRating';
      r.textContent = '★ ' + item.rating + (item.reviews ? ' · 리뷰 ' + item.reviews.toLocaleString('ko-KR') : '');
      body.append(r);
    }
    if (item.price) {
      var p = document.createElement('span');
      p.className = 'tcPrice';
      p.textContent = won(item.price);
      var d = document.createElement('small');
      d.textContent = dateLabel(item.priceDate);
      p.append(d);
      body.append(p);
    }
    var go = document.createElement('span');
    go.className = 'tcGo';
    go.textContent = '트립닷컴에서 보기 →';
    body.append(go);
    a.append(img, body);
    return a;
  }

  fetch('/mulgyeol/trip.json', { cache: 'no-cache' })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      var entry = data[region];
      if (!entry) return;
      var hotels = entry.hotels || [];
      var leisure = (entry.leisure || []).filter(function (x) { return x.price; });
      if (!leisure.length && entry.leisure && entry.leisure[0]) leisure = [entry.leisure[0]];
      var items = [];
      hotels.forEach(function (h, i) {
        items.push({ item: h, kind: 'hotel' });
        if (leisure[i]) items.push({ item: leisure[i], kind: 'leisure' });
      });
      items = items.slice(0, 12);
      if (!items.length) return;

      var sec = document.createElement('section');
      sec.id = 'tripCarousel';
      sec.setAttribute('aria-label', NAMES[region] + ' 숙소·레저 추천');
      var head = document.createElement('div');
      head.className = 'tcHead';
      var h = document.createElement('h2');
      h.textContent = NAMES[region] + ' 숙소·레저';
      var ad = document.createElement('span');
      ad.className = 'tcAd';
      ad.textContent = '트립닷컴 · AD';
      var hint = document.createElement('span');
      hint.className = 'tcHint';
      hint.textContent = '옆으로 밀어보기 →';
      head.append(h, ad, hint);
      var track = document.createElement('div');
      track.className = 'tcTrack';
      items.forEach(function (x, i) { track.append(card(x.item, x.kind, i)); });
      var note = document.createElement('p');
      note.className = 'tcNote';
      note.textContent = '구매 링크를 통해 예약하시면 수수료를 지급받습니다.';
      sec.append(head, track, note);

      /* 주간 물때표 표 바로 아래(안내 문구 다음)에 삽입 */
      var table = guide.querySelector('table');
      var anchor = table && table.nextElementSibling;
      if (anchor) anchor.after(sec);
      else guide.querySelector('.guideInner').append(sec);
    })
    .catch(function () { /* 실패하면 아무것도 안 띄움 */ });
})();
