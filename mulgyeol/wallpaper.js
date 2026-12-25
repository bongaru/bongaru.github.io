/* 물결지도 배경화면 모드 (?wallpaper=1)
   안드로이드 라이브 배경화면 앱(WebView)이 이 주소로 열면,
   추천카드·메뉴·말풍선·팝업·전광판·핀·광고를 모두 숨기고
   3D 바다 장면과 상단 물때 한 줄만 남긴다.
   - 지역은 주소로 선택한다: /mulgyeol/<지역>/?wallpaper=1
   - 정보 줄을 끄려면 &info=0 을 붙인다.
   - 통계 집계는 count-daily.js·measure.js가 wallpaper 파라미터를
     테스트 접근으로 보고 제외한다.
   - 배터리: requestAnimationFrame을 20fps로 제한한다.
     화면이 꺼지면 브라우저가 rAF를 멈추고, 앱에서는
     onVisibilityChanged로 WebView 자체를 멈춘다. */
(() => {
  "use strict";
  const params = new URLSearchParams(location.search);
  if (params.get("wallpaper") !== "1") return;
  const showInfo = params.get("info") !== "0";
  document.documentElement.classList.add("mgWallpaper");

  /* 20fps 제한: app.js보다 먼저 실행돼야 하므로 이 파일은
     index.html에서 app.js 앞에 defer로 들어간다. */
  const FRAME_MS = 50;
  const nativeRaf = window.requestAnimationFrame.bind(window);
  let queue = [];
  let scheduled = false;
  let lastRun = 0;
  const dispatch = (t) => {
    if (t - lastRun < FRAME_MS - 1) {
      nativeRaf(dispatch);
      return;
    }
    scheduled = false;
    lastRun = t;
    const callbacks = queue;
    queue = [];
    for (const cb of callbacks) cb(t);
  };
  window.requestAnimationFrame = (cb) => {
    queue.push(cb);
    if (!scheduled) {
      scheduled = true;
      nativeRaf(dispatch);
    }
    return queue.length;
  };

  const style = document.createElement("style");
  style.textContent = `
    html.mgWallpaper, html.mgWallpaper body {
      overflow: hidden !important; height: 100%;
      overscroll-behavior: none; touch-action: none;
      -webkit-user-select: none; user-select: none;
      -webkit-tap-highlight-color: transparent;
    }
    /* 장면(#map)과 로딩 화면만 남기고 전부 숨긴다 */
    html.mgWallpaper body > *:not(#map):not(#mgLoading):not(#mgWallpaperInfo) {
      display: none !important;
    }
    html.mgWallpaper #menus, html.mgWallpaper #menuToggle,
    html.mgWallpaper #speech, html.mgWallpaper #nolCard,
    html.mgWallpaper #demoBanner, html.mgWallpaper .downGuide,
    html.mgWallpaper #guide, html.mgWallpaper #mgDanger,
    html.mgWallpaper #mgPinLayer, html.mgWallpaper #mgPinCard,
    html.mgWallpaper #facBtn, html.mgWallpaper #masianBtn,
    html.mgWallpaper #sokchoBtn, html.mgWallpaper #facCard,
    html.mgWallpaper #masianCard, html.mgWallpaper #sokchoCard,
    html.mgWallpaper #shoutBubble, html.mgWallpaper #mgShout,
    html.mgWallpaper #mgPushWrap, html.mgWallpaper #mgShare,
    html.mgWallpaper #mgOwnerToast {
      display: none !important;
    }
    html.mgWallpaper #map {
      position: fixed !important; inset: 0 !important;
      pointer-events: none !important;
    }
    #mgWallpaperInfo {
      position: fixed; left: 50%;
      top: calc(env(safe-area-inset-top, 0px) + 54px);
      transform: translateX(-50%);
      z-index: 50; max-width: calc(100vw - 40px);
      padding: 10px 18px 11px; border-radius: 20px;
      background: rgba(10, 38, 61, .55);
      -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
      color: #fff; text-align: center; pointer-events: none;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      box-shadow: 0 6px 24px rgba(0, 0, 0, .18);
    }
    #mgWallpaperInfo .mgWpRegion {
      display: block; font-size: 15px; font-weight: 700;
      letter-spacing: -.01em; white-space: nowrap;
    }
    #mgWallpaperInfo .mgWpTide {
      display: block; margin-top: 2px; font-size: 13px; font-weight: 500;
      opacity: .92; word-break: keep-all;
    }
  `;
  document.head.appendChild(style);

  if (!showInfo) return;

  const info = document.createElement("div");
  info.id = "mgWallpaperInfo";
  info.setAttribute("role", "status");
  info.innerHTML =
    '<span class="mgWpRegion"></span><span class="mgWpTide"></span>';
  const regionEl = info.querySelector(".mgWpRegion");
  const tideEl = info.querySelector(".mgWpTide");

  function refresh() {
    const locationEl = document.querySelector("#location");
    const guideEl = document.querySelector("#tideGuide");
    const heightEl = document.querySelector("#height");
    const region = locationEl ? locationEl.textContent.trim() : "물결지도";
    const height = heightEl ? heightEl.textContent.trim() : "";
    regionEl.textContent =
      region + (height && height !== "–" ? " · 수위 " + height + "cm" : "");
    tideEl.textContent = guideEl ? guideEl.textContent.trim() : "";
    info.style.display = tideEl.textContent ? "" : "none";
  }

  const mount = () => {
    document.body.appendChild(info);
    refresh();
    /* 물때 데이터가 늦게 도착하면 문구가 뒤늦게 채워지므로,
       처음 30초는 1초마다, 이후에는 분 단위 변화만 20초마다 본다 */
    let ticks = 0;
    const timer = setInterval(() => {
      refresh();
      if (++ticks >= 30) {
        clearInterval(timer);
        setInterval(refresh, 20000);
      }
    }, 1000);
  };
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount, { once: true });
})();
