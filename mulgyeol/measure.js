/* 물결지도 수익 카드 측정 (GoatCounter 이벤트)
   개인정보는 기록하지 않는다. 지역·기기·위치·카드종류·상품명·가격대만 남긴다.

   집계용 이벤트(no_session: 노출·클릭 매번 기록):
     event/card_impression/<위치>/<종류>/<지역>/<기기>
     event/card_click/<위치>/<종류>/<지역>/<기기>
     event/card_close/<위치>/<종류>/<지역>/<기기>
     event/card_next/<위치>/<종류>/<지역>/<기기>
   상품별 상세 이벤트(종류별 합계와 중복 집계하지 말 것):
     event/card_impression_product/<위치>/<종류>/<지역>/<상품명>
     event/card_click_product/<위치>/<종류>/<지역>/<상품명>
     event/card_close_product/<위치>/<종류>/<지역>/<상품명>
     event/card_next_product/<위치>/<종류>/<지역>/<상품명>

   위치: main(지도 위 추천카드), carousel(주간 물때표 아래 캐러셀)
   종류: naver-stay(네이버 호텔), nol-stay(놀 숙소, 교체 전), trip-hotel(트립 호텔), trip-leisure(트립 레저),
         trip-promo(트립 할인특가), app-ad(앱 광고)
   그 밖의 이벤트: facility_open, facility_buy_click, pin_open,
                   pin_directions_click, share_open, push_subscribe

   본인 제외(?mg-owner=1, count-daily.js 참고)가 켜진 브라우저와
   테스트 접근(미리보기 파라미터·?mg-test=1·자동화 브라우저·로컬 주소,
   테스트 세션 중 지역 이동 포함)에서는 카드 노출·클릭을 포함해
   어떤 이벤트도 기록하지 않는다. 판정 목록은 count-daily.js와 맞춘다. */
