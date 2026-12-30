(()=>{try{
const DATA={
 busan:{place:"부산 광안리·해운대 일출",time:"07:32",wx:"대체로 맑음",body:"해돋이를 볼 수 있을 것 같아요.<br>하늘은 07:04쯤부터 밝아져요."},
 haeundae:{place:"부산 광안리·해운대 일출",time:"07:32",wx:"대체로 맑음",body:"해돋이를 볼 수 있을 것 같아요.<br>하늘은 07:04쯤부터 밝아져요."},
 sokcho:{place:"속초 일출",time:"07:42",wx:"대체로 맑음",body:"해돋이를 볼 수 있을 것 같아요.<br>하늘은 07:14쯤부터 밝아져요."},
 yeosu:{place:"여수 일출",time:"07:37",wx:"흐림",body:"흐리고 비·눈 예보라 구름에 가릴 수 있어요.<br>향일암은 07:36이에요."},
 jeju:{place:"제주 일출",time:"07:38",wx:"흐림",body:"흐리고 비·눈 예보라 구름에 가릴 수 있어요.<br>성산일출봉은 07:36이에요."}
};
const coast=document.querySelector("[data-coast]")?.dataset?.coast||location.pathname.split("/").filter(Boolean).at(-1);
const d=DATA[coast];if(!d)return;
const now=Date.now(),start=Date.parse("2026-12-31T00:00:00+09:00"),end=Date.parse("2027-01-01T09:00:00+09:00");
if(now<start||now>end)return;
const key="mgSunrise2027:"+coast;
try{if(localStorage.getItem(key))return}catch(e){}
if(new URLSearchParams(location.search).has("mg-owner"))return;
const st=document.createElement("style");
st.textContent=`body.mgSunriseOpen :is(#menus,#menuToggle,#nolCard,#mgMuseumBtn,#mgShare,#mgPinLayer,#mgPinsBtn,#facBtn,#shoutBubble,#speech,.mgPin,#camera,#tools,#mgShout,#spotList,#mgDanger,.tcCard){visibility:hidden!important;pointer-events:none!important}
#mgSunrise{position:fixed;inset:0;z-index:200;display:grid;place-items:start center;padding:64px 16px 16px;background:rgba(8,24,48,.38);font-family:Pretendard,-apple-system,'Malgun Gothic',sans-serif}
#mgSunrise .card{position:relative;width:min(420px,100%);background:rgba(255,255,255,.97);border-radius:18px;padding:20px 22px 18px;box-shadow:0 14px 34px rgba(10,25,50,.32);color:#17233b}
#mgSunrise .x{position:absolute;top:12px;right:14px;width:28px;height:28px;border:0;border-radius:50%;background:#eef2f7;color:#5b6b82;font-size:14px;cursor:pointer}
#mgSunrise .date{font-size:12px;font-weight:700;color:#c2611f;letter-spacing:.3px}
#mgSunrise .place{font-size:17px;font-weight:800;margin-top:6px}
#mgSunrise .time{font-size:42px;font-weight:800;letter-spacing:-.5px;margin:2px 0 4px}
#mgSunrise .time small{font-size:15px;font-weight:700;color:#5b6b82;margin-left:8px}
#mgSunrise .wx{font-size:14px;color:#33455f;line-height:1.55}
#mgSunrise .note{font-size:12px;color:#7a8799;margin-top:10px;padding-top:10px;border-top:1px solid #e6ebf2;line-height:1.55}`;
document.head.appendChild(st);
const wrap=document.createElement("div");wrap.id="mgSunrise";wrap.setAttribute("role","dialog");wrap.setAttribute("aria-label",d.place+" 안내");
wrap.innerHTML=`<div class="card"><button class="x" type="button" aria-label="일출 안내 닫기">✕</button><div class="date">1월 1일 · 새해 첫 해</div><div class="place">${d.place}</div><div class="time">${d.time}<small>${d.wx}</small></div><div class="wx">${d.body}</div><div class="note">아침 영하권에 바람이 강해요. 옷 든든하게 입으세요.<br>기상청 12월 30일 오후 예보 기준이라 예보는 바뀔 수 있어요.</div></div>`;
document.body.appendChild(wrap);
document.body.classList.add("mgSunriseOpen");
const close=()=>{try{localStorage.setItem(key,"1")}catch(e){} wrap.remove();document.body.classList.remove("mgSunriseOpen")};
wrap.querySelector(".x").addEventListener("click",close);
wrap.addEventListener("click",e=>{if(e.target===wrap)close()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.contains(wrap))close()});
}catch(e){}})();
