/* 물결지도 페이지 접근수: 같은 브라우저는 하루(KST)에 1회만 카운팅
   - 전체 접근수는 그날 첫 방문 때만 1회 센다(새로고침·재방문은 다시 세지 않음).
   - 지역별 접속은 event/region_visit/<지역>/<기기> 이벤트로 따로 남긴다.
     같은 브라우저가 같은 지역에 하루 여러 번 와도 지역당 1회만 세고,
     다른 지역으로 이동하면 그 지역은 그날 처음일 때 1회 센다.
     따라서 지역별 합계는 여러 지역을 본 사람 때문에 전체 접근수보다 클 수 있다.
   - 다음 날(KST 자정 이후) 첫 방문 때 전체·지역 모두 다시 1회씩 센다.
   - 카드 클릭 등 이벤트(measure.js)는 이 제한과 무관하게 매번 기록된다.
   - 저장(localStorage)이 막힌 브라우저에서는 기존처럼 방문마다 센다(누락 방지). */
(() => {
  "use strict";
  const KEY = "mgCountedDayV2";
  const OLD_KEY = "mgCountedDay";
  const REGION_NAMES = {
    home: "메인 홈", main: "물결지도 메인",
    incheon: "인천 월미도", masian: "인천 마시안", daebudo: "안산 대부도",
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
