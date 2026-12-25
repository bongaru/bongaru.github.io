/* 물결지도 수익 카드 측정 (GoatCounter 이벤트)
   개인정보는 기록하지 않는다. 지역·카드종류·상품명·가격대·기기 구분만 남긴다.
   이벤트: card_impression, card_click, card_close, card_next,
           facility_open, facility_buy_click, pin_open, pin_directions_click,
           share_open, push_subscribe */
(() => {
  "use strict";
  const region = () => document.body?.dataset?.coast || location.pathname.split("/").filter(Boolean)[1] || "main";
  const device = () => (innerWidth < 670 ? "mobile" : "desktop");
  const queue = [];
  let timer = null;
  function flush() {
    if (window.goatcounter && typeof window.goatcounter.count === "function") {
      while (queue.length) {
        const e = queue.shift();
        try { window.goatcounter.count({ path: e.path, title: e.title, event: true }); } catch (_) {}
      }
      clearInterval(timer); timer = null;
    }
  }
  function send(name, detail) {
    const parts = [region(), device(), ...(detail || [])].filter(Boolean).join(" · ");
    queue.push({ path: "event/" + name, title: name + " | " + parts });
    if (queue.length > 50) queue.shift();
    flush();
    if (queue.length && !timer) {
      let tries = 0;
      timer = setInterval(() => { flush(); if (++tries > 40) { clearInterval(timer); timer = null; queue.length = 0; } }, 250);
    }
  }
  window.__mgMeasure = send;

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
    else if (go.includes("NOL")) type = "nol-stay";
    const priceText = document.querySelector("#nolPrice")?.textContent || "";
    const price = Number((priceText.match(/[\d,]+/) || ["0"])[0].replace(/,/g, ""));
    const bucket = !price ? "" : price < 50000 ? "~5만" : price < 100000 ? "5~10만" : price < 200000 ? "10~20만" : "20만~";
    return { card, name, type, bucket };
  }

  /* 카드 노출: 보이기 시작하거나 상품이 바뀔 때 1회 */
  let lastShown = "";
  function checkImpression() {
    const info = cardInfo();
    if (!info || info.card.hidden || !info.name) { lastShown = ""; return; }
    const key = info.type + "|" + info.name;
    if (key !== lastShown) {
      lastShown = key;
      send("card_impression", [info.type, info.name, info.bucket]);
    }
  }
  const card = document.querySelector("#nolCard");
  if (card && "MutationObserver" in window) {
    new MutationObserver(checkImpression).observe(card, { attributes: true, attributeFilter: ["hidden", "class"], childList: true, subtree: true, characterData: true });
  }
  setInterval(checkImpression, 2000);

  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    if (t.closest("#nolClose")) { const i = cardInfo(); send("card_close", [i?.type, i?.name]); return; }
    if (t.closest("#nolShuffle")) { const i = cardInfo(); send("card_next", [i?.type, i?.name]); return; }
    if (t.closest("#nolCard")) { const i = cardInfo(); send("card_click", [i?.type, i?.name, i?.bucket]); return; }
    const buy = t.closest("#facCard a.buy");
    if (buy) { send("facility_buy_click", [document.querySelector("#facCard h2,#facCard h3")?.textContent?.trim()]); return; }
    if (t.closest("#facBtn,#masianBtn,#sokchoBtn")) { send("facility_open", [t.closest("#facBtn,#masianBtn,#sokchoBtn").textContent.trim().slice(0, 30)]); return; }
    const pin = t.closest(".mgPin,.mgPinItem");
    if (pin) { send("pin_open", [pin.getAttribute("aria-label") || pin.textContent.trim().slice(0, 30)]); return; }
    const go = t.closest(".mgPinGo a");
    if (go) { send("pin_directions_click", [go.textContent.trim()]); return; }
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
})();