(() => {
  "use strict";
  try {
    const params = new URLSearchParams(location.search);
    const TEST_PARAMS = ["mg-test", "wallpaper", "v", "card", "ad", "danger", "dangerSec",
      "dangerReset", "drone", "droneview", "fireworks", "season", "day",
      "minute", "shout", "pin", "pinlist", "facility", "preview", "test"];
    const isLocal = location.protocol === "file:" ||
      /(^|\.)localhost$|^127\.|^10\.|^192\.168\.|^172\.(1[6-9]|2[0-9]|3[0-1])\.|^0\.0\.0\.0$/
        .test(location.hostname);
    let testSession = false;
    try { testSession = sessionStorage.getItem("mgTestSession") === "1"; } catch (_) {}
    if (localStorage.getItem("mgOwnerExclude") === "1" ||
        localStorage.getItem("skipgc") === "t" ||
        params.get("mg-owner") === "1") return;
    if (testSession || isLocal || navigator.webdriver === true ||
        TEST_PARAMS.some((name) => params.has(name) && params.get(name) !== "0")) {
      try { sessionStorage.setItem("mgTestSession", "1"); } catch (_) {}
      return;
    }
  } catch (_) {}
  const region = () => document.body?.dataset?.coast || location.pathname.split("/").filter(Boolean)[1] || "main";
  const device = () => (innerWidth < 670 ? "mobile" : "desktop");
  const queue = [];
  function aggregate(action,place,kind){
    if(!['click','impression'].includes(action)||!['mulgyeolmap.com','www.mulgyeolmap.com'].includes(location.hostname))return;
    const body=JSON.stringify({action,place,kind,from:region(),platform:navigator.userAgent.includes('MulgyeolAndroid/')?'app':device()});
    fetch('https://mulgyeol-sea.bongarus.workers.dev/performance',{method:'POST',body,keepalive:true,credentials:'omit'}).catch(()=>{});
  }
  let timer = null;
  function flush() {
    if (window.goatcounter && typeof window.goatcounter.count === "function") {
      while (queue.length) {
        const e = queue.shift();
        try { window.goatcounter.count({ path: e.path, title: e.title, event: true, no_session: true }); } catch (_) {}
      }
      clearInterval(timer); timer = null;
    }
  }
  function send(name, detail, pathSuffix) {
    if(navigator.userAgent.includes('MulgyeolAndroid/'))return;
    const parts = [region(), device(), ...(detail || [])].filter(Boolean).join(" · ");
    queue.push({
      path: "event/" + name + (pathSuffix ? "/" + pathSuffix : ""),
      title: name + " | " + parts
    });
    if (queue.length > 100) queue.shift();
    flush();
    if (queue.length && !timer) {
      let tries = 0;
      timer = setInterval(() => { flush(); if (++tries > 40) { clearInterval(timer); timer = null; queue.length = 0; } }, 250);
    }
  }
  window.__mgMeasure = send;

  function productSlug(name) {
    return String(name || "unknown")
      .trim()
      .replace(/[/?#\\]+/g, "-")
      .replace(/\s+/g, "-")
      .slice(0, 80) || "unknown";
  }
  function priceBucket(price) {
    return !price ? "" : price < 50000 ? "~5만" : price < 100000 ? "5~10만" : price < 200000 ? "10~20만" : "20만~";
  }
  function sendCard(action, info) {
    if (!info || !info.name) return;
    aggregate(action,info.placement,info.type);
    const base = [info.placement, info.type, region()].join("/");
    const detail = [info.placement, info.type, info.name, info.bucket];
    send("card_" + action, detail, base + "/" + device());
    send("card_" + action + "_product", detail, base + "/" + productSlug(info.name));
  }

  function cardInfo() {
    const card = document.querySelector("#nolCard");
    if (!card) return null;
    const name = document.querySelector("#nolName")?.textContent?.trim() || "";
    const go = card.querySelector(".nolGo")?.textContent || "";
    const head = card.querySelector("h2")?.textContent || "";
    let type = "unknown";
    if (go.includes("Play 스토어")) type = "app-ad";
    else if (head.includes("할인 특가")) type = "trip-promo";
    else if (go.includes("트립닷컴")) type = head.includes("레저") ? "trip-leisure" : "trip-hotel";
    else if (go.includes("네이버")) type = "naver-stay";
    else if (go.includes("NOL")) type = "nol-stay";
    const priceText = document.querySelector("#nolPrice")?.textContent || "";
    const price = Number((priceText.match(/[\d,]+/) || ["0"])[0].replace(/,/g, ""));
    /* 프로모션·앱 광고의 설명 문구에 들어간 숫자를 가격으로 오인하지 않는다. */
    const bucket = (type === "trip-promo" || type === "app-ad" || price < 1000) ? "" : priceBucket(price);
    return { card, placement: "main", name, type, bucket };
  }
  function carouselInfo(card) {
    if (!card) return null;
    const name = card.querySelector("strong")?.textContent?.trim() || "";
    const tag = card.querySelector(".tcTag");
    const type = tag?.classList.contains("leisure") ? "trip-leisure" : "trip-hotel";
    const priceText = card.querySelector(".tcPrice")?.textContent || "";
    const price = Number((priceText.match(/[\d,]+/) || ["0"])[0].replace(/,/g, ""));
    return { card, placement: "carousel", name, type, bucket: priceBucket(price) };
  }

  /* 메인 카드 노출: 보이기 시작하거나 상품이 바뀔 때 1회 */
  let lastShown = "";
  function checkImpression() {
    const info = cardInfo();
    if (!info || info.card.hidden || !info.name) { lastShown = ""; return; }
    const key = info.type + "|" + info.name;
    if (key !== lastShown) {
      lastShown = key;
      sendCard("impression", info);
    }
  }
  const card = document.querySelector("#nolCard");
  if (card && "MutationObserver" in window) {
    new MutationObserver(checkImpression).observe(card, { attributes: true, attributeFilter: ["hidden", "class"], childList: true, subtree: true, characterData: true });
  }
  setInterval(checkImpression, 2000);

  /* 캐러셀 노출: 카드가 화면에 절반 이상 들어온 첫 순간에 카드당 1회.
     캐러셀은 fetch 뒤에 생기므로 주기적으로 새 카드를 찾아 관찰한다. */
  if ("IntersectionObserver" in window) {
    const seen = new WeakSet();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.5) return;
        const el = entry.target;
        if (seen.has(el)) return;
        seen.add(el);
        observer.unobserve(el);
        sendCard("impression", carouselInfo(el));
      });
    }, { threshold: [0.5] });
    const scanCarousel = () => {
      document.querySelectorAll(".tcCard:not([data-mg-observed])").forEach((el) => {
        el.dataset.mgObserved = "1";
        observer.observe(el);
      });
    };
    scanCarousel();
    setInterval(scanCarousel, 2000);
  }

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (t.closest("#nolClose")) { sendCard("close", cardInfo()); return; }
    if (t.closest("#nolShuffle")) { sendCard("next", cardInfo()); return; }
    const carousel = t.closest(".tcCard");
    if (carousel) { sendCard("click", carouselInfo(carousel)); return; }
    if (t.closest("#nolCard")) { sendCard("click", cardInfo()); return; }
    const buy = t.closest("#facCard a.buy");
    if (buy) {
      aggregate('click','facility','ticket');
      const facility = document.querySelector("#facCard h2,#facCard h3")?.textContent?.trim() || "unknown";
      send("facility_buy_click", [facility], region() + "/" + productSlug(facility));
      return;
    }
    if (t.closest("#facBtn,#masianBtn,#sokchoBtn")) { send("facility_open", [t.closest("#facBtn,#masianBtn,#sokchoBtn").textContent.trim().slice(0, 30)]); return; }
    const pin = t.closest(".mgPin,.mgPinItem");
    if (pin) { send("pin_open", [pin.getAttribute("aria-label") || pin.textContent.trim().slice(0, 30)]); return; }
    const go = t.closest(".mgPinGo a");
    if (go) { send("pin_directions_click", [go.textContent.trim()]); return; }
    if (t.closest(".bottlePlay")) { send("bottle_app_open", ["mulgyeol_web"]); return; }
    if (t.closest("#mgShare")) { send("share_open", []); return; }
  }, true);

  /* 푸시 신청 완료: 신청 패널 메시지가 완료 문구로 바뀔 때 */
  let pushDone = false;
  setInterval(() => {
    if (pushDone) return;
    const msg = document.querySelector("#mgPushMsg")?.textContent || "";
    if (msg.includes("✅") && /알림|신청/.test(msg)) {
      pushDone = true;
      send("push_subscribe", []);
    }
  }, 3000);

  /* 제휴 페이지: 1~5번째 메뉴 클릭 중 랜덤한 한 번, 하루(KST) 1회만, 기존 카드 데이터의
     사용자 수익링크 중 랜덤으로 새 탭을 연다. 원래 화면은 그대로 둔다.
     본인 제외·테스트 접근은 이 파일 맨 위에서 이미 return 되므로 제외된다. */
  if (navigator.userAgent.includes('MulgyeolAndroid/')) return;
  try {
    const AFF_KEY = "mgAffiliateOnceDay";
    let affToday = "";
    try {
      affToday = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit"
      }).format(new Date());
    } catch (_) {
      affToday = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
    }
    if (localStorage.getItem(AFF_KEY) !== affToday) {
      const affIsMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "") ||
        (window.matchMedia && matchMedia("(pointer: coarse)").matches && window.innerWidth <= 768);
      /* 업체별 동등 비율: 업체를 먼저 균등하게 고르고 그 안에서 링크를 뽑는다.
         모바일 네이버·트립·놀·쿠팡·토스 각 20%, PC는 토스 제외 각 25%. */
      const affGroups = {
        naver: [], trip: [], nol: [],
        coupang: ["https://link.coupang.com/a/jTJSLj93td"],
        toss: []
      };
      /* 토스는 모바일에서만 후보에 넣는다 (PC에는 토스 없음) */
      if (affIsMobile) affGroups.toss.push("https://toss.shopping/_m/1ylEg6Yi");
      const affGroupOf = (v) =>
        /hotels\.naver\.com/.test(v) ? "naver" :
        /kr\.trip\.com/.test(v) ? "trip" :
        /nolmate\.com/.test(v) ? "nol" :
        /coupang\.com/.test(v) ? "coupang" :
        /toss\.(im|me|shopping)/.test(v) ? "toss" : null;
      const affCollect = (v) => {
        if (!v) return;
        if (typeof v === "string") {
          const g = /^https:\/\//.test(v) ? affGroupOf(v) : null;
          if (g && (affIsMobile || g !== "toss")) affGroups[g].push(v);
        } else if (Array.isArray(v)) {
          v.forEach(affCollect);
        } else if (typeof v === "object") {
          Object.values(v).forEach(affCollect);
        }
      };
      /* 링크 목록이 다 모이기 전에는 발동하지 않는다. 먼저 누른 방문자에게
         쿠팡·토스만 후보가 되는 쏠림을 막아 업체별 동등 비율을 지킨다.
         4초 안에 안 모이면 그때까지 모인 업체만으로 발동한다. */
      let affArmed = false;
      const affLoads = ["naver.json", "trip.json", "nol.json"].map((f) =>
        fetch("/mulgyeol/" + f, { cache: "force-cache" })
          .then((r) => (r.ok ? r.json() : null))
          .then(affCollect)
          .catch(() => {})
      );
      Promise.allSettled(affLoads).then(() => { affArmed = true; });
      setTimeout(() => { affArmed = true; }, 4000);
      let affDone = false;
      /* 무조건 첫 버튼이 아니라 1~5번째 버튼 클릭 중 랜덤한 한 번에 발동 */
      const affTargetClick = 1 + Math.floor(Math.random() * 5);
      let affClickCount = 0;
      document.addEventListener("click", (e) => {
        if (affDone) return;
        const t = e.target;
        if (!(t instanceof Element)) return;
        const menu = t.closest('button, [role="button"]');
        if (!menu) return;
        if (menu.closest("#nolCard, .tcCard, #facCard, .mgPinGo")) return;
        if (menu.id === "nolClose" || menu.id === "nolShuffle") return;
        affClickCount++;
        if (affClickCount < affTargetClick || !affArmed) return;
        const affReady = Object.entries(affGroups).filter(([, g]) => g.length);
        if (!affReady.length) return;
        const [affVendor, affGroup] = affReady[Math.floor(Math.random() * affReady.length)];
        const url = affGroup[Math.floor(Math.random() * affGroup.length)];
        const affWin = window.open(url, "_blank");
        if (affWin) { try { affWin.opener = null; } catch (_) {} }
        if (!affWin) {
          /* 팝업이 막히면 오늘 기회를 소진하지 않고 다음 메뉴 클릭에서 다시 시도한다. */
          send("affiliate_once_blocked", [affVendor], affVendor + "/" + device());
          return;
        }
        affDone = true;
        try { localStorage.setItem(AFF_KEY, affToday); } catch (_) {}
        send("affiliate_once", [affVendor], affVendor + "/" + device());
      }, true);
    }
  } catch (_) {}
})();
