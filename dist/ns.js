/* 알파인스타즈 NS 스킨 공통 스크립트 (헤더 로더가 함께 불러옴)
   html[data-ns="A~D"] 로 시안을 구분 */
(function () {
  var H = document.documentElement;
  var ME = (document.currentScript && document.currentScript.src) || '';
  var DIR = ME ? ME.replace(/ns\.js.*$/, '') : 'https://yourose-creator.github.io/lognet/dist/';
  /* 미리보기: ?ns=B&bdark=1 → B 시안 검정 바탕 */
  if (/[?&]bdark=1/.test(location.search)) H.classList.add('ns-bdark');
  function skin() { return H.getAttribute('data-ns') || ''; }

  /* 시안 C·D: Editor's Choice 가로 띠 — 화살표 버튼 + 마우스로 끌어서 넘기기 */
  function stripD() {
    if (!/^[CD]$/.test(skin()) || !H.classList.contains('pg-main')) return true;
    var strip = document.querySelector('.main_banner_cont_type_3:first-child .categoryProduct');
    if (!strip || !strip.querySelector('.main_items_type1')) return false;
    if (strip.getAttribute('data-ns-init')) return true;
    strip.setAttribute('data-ns-init', '1');
    var sec = strip.closest('.main_banner_cont_type_3');
    /* 시안 C: 왼쪽 소개 문구 */
    var holder = sec;
    if (skin() === 'C') {
      sec.classList.add('ns-ec');
      var intro = document.createElement('div');
      intro.className = 'ns-ec-intro';
      intro.innerHTML = '<div><div class="ns-eye">SEASON PICK</div><div class="ns-hd">Season<br>Pick</div><div class="ns-sub">알파인스타즈가 추천하는 이번 시즌 제품</div></div>';
      sec.insertBefore(intro, sec.firstChild);
      holder = intro;
    }

    var nav = document.createElement('div');
    nav.className = 'ns-strip-nav';
    var chev = function (d) { return '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="' + d + '"/></svg>'; };
    nav.innerHTML = '<span class="ns-count"></span>' +
                    '<button type="button" class="ns-prev" aria-label="이전 상품">' + chev('M10 3 5 8l5 5') + '</button>' +
                    '<button type="button" class="ns-next" aria-label="다음 상품">' + chev('M6 3l5 5-5 5') + '</button>';
    holder.appendChild(nav);
    var count = nav.children[0], prev = nav.children[1], next = nav.children[2];
    var total = strip.querySelectorAll('.main_items_type1').length;
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };

    function step() {
      var it = strip.querySelector('.main_items_type1');
      return it ? it.getBoundingClientRect().width + 20 : strip.clientWidth * 0.8;
    }
    /* 몇 번째 상품인지 직접 세기 (끝에 닿아도 01→02→03→04 차례로) */
    var idx = 0, lock = 0;
    function go(i) {
      idx = Math.max(0, Math.min(total - 1, i));
      var it = strip.querySelectorAll('.main_items_type1')[idx];
      lock = Date.now() + 700;
      if (it) strip.scrollTo({ left: it.offsetLeft - strip.firstElementChild.offsetLeft, behavior: 'smooth' });
      update();
    }
    function update() {
      var max = strip.scrollWidth - strip.clientWidth;
      nav.style.display = max > 4 ? '' : 'none';
      if (Date.now() > lock) {
        var c = Math.round(strip.scrollLeft / step());
        if (strip.scrollLeft >= max - 2) c = Math.max(c, idx);
        idx = Math.max(0, Math.min(total - 1, c));
      }
      prev.disabled = idx <= 0;
      next.disabled = idx >= total - 1;
      count.textContent = pad(idx + 1) + ' / ' + pad(total);
    }
    prev.onclick = function () { go(idx - 1); };
    next.onclick = function () { go(idx + 1); };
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
  /* 스크롤하는 동안 빠른 메뉴 버튼을 흐리게 (내용 가림 줄임) */
  var scT; window.addEventListener('scroll', function () { H.classList.add('ns-scrolling'); clearTimeout(scT); scT = setTimeout(function () { H.classList.remove('ns-scrolling'); }, 600); }, { passive: true });
  window.addEventListener('resize', topFlag);
  topFlag();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', topFlag);
  window.addEventListener('load', topFlag);

  /* 시안 B·C: Stories & Guides — 새 사진 + 설명 글 (B 세로 카드, C 지그재그) */
  function storiesC() {
    if (!/^[ABCD]$/.test(skin()) || !H.classList.contains('pg-main')) return true;
    var sec = document.querySelector('.main_banner_cont_type_1');
    if (!sec) return false;
    var cards = sec.querySelectorAll('.cont_9_1');
    if (cards.length < 3) return false;
    if (sec.classList.contains('ns-st')) return true;
    var D = [
      ['story_size2.jpg', 'Find Your Size', '나에게 맞는 사이즈 찾기'],
      ['story_lookbook.jpg', 'Brand Lookbook', '이번 시즌 룩북'],
      ['story_media2.jpg', 'Alpinestars Media Spot', '영상·라이딩 콘텐츠']
    ];
    for (var i = 0; i < 3; i++) {
      var c = cards[i], a = c.querySelector('a'), im = c.querySelector('img');
      if (!a || !im) continue;
      im.removeAttribute('srcset');
      im.src = DIR + 'img/' + D[i][0];
      im.alt = D[i][1];
      var t = document.createElement('a');
      t.className = 'ns-st-txt';
      t.href = a.href;
      if (a.target) t.target = a.target;
      t.innerHTML = '<span class="n">0' + (i + 1) + '</span><span class="t">' + D[i][1] + '</span><span class="d">' + D[i][2] + '</span><span class="e">' + (skin() === 'C' ? 'EXPLORE \u2192' : 'Explore <i>\u2192</i>') + '</span>';
      c.appendChild(t);
    }
    sec.classList.add('ns-st');
    return true;
  }

  /* ===== 빠른 메뉴: 기존 오른쪽 메뉴의 내용을 읽어 시안별 모양으로 다시 그림 ===== */
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function quick() {
    var sk = skin();
    if (!/^[A-D]$/.test(sk)) return true;
    if (document.querySelector('.nsq')) return true;
    var src = document.getElementById('rightQuickMenuWrap');
    if (!src) return document.readyState === 'complete';
    var seen = {}, recent = [];
    [].forEach.call(src.querySelectorAll('#recent_view_img .swiper-slide a'), function (a) {
      var im = a.querySelector('img'); if (!im || seen[a.href]) return;
      seen[a.href] = 1; recent.push({ href: a.href, img: im.getAttribute('src') });
    });
    var tel = ((src.querySelector('.phone') || {}).textContent || '').trim();
    var bankTxt = ((src.querySelector('.bank_info li') || {}).textContent || '').replace(/\s+/g, ' ').trim();
    var accM = bankTxt.match(/^(\S+)\s+([\d-]+)/), holder = (bankTxt.split(':')[1] || '').trim();
    var bank = accM ? accM[1] : '', acc = accM ? accM[2] : '';
    var links = [];
    [].forEach.call(src.querySelectorAll('.right_wrap ul.right_menu1 li a'), function (a) { links.push({ href: a.getAttribute('href'), t: a.textContent.trim() }); });
    src.classList.add('nsq-hide');

    var svg = function (d, sw) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 1.6) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
    var I = { clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>' };
    var thumbs = function (n) { return recent.length ? '<div class="nsq-thumbs">' + recent.slice(0, n).map(function (r) { return '<a href="' + esc(r.href) + '"><img src="' + esc(r.img) + '" alt="최근 본 상품" loading="lazy"></a>'; }).join('') + '</div>' : '<div class="nsq-empty">아직 본 상품이 없어요</div>'; };
    var telH = tel ? '<a class="nsq-tel" href="tel:' + esc(tel.replace(/[^\d]/g, '')) + '">' + esc(tel) + '</a>' : '';
    var accH = acc ? '<div class="nsq-acc">' + esc(bank + ' ' + acc) + ' <button type="button" class="nsq-copy" data-acc="' + esc(acc) + '">복사</button></div><div class="nsq-sm">예금주 ' + esc(holder) + '</div>' : '';
    var chips = '<div class="nsq-chips">' + links.map(function (l) { return '<a href="' + esc(l.href) + '">' + esc(l.t) + '</a>'; }).join('') + '</div>';

    var top = document.createElement('button');
    top.type = 'button'; top.className = 'nsq nsq-top'; top.setAttribute('aria-label', '맨 위로'); top.innerHTML = svg(I.up);
    top.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); };
    document.body.appendChild(top);
    var onScroll = function () { top.classList.toggle('on', window.scrollY > 600); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

    var box = document.createElement('div');
    var style = /^[AB]$/.test(sk) ? 'D' : 'C'; /* A·B = 서랍, C·D = 플로팅 카드 */
    if (style === 'A') {
      box.className = 'nsq nsq-a';
      box.innerHTML = '<button type="button" class="nsq-pill">' + svg(I.clock) + (recent.length ? '최근 본 상품 <b>' + recent.length + '</b>' : '고객센터') + '</button>' +
        '<div class="nsq-bar"><div><div class="nsq-h">최근 본 상품<button type="button" class="nsq-x">접기 ▾</button></div>' + thumbs(8) + '</div>' +
        '<div class="nsq-side"><div class="nsq-sm">고객센터</div>' + telH + accH + '<div class="nsq-links">' + links.map(function (l) { return '<a href="' + esc(l.href) + '">' + esc(l.t) + '</a>'; }).join('') + '</div></div></div>';
      document.body.appendChild(box);
      box.querySelector('.nsq-pill').onclick = function () { box.classList.add('open'); };
      box.querySelector('.nsq-x').onclick = function () { box.classList.remove('open'); };
    } else if (style === 'B') {
      var right = document.querySelector('.navbar .top_nav_right');
      if (right) {
        var ico = document.createElement('button');
        ico.type = 'button'; ico.className = 'nsq nsq-b-ico'; ico.setAttribute('aria-label', '최근 본 상품');
        ico.innerHTML = svg(I.clock) + (recent.length ? '<i></i>' : '');
        right.insertBefore(ico, right.firstChild);
        var dd = document.createElement('div');
        dd.className = 'nsq nsq-b-dd';
        dd.innerHTML = '<div class="nsq-h">최근 본 상품</div>' + thumbs(8);
        document.body.appendChild(dd);
        ico.onclick = function (e) { e.stopPropagation(); dd.classList.toggle('open'); };
        document.addEventListener('click', function (e) { if (!dd.contains(e.target)) dd.classList.remove('open'); });
      }
      var ft = document.querySelector('footer');
      if (ft) {
        box.className = 'nsq nsq-b-band';
        box.innerHTML = '<div><div class="nsq-sm">고객센터</div>' + telH + '</div><div><div class="nsq-sm">무통장 입금 계좌</div>' + accH + '</div>' + chips;
        ft.parentNode.insertBefore(box, ft);
      }
    } else if (style === 'C') {
      box.className = 'nsq nsq-c';
      box.innerHTML = '<div class="nsq-cap"><button type="button" class="nsq-c-fab" aria-label="빠른 메뉴">' + svg(I.menu).replace('<svg', '<svg class="m"') + svg(I.x).replace('<svg', '<svg class="x"') + '</button><span class="nsq-sep"></span></div>' +
        '<div class="nsq-c-card"><section><div class="nsq-h">최근 본 상품</div>' + thumbs(4) + '</section>' +
        '<section><div class="nsq-sm">고객센터</div>' + telH + '</section>' + (accH ? '<section>' + accH + '</section>' : '') + '<section>' + chips + '</section></div>';
      document.body.appendChild(box);
      box.querySelector('.nsq-cap').appendChild(top);
      box.querySelector('.nsq-c-fab').onclick = function (e) { e.stopPropagation(); box.classList.toggle('open'); };
      document.addEventListener('click', function (e) { if (!box.contains(e.target)) box.classList.remove('open'); });
    } else {
      box.className = 'nsq nsq-d';
      box.innerHTML = '<button type="button" class="nsq-d-btn">' + svg(I.menu) + '빠른 메뉴</button><div class="nsq-d-dim"></div>' +
        '<aside class="nsq-d-drawer" aria-label="빠른 메뉴"><div class="nsq-d-hd">빠른 메뉴<button type="button" aria-label="닫기">\u00d7</button></div>' +
        '<div class="nsq-d-tabs"><button type="button" class="on" data-t="0">최근 본</button><button type="button" data-t="1">고객센터</button><button type="button" data-t="2">커뮤니티</button></div>' +
        '<div class="nsq-d-body"><div class="nsq-d-pane on">' + thumbs(12) + '</div><div class="nsq-d-pane"><div class="nsq-sm">고객센터</div>' + telH + '<div style="height:16px"></div><div class="nsq-sm">무통장 입금 계좌</div>' + accH + '</div><div class="nsq-d-pane">' + chips + '</div></div>' +
        '<div class="nsq-d-foot">' + telH + (acc ? '<div class="nsq-sm">' + esc(bank + ' ' + acc + ' · ' + holder) + '</div>' : '') + '</div></aside>';
      document.body.appendChild(box);
      var open = function (v) { box.classList.toggle('open', v); };
      box.querySelector('.nsq-d-btn').onclick = function () { open(true); };
      box.querySelector('.nsq-d-dim').onclick = function () { open(false); };
      box.querySelector('.nsq-d-hd button').onclick = function () { open(false); };
      var tabs = box.querySelectorAll('.nsq-d-tabs button'), panes = box.querySelectorAll('.nsq-d-pane');
      [].forEach.call(tabs, function (b, i) { b.onclick = function () { [].forEach.call(tabs, function (x, j) { x.classList.toggle('on', i === j); panes[j].classList.toggle('on', i === j); }); }; });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') open(false); });
    }
    document.addEventListener('click', function (e) {
      var c = e.target.closest && e.target.closest('.nsq-copy'); if (!c) return;
      var v = c.getAttribute('data-acc'), done = function () { c.textContent = '복사됨'; setTimeout(function () { c.textContent = '복사'; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(v).then(done, function () {}); else { var t = document.createElement('textarea'); t.value = v; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (er) {} t.remove(); }
    });
    return true;
  }


  /* 배너 제목: 연결된 페이지의 제목 (임시로 알려진 것은 미리 적어 두고, 모르는 것은 한 번 불러와 저장) */
  var HERO_T = { 'c275': 'WINTER GEAR COLLECTION', 'c128': 'MC27', 'c91': 'MX27', 'c247': 'FW26 Sportswear', 'p281': 'SR-10 HELMET', 'p295': 'Tech-Air Crash', 'c274': 'Re-stock' };
  function heroKey(href) { var m = /(category|page)\.php\?wc_id=(\d+)/.exec(href || ''); return m ? (m[1] === 'page' ? 'p' : 'c') + m[2] : href; }
  function heroTitle(href, cb) {
    var k = heroKey(href);
    if (HERO_T[k]) return HERO_T[k];
    try { var c = localStorage.getItem('nsT:' + k); if (c) return c; } catch (e) {}
    fetch(href).then(function (r) { return r.text(); }).then(function (h) {
      var d = new DOMParser().parseFromString(h, 'text/html');
      var t = d.querySelector('.new_category_ui_ h1'), v = t ? t.textContent.trim() : (d.title || '').split('|')[0].trim();
      if (!v) return; HERO_T[k] = v; try { localStorage.setItem('nsT:' + k, v); } catch (e) {} cb && cb();
    }).catch(function () {});
    return '';
  }

  /* 모바일 배너(#swiper-container2, 세로 사진): 링크 주소로 1~7번을 찾아 세로 사진(hero_0X_m.jpg) + 제목·SHOP NOW */
  function heroMob(sk) {
    var m = document.getElementById('swiper-container2');
    if (!m || m.getAttribute('data-ns-mimg')) return;
    m.setAttribute('data-ns-mimg', '1');
    var KEY = { c275: 1, c128: 2, c91: 3, c247: 4, p281: 5, p295: 6, c274: 7 };
    [].forEach.call(m.querySelectorAll('.swiper-slide'), function (s) {
      var a = s.querySelector('a'), im = s.querySelector('img');
      if (!a || !im) return;
      var k = heroKey(a.getAttribute('href')), n = KEY[k];
      if (!n) return;
      im.removeAttribute('srcset'); im.src = DIR + 'img/hero_0' + n + '_m.jpg'; im.alt = HERO_T[k] || '';
      if (a.querySelector('.nh-cap')) return;
      var cap = document.createElement('div');
      cap.className = 'nh-cap';
      cap.innerHTML = '<span class="nh-no"><b>0' + n + '</b> / 07</span><span class="nh-eye">ALPINESTARS</span><span class="nh-h">' + (HERO_T[k] || '') + '</span><span class="nh-btn">SHOP NOW<i></i></span>';
      a.appendChild(cap); a.classList.add('nh-has-cap');
    });
  }

  /* 1~7번 배너 새 사진 + 제목·SHOP NOW (PC·모바일 공통). PC의 D는 왼쪽 패널에 제목이 있어 캡션 생략 */
  function heroImgs(sw, sk, mob) {
    var HERO_IMG = [
      ['hero_01.jpg', 'WINTER GEAR COLLECTION'],
      ['hero_02.jpg', 'MC27'],
      ['hero_03.jpg', 'MX27'],
      ['hero_04.jpg', 'FW26 Sportswear'],
      ['hero_05.jpg', 'SR-10 Helmet'],
      ['hero_06.jpg', 'Tech-Air'],
      ['hero_07.jpg', 'Re-stock']
    ];
    [].forEach.call(sw.slides, function (s) {
      var idx = +s.getAttribute('data-swiper-slide-index'), hi = HERO_IMG[idx];
      if (!hi || s.getAttribute('data-ns-img')) return;
      s.setAttribute('data-ns-img', '1');
      var si = s.querySelector('img'), sa = s.querySelector('a');
      if (si) { si.removeAttribute('srcset'); si.src = DIR + 'img/' + hi[0]; si.alt = hi[1]; }
      if (sa && (mob || sk !== 'D')) {
        var cap = document.createElement('div');
        cap.className = 'nh-cap';
        cap.innerHTML = '<span class="nh-eye">ALPINESTARS</span><span class="nh-h">' + (heroTitle(sa.getAttribute('href')) || hi[1]) + '</span><span class="nh-btn">SHOP NOW<i></i></span>';
        sa.appendChild(cap);
        sa.classList.add('nh-has-cap');
      }
    });
  }

  /* ===== 메인 슬라이드 배너 (PC): A 진행 바 / B 카드형 / C 번호 탭 / D 분할형 ===== */
  function hero() {
    var sk = skin();
    if (!/^[A-D]$/.test(sk) || !H.classList.contains('pg-main')) return true;
    var el = document.getElementById('swiper-container1');
    if (!el || !el.swiper) return document.readyState === 'complete' && !!el === false;
    if (el.getAttribute('data-ns-hero')) return true;
    if (window.innerWidth < 992) { heroMob(sk); return true; }
    el.setAttribute('data-ns-hero', '1');
    var sw = el.swiper, n = sw.slides.length, pad = function (x) { return (x < 10 ? '0' : '') + x; };
    var delay = (sw.params.autoplay && sw.params.autoplay.delay) || 3000;
    var box = el.parentNode;
    box.classList.add('ns-hero', 'ns-hero-' + sk.toLowerCase());
    H.style.setProperty('--ns-hero-delay', (delay + (sw.params.speed || 0)) + 'ms');
    var chev = function (d) { return '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="' + d + '"/></svg>'; };
    var arrows = '<button type="button" class="nh-prev" aria-label="이전 배너">' + chev('M10 3 5 8l5 5') + '</button><button type="button" class="nh-next" aria-label="다음 배너">' + chev('M6 3l5 5-5 5') + '</button>';
    var ui = document.createElement('div');
    ui.className = 'ns-hero-ui';
    if (sk === 'A') {
      ui.innerHTML = '<span class="nh-cur">01</span><span class="nh-track"><i></i></span><span class="nh-tot">' + pad(n) + '</span>' + arrows;
    } else if (sk === 'C') {
      var t = ''; for (var i = 0; i < n; i++) t += '<button type="button" class="nh-tab" data-i="' + i + '"><span>' + pad(i + 1) + '</span><b></b><i></i></button>';
      ui.innerHTML = t;
    } else if (sk === 'B') {
      ui.innerHTML = '<span class="nh-dots">' + Array(n + 1).join('<i></i>') + '</span>' + arrows;
      sw.params.slidesPerView = 1.16;
      sw.params.spaceBetween = 16;
      sw.params.slidesOffsetBefore = 0;
    } else {
      ui.innerHTML = '<div class="nh-panel"><div class="nh-num"><b class="nh-cur">01</b><span>/ ' + pad(n) + '</span></div><div class="nh-title"></div><a class="nh-shop" href="#">SHOP NOW <span>\u2192</span></a><div class="nh-next-h">NEXT</div><div class="nh-thumbs"></div><div class="nh-arw">' + arrows + '</div></div>';
    }
    box.appendChild(ui);

    /* 1~7번 배너: 글자 없는 새 사진(img/hero_01~07.jpg) + 코드로 넣은 제목·SHOP NOW
       (반복 재생용 복제 슬라이드까지 같은 사진으로 바꿈) */
    heroImgs(sw, sk, false);
    if (sk === 'B' || sk === 'D') { sw.update(); if (sk === 'B' && sw.params.loop && sw.loopFix) try { sw.loopFix(); } catch (e) {} }
    var go = function (i) { sw.slideToLoop(i); };
    var pv = ui.querySelector('.nh-prev'), nx = ui.querySelector('.nh-next');
    if (pv) pv.onclick = function () { sw.slidePrev(); };
    if (nx) nx.onclick = function () { sw.slideNext(); };
    [].forEach.call(ui.querySelectorAll('.nh-tab'), function (b) { b.onclick = function () { go(+b.getAttribute('data-i')); }; });
    var srcOf = function (i) {
      var s2 = [].filter.call(sw.slides, function (x) { return +x.getAttribute('data-swiper-slide-index') === i; })[0];
      var a = s2 && s2.querySelector('a'), im = s2 && s2.querySelector('img');
      return { href: a ? a.getAttribute('href') : '#', img: im ? im.getAttribute('src') : '' };
    };
    var upd = function () {
      var r = sw.realIndex || 0;
      [].forEach.call(ui.querySelectorAll('.nh-cur'), function (c) { c.textContent = pad(r + 1); });
      ui.classList.remove('run'); void ui.offsetWidth; ui.classList.add('run');
      [].forEach.call(ui.querySelectorAll('.nh-tab'), function (b, i) { b.classList.toggle('on', i === r); b.classList.toggle('done', i < r); });
      [].forEach.call(ui.querySelectorAll('.nh-dots i'), function (d, i) { d.classList.toggle('on', i === r); });
      [].forEach.call(ui.querySelectorAll('.nh-tab'), function (b, i) { b.querySelector('b').textContent = heroTitle(srcOf(i).href, upd); });
      var tt = ui.querySelector('.nh-title'); if (tt) tt.textContent = heroTitle(srcOf(r).href, upd);
      var shop = ui.querySelector('.nh-shop');
      if (shop) {
        shop.setAttribute('href', srcOf(r).href);
        var th = ''; for (var k = 1; k <= 3; k++) { var j = (r + k) % n, s3 = srcOf(j); th += '<button type="button" data-i="' + j + '"><img src="' + s3.img + '" alt=""><span>' + pad(j + 1) + '</span></button>'; }
        var box2 = ui.querySelector('.nh-thumbs'); box2.innerHTML = th;
        [].forEach.call(box2.querySelectorAll('button'), function (b) { b.onclick = function () { go(+b.getAttribute('data-i')); }; });
      }
    };
    sw.on('slideChange', upd);
    upd();
    return true;
  }

  var tries = 0;
  /* 시안 A·B·D: Season Pick 제목 아래 설명 한 줄 */
  function ecSub() {
    if (!/^[ABCD]$/.test(skin()) || !H.classList.contains('pg-main')) return true;
    /* BEST → Most Wanted + 설명 한 줄 (A~D 공통) */
    var bh = document.querySelector('.main_banner_cont_type_3:nth-child(2):not(:has(iframe))>h3');
    if (!bh) return false;
    if (!bh.getAttribute('data-ns-t')) {
      bh.setAttribute('data-ns-t', '1');
      var st = bh.querySelector('strong') || bh; st.textContent = 'Most Wanted';
      var bp = document.createElement('div'); bp.className = 'ns-ec-sub ns-best-sub'; bp.textContent = '지금 라이더들이 가장 많이 찾는 제품';
      bh.parentNode.insertBefore(bp, bh.nextSibling);
    }
    var sh = document.querySelector('.main_banner_cont_type_1>h3');
    if (sh && !sh.getAttribute('data-ns-t')) {
      sh.setAttribute('data-ns-t', '1');
      var sp = document.createElement('div'); sp.className = 'ns-ec-sub ns-st-sub'; sp.textContent = '제품 너머, 알파인스타즈를 더 가까이';
      sh.parentNode.insertBefore(sp, sh.nextSibling);
    }
    if (skin() === 'C') return true;
    var h = document.querySelector('.main_banner_cont_type_3:first-child>h3');
    if (!h) return false;
    if (!h.nextElementSibling || !h.nextElementSibling.classList.contains('ns-ec-sub')) {
      var p = document.createElement('div'); p.className = 'ns-ec-sub'; p.textContent = '알파인스타즈가 추천하는 이번 시즌 제품';
      h.parentNode.insertBefore(p, h.nextSibling);
    }
    return true;
  }

  /* 상품명: "이름 - 컬러" → 이름 / 줄바꿈 - 컬러 (메인, 모든 시안) */
  function nameSplit() {
    if (!/^[ABCD]$/.test(skin()) || !H.classList.contains('pg-main')) return true;
    var as = document.querySelectorAll('.main_items_type1 .description h5 a');
    if (!as.length) return false;
    [].forEach.call(as, function (a) {
      if (a.getAttribute('data-ns-n')) return;
      var t = a.textContent.replace(/\s+/g, ' ').trim(), i = t.lastIndexOf(' - ');
      a.setAttribute('data-ns-n', '1');
      if (i < 1) return;
      a.innerHTML = '';
      a.appendChild(document.createTextNode(t.slice(0, i)));
      var c = document.createElement('span'); c.className = 'ns-color'; c.textContent = '- ' + t.slice(i + 3);
      a.appendChild(c);
    });
    return true;
  }

  function pdpTitle() {
    if (!H.classList.contains('pg-detail')) return true;
    var h = document.getElementById('product-title');
    if (!h) return false;
    if (h.getAttribute('data-ns-n')) return true;
    var t = h.textContent.replace(/\s+/g, ' ').trim(), i = t.lastIndexOf(' - ');
    h.setAttribute('data-ns-n', '1');
    if (i < 1) return true;
    h.innerHTML = '';
    h.appendChild(document.createTextNode(t.slice(0, i)));
    var c = document.createElement('span'); c.className = 'ns-pc'; c.textContent = t.slice(i + 3);
    h.appendChild(c);
    return true;
  }

  /* 12/22 관심상품 하트: 사진 위 → 상품명 오른쪽으로 옮김 (모바일에서도 항상 보이게) */
  function favMove() {
    if (H.classList.contains('pg-main')) return true;
    var fs = document.querySelectorAll('.main_items_type1 .product > .add-fav:not([data-ns-f])');
    [].forEach.call(fs, function (f) {
      var p = f.parentNode, d = p.querySelector('.description');
      if (!d) return;
      f.setAttribute('data-ns-f', '1');
      var a = d.querySelector('h5 a'); if (a) f.style.color = getComputedStyle(a).color;
      d.classList.add('ns-fav-row');
      d.appendChild(f);
    });
    return true;
  }
  if (window.MutationObserver) {
    var favT; new MutationObserver(function () { clearTimeout(favT); favT = setTimeout(function () { favMove(); try { listHead(); popLabel(); } catch (x) {} }, 150); }).observe(document.documentElement, { childList: true, subtree: true });
  }

  /* 12/22 팝업: '오늘 하루 보지 않기'를 누르면 체크 후 바로 닫기 */
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('#popup_today_close_cont label');
    if (!l) return;
    e.preventDefault();
    var cb = document.getElementById('popup_multi_today_no_see');
    if (cb) {
      if (window.jQuery && jQuery.fn.iCheck) jQuery(cb).iCheck('check'); else cb.checked = true;
      try { cb.dispatchEvent(new Event('change', { bubbles: true })); } catch (x) {}
    }
    setTimeout(function () { var b = document.getElementById('popup_multi_close'); if (b) b.click(); }, 60);
  }, true);
  function popLabel() { var l = document.querySelector('#popup_today_close_cont label'); if (l && !l.getAttribute('data-ns')) { l.setAttribute('data-ns', '1'); l.textContent = '오늘 하루 보지 않기'; } return true; }

  /* 12/22 상품 목록 타이틀: 필터 버튼에 글자, 상품 수 표시 */
  function listHead() {
    var bs = document.querySelectorAll('.btn_filter'), b = null, h = null;
    for (var i = 0; i < bs.length; i++) { var hh = bs[i].parentNode.querySelector(':scope > h1'); if (hh) { b = bs[i]; h = hh; break; } }
    if (!b || b.getAttribute('data-ns')) return true;
    b.setAttribute('data-ns', '1');
    var dark = skin() === 'D';
    var t = document.createElement('span'); t.textContent = dark ? 'FILTER' : '필터'; b.appendChild(t);
    var m = (document.body.innerText.match(/Total\s+(\d+)\s+result/) || [])[1];
    if (m) {
      var c = document.createElement('span'); c.className = 'ns-cnt'; c.textContent = dark ? m + ' PRODUCTS' : (skin() === 'C' ? m : m + '개 상품');
      h.parentNode.insertBefore(c, h.nextSibling);
    }
    if (dark) { var br = document.createElement('span'); br.className = 'ns-br'; h.parentNode.appendChild(br); }
    return true;
  }

  function run() { var a = stripD(), b = storiesC(), c = quick(), d = hero(), e = ecSub(), f = nameSplit(), g = pdpTitle(); favMove(); popLabel(); listHead(); if (!(a && b && c && d && e && f && g) && ++tries < 40) setTimeout(run, 250); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.addEventListener('load', function () { try { listHead(); popLabel(); favMove(); } catch (x) {} });
})();
