/* 물결지도 페이지 접근수: 같은 브라우저는 하루(KST)에 1회만 카운팅
   - 전체 접근수는 그날 첫 방문 때만 1회 센다(새로고침·재방문은 다시 세지 않음).
   - 지역별 접속은 event/region_visit/<지역>/<기기> 이벤트로 따로 남긴다.
     같은 브라우저가 같은 지역에 하루 여러 번 와도 지역당 1회만 세고,
     다른 지역으로 이동하면 그 지역은 그날 처음일 때 1회 센다.
     따라서 지역별 합계는 여러 지역을 본 사람 때문에 전체 접근수보다 클 수 있다.
   - 다음 날(KST 자정 이후) 첫 방문 때 전체·지역 모두 다시 1회씩 센다.
   - 카드 클릭 등 이벤트(measure.js)는 이 제한과 무관하게 매번 기록된다.
   - 저장(localStorage)이 막힌 브라우저에서는 기존처럼 방문마다 센다(누락 방지).

   본인 제외(운영자 기기):
   - ?mg-owner=1 링크를 한 번 열면 그 브라우저에서는 전체 접근수·지역별
     접속·카드 노출/클릭 등 모든 GoatCounter 집계에서 제외된다.
     GoatCounter 공식 제외 키(skipgc=t)도 함께 켜서 count() 자체가 막힌다.
   - 주소의 mg-owner 값은 즉시 지워서 새로고침해도 다시 켜지지 않고,
     링크를 그대로 공유해도 다른 사람이 제외되지 않는다.
   - ?mg-owner=0 링크를 열면 제외가 풀리고 그 방문부터 다시 집계된다.
   - 기기·브라우저마다 한 번씩 열어야 한다(휴대폰 브라우저, PC 브라우저 등).
     시크릿 모드·사이트 데이터 삭제 후에는 다시 열어야 한다.

   테스트 접근 제외:
   - 배경화면 모드(?wallpaper=1) 접속도 집계하지 않는다.
   - 미리보기·확인용 주소(?v= 캐시 확인, ?card=·?ad= 카드 미리보기,
     ?danger=·?drone=·?fireworks=·?season=·?day=·?minute=·?shout=·?pin=·
     ?facility= 등), 명시적 ?mg-test=1, 자동화 브라우저(navigator.webdriver),
     로컬 주소(localhost·사설 IP·file:) 접속은 집계하지 않는다.
   - 한 번 테스트로 들어오면 그 탭 세션(sessionStorage) 동안 지역을
     옮겨 다녀도 계속 제외된다. 새 탭·일반 주소로 다시 오면 정상 집계된다.
   - utm_* 같은 캠페인 파라미터는 테스트가 아니므로 제외하지 않는다. */
