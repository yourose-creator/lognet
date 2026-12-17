/* 알파인스타즈 NS 스킨 공통 스크립트 (헤더 로더가 함께 불러옴)
   html[data-ns="A~D"] 로 시안을 구분 */
(function () {
  var H = document.documentElement;
  function skin() { return H.getAttribute('data-ns') || ''; }

  /* 시안 C·D: Editor's Choice 가로 띠 — 화살표 버튼 + 마우스로 끌어서 넘기기 */
  function stripD() {
    if (!/^[CD]$/.test(skin()) || !H.classList.contains('pg-main')) return true;
    var strip = document.querySelector('.main_banner_cont_type_3:first-child .categoryProduct');
    if (!strip || !strip.querySelector('.main_items_type1')) return false;
    if (strip.getAttribute('data-ns-init')) return true;
    strip.setAttribute('data-ns-init', '1');
    var sec = strip.closest('.main_banner_cont_type_3');

    var nav = document.createElement('div');
    nav.className = 'ns-strip-nav';
    var chev = function (d) { return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="' + d + '"/></svg>'; };
    nav.innerHTML = '<span class="ns-count"></span>' +
                    '<button type="button" class="ns-prev" aria-label="이전 상품">' + chev('M10 3 5 8l5 5') + '</button>' +
                    '<button type="button" class="ns-next" aria-label="다음 상품">' + chev('M6 3l5 5-5 5') + '</button>';
    sec.appendChild(nav);
    var count = nav.children[0], prev = nav.children[1], next = nav.children[2];
    var total = strip.querySelectorAll('.main_items_type1').length;
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };

    function step() {
      var it = strip.querySelector('.main_items_type1');
      return it ? it.getBoundingClientRect().width + 20 : strip.clientWidth * 0.8;
    }
    function update() {
      var max = strip.scrollWidth - strip.clientWidth;
      nav.style.display = max > 4 ? '' : 'none';
      prev.disabled = strip.scrollLeft <= 2;
      next.disabled = strip.scrollLeft >= max - 2;
      var cur = Math.min(total, Math.round(strip.scrollLeft / step()) + 1);
      if (strip.scrollLeft >= max - 2) cur = total;
      count.textContent = pad(cur) + ' / ' + pad(total);
    }
    prev.onclick = function () { strip.scrollBy({ left: -step(), behavior: 'smooth' }); };
    next.onclick = function () { strip.scrollBy({ left: step(), behavior: 'smooth' }); };
    strip.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    /* 마우스로 끌어서 넘기기 (터치는 원래대로) */
    var down = false, moved = 0, x0 = 0, s0 = 0;
    strip.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = 0; x0 = e.clientX; s0 = strip.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - x0;
      if (Math.abs(dx) > 4 && !strip.classList.contains('ns-drag')) strip.classList.add('ns-drag');
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 4) { strip.scrollLeft = s0 - dx; e.preventDefault(); }
    });
    window.addEventListener('pointerup', function () {
      if (!down) return; down = false;
      if (strip.classList.contains('ns-drag')) {
        var it = step(), target = Math.round(strip.scrollLeft / it) * it;
        strip.classList.remove('ns-drag');
        strip.scrollTo({ left: target, behavior: 'smooth' });
      }
    });
    /* 끌고 난 뒤에는 상품 링크가 눌리지 않게 */
    strip.addEventListener('click', function (e) { if (moved > 4) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);
    strip.addEventListener('dragstart', function (e) { e.preventDefault(); });

    update();
    if (window.ResizeObserver) new ResizeObserver(update).observe(strip);
    window.addEventListener('load', update);
    strip.addEventListener('load', update, true);
    setTimeout(update, 1500);
    return true;
  }


  /* 메인: 화면 맨 위(배너 위)일 때 html에 ns-top → 모바일 헤더를 배너 위에 투명하게 */
  function topFlag() {
    if (!H.classList.contains('pg-main')) return;
    var nb = document.querySelector('.navbar'), bn = document.querySelector('.top_banner');
    var lim = bn ? bn.getBoundingClientRect().height - (nb ? nb.offsetHeight : 80) : 400;
    H.classList.toggle('ns-top', window.scrollY < Math.max(40, lim));
  }
  window.addEventListener('scroll', topFlag, { passive: true });
  window.addEventListener('resize', topFlag);
  topFlag();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', topFlag);
  window.addEventListener('load', topFlag);

  var tries = 0;
  function run() { if (!stripD() && ++tries < 40) setTimeout(run, 250); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
