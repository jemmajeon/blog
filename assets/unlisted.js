// 목록 비노출 글(posts.json 의 "listed": false)을 내 브라우저에서만 보이게 하는 스위치.
// 사용: 목록 페이지에서 <script src="/assets/unlisted.js"></script> 를 본문 스크립트보다 먼저 둔다.
//   ?all=1  켜기 — 비노출 글까지 함께 표시
//   ?all=0  끄기
// 선택은 localStorage 에 남아 다음부터는 주소 없이 들어와도 유지된다. 다른 사람 브라우저에는 영향이 없다.
// 주의: 접근 제한이 아니라 보기 편하라고 두는 장치다. 저장소가 공개라 파일과 posts.json 은 누구나 볼 수 있다.
(function () {
  var q = new URLSearchParams(location.search).get("all"), on;
  try {
    if (q === "1" || q === "0") localStorage.setItem("jj:unlisted", q);
    on = localStorage.getItem("jj:unlisted") === "1";
  } catch (e) {
    on = q === "1";   // 저장이 막힌 브라우저에서는 주소로만 동작한다
  }
  window.jjUnlisted = {on: on};
  if (!on) return;

  function bar() {
    var m = document.querySelector("main.wrap");
    if (!m || m.querySelector(".unlisted-bar")) return;
    var b = document.createElement("div");
    b.className = "unlisted-bar";
    b.append(Object.assign(document.createElement("span"), {textContent: "전체 보기 — 목록 비노출 글이 함께 표시됩니다"}));
    b.append(Object.assign(document.createElement("a"), {href: "?all=0", textContent: "끄기"}));
    m.insertBefore(b, m.firstChild);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bar);
  else bar();
})();