(() => {
  "use strict";
  const OWNER_KEY = "mgOwnerExclude";
  function ownerExcluded() {
    try {
      return localStorage.getItem(OWNER_KEY) === "1" ||
        localStorage.getItem("skipgc") === "t";
    } catch (_) { return false; }
  }
  function showOwnerToast(message) {
    let shown = false;
    const show = () => {
      if (shown || !document.body) return;
      shown = true;
      const el = document.createElement("div");
      el.id = "mgOwnerToast";
      el.textContent = message;
      el.setAttribute("role", "status");
      el.style.cssText = [
        "position:fixed", "left:50%", "bottom:calc(88px + env(safe-area-inset-bottom))",
        "transform:translateX(-50%)", "z-index:9999", "max-width:calc(100vw - 32px)",
        "padding:11px 16px", "border-radius:999px", "background:rgba(13,42,67,.94)",
        "color:#fff", "font:600 14px/1.35 -apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",
        "text-align:center", "word-break:keep-all",
        "box-shadow:0 8px 24px rgba(0,0,0,.28)", "pointer-events:none"
      ].join(";");
      document.body.appendChild(el);
      /* 지도 초기화가 느려도 읽을 수 있게, load 뒤 6초까지는 남긴다(최대 15초). */
      let removeTimer = setTimeout(() => { el.remove(); }, 15000);
      if (document.readyState !== "complete") {
        window.addEventListener("load", () => {
          clearTimeout(removeTimer);
          removeTimer = setTimeout(() => { el.remove(); }, 6000);
        }, { once: true });
      } else {
        clearTimeout(removeTimer);
        removeTimer = setTimeout(() => { el.remove(); }, 6000);
      }
    };
    if (document.body) show();
    else document.addEventListener("DOMContentLoaded", show, { once: true });
  }
  try {
    const params = new URLSearchParams(location.search);
    const ownerParam = params.get("mg-owner");
    if (ownerParam === "1" || ownerParam === "0") {
      params.delete("mg-owner");
      const query = params.toString();
      history.replaceState(null, "",
        location.pathname + (query ? "?" + query : "") + location.hash);
      if (ownerParam === "1") {
        try {
          localStorage.setItem(OWNER_KEY, "1");
          localStorage.setItem("skipgc", "t");
        } catch (_) {}
        showOwnerToast("✅ 이 기기에서는 내 접속·카드 클릭이 통계에서 제외돼요");
        return;
      }
      try {
        localStorage.removeItem(OWNER_KEY);
        localStorage.removeItem("skipgc");
      } catch (_) {}
      showOwnerToast("통계 집계가 다시 켜졌어요");
    } else if (ownerExcluded()) {
      /* 공식 #toggle-goatcounter로 켠 경우도 우리 키와 맞춰 둔다. */
      try { localStorage.setItem(OWNER_KEY, "1"); } catch (_) {}
      return;
    }
    /* 테스트 접근: 미리보기 파라미터·자동화·로컬 주소는 집계하지 않는다.
       measure.js도 같은 판정을 하므로 카드 노출·클릭까지 함께 빠진다. */
    const TEST_PARAMS = ["mg-test", "wallpaper", "v", "card", "ad", "danger", "dangerSec",
      "dangerReset", "drone", "droneview", "fireworks", "season", "day",
      "minute", "shout", "pin", "pinlist", "facility", "preview", "test"];
    const isLocal = location.protocol === "file:" ||
      /(^|\.)localhost$|^127\.|^10\.|^192\.168\.|^172\.(1[6-9]|2[0-9]|3[0-1])\.|^0\.0\.0\.0$/
        .test(location.hostname);
    let testSession = false;
    try { testSession = sessionStorage.getItem("mgTestSession") === "1"; } catch (_) {}
    if (testSession || isLocal || navigator.webdriver === true ||
        TEST_PARAMS.some((name) => params.has(name) && params.get(name) !== "0")) {
      try { sessionStorage.setItem("mgTestSession", "1"); } catch (_) {}
      return;
    }
  } catch (_) {}
  const KEY = "mgCountedDayV2";
  const OLD_KEY = "mgCountedDay";
  const REGION_NAMES = {
    home: "메인 홈", main: "물결지도 메인",
    incheon: "인천 월미도", masian: "인천 마시안", sihwa: "안산 시화방조제", daebudo: "안산 대부도",
    jebudo: "화성 제부도", anmyeondo: "태안 안면도", ganghwa: "강화 동막",
    busan: "부산 광안리", haeundae: "부산 해운대", sokcho: "속초",
    mokpo: "목포", yeosu: "여수", jeju: "제주"
  };
  let today = "";
  try {
    today = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit"
    }).format(new Date());
  } catch (_) {
    const d = new Date(Date.now() + 9 * 60 * 60 * 1000);
    today = d.toISOString().slice(0, 10);
  }

  function regionKey() {
    const coast = document.body?.dataset?.coast;
    if (coast && REGION_NAMES[coast]) return coast;
    const parts = location.pathname.split("/").filter(Boolean);
    if (parts[0] === "mulgyeol" && parts[1] && REGION_NAMES[parts[1]]) return parts[1];
    if (parts[0] === "mulgyeol") return "main";
    return "home";
  }
  const region = regionKey();

  let state = null;
  let storageOk = true;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) state = JSON.parse(raw);
    if (!state || state.day !== today) {
      /* 이전 미리보기 형식(mgCountedDay=날짜)이 오늘로 남아 있으면
         전체 접근수는 이미 센 것으로 보고 지역 이벤트만 새로 남긴다. */
      const old = localStorage.getItem(OLD_KEY);
      state = { day: today, site: old === today, regions: [] };
    }
    if (!Array.isArray(state.regions)) state.regions = [];
  } catch (_) {
    storageOk = false;
    state = { day: today, site: false, regions: [] };
  }

  const needSite = !state.site;
  const needRegion = !state.regions.includes(region);
  if (!needSite && !needRegion) return;

  let tries = 0;
  const timer = setInterval(() => {
    if (window.goatcounter && typeof window.goatcounter.count === "function") {
      clearInterval(timer);
      try {
        /* no_session: GoatCounter 8시간 세션과 겹쳐 다음 날 첫 방문이
           누락되지 않게, 하루 1회 판단은 이 파일의 날짜 기록만으로 한다. */
        if (needSite) window.goatcounter.count({ no_session: true });
        if (needRegion) {
          const device = innerWidth < 670 ? "mobile" : "desktop";
          window.goatcounter.count({
            path: "event/region_visit/" + region + "/" + device,
            title: "region_visit | " + region + " · " + (REGION_NAMES[region] || region) + " · " + device,
            event: true,
            no_session: true
          });
        }
        if (storageOk) {
          state.site = true;
          if (!state.regions.includes(region)) state.regions.push(region);
          try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {}
        }
      } catch (_) {}
    } else if (++tries > 100) {
      /* count.js가 끝내 안 뜨면 날짜를 기록하지 않아 다음 방문 때 다시 시도한다. */
      clearInterval(timer);
    }
  }, 100);
})();
