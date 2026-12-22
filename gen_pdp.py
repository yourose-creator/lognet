# 상세(주문) 화면 시안별 디자인 → src/pdp.css
# A: 카드 패널(ALPINESTARS 배지) / B: 다크 헤더 카드 / C: 볼드 브랜드 / D: 바로우 타이포
F = 'body #product-detail-form'
def S(k): return f'html.ns.ns.ns.ns.ns.pg-detail[data-ns="{k}"] {F}'
ALL = 'html.ns.ns.ns.ns.ns.pg-detail ' + F

V='.product_view_txt'; ROW='.product_view_txt>.row'; GRP='.product_view_txt>.row>.form-group'
T='#product-title'; PC='#product-title .ns-pc'
CODE='.product_view_txt>.row .control-label'; CODEW='.product_view_txt>.row>.form-group>.form-group:not(.post_border_cont_dv)'
PRICEW='.product_view_txt>.row>.form-group>.col-xs-12:not(.form-group)'
PRICE='.product_view_txt>.row .product-price'
REC='.recommended'; CA='.cart-actions'; SW='.option_item_selet_container_dv'
FL='.productFilter .control-label'; FLB='.productFilter .control-label b'; SEL='.productFilter select'
FG='#selected_item_list_cont .option_list .form-group'
TOT='.option_item_selet_container_dv>div:last-child'; TOTL=TOT+' .form-group>div:first-child'; TOTV=TOT+' .form-group>div:last-child'
BG='.buy_btn_groupcont'; CO='#btn_go_checkout'; SEC=['#btn_add_cart','#btn_add_wishlist','#btn_add_restock']; NP='.addto.row:not(.buy_btn_groupcont)'

def r(pre, sel, body):
    sels = sel if isinstance(sel, list) else [sel]
    sels = [p.strip() for x in sels for p in x.split(',')]
    return ','.join(f'{pre} {s}' for s in sels) + '{' + body + '}\n'

out = ['/* ===== 12/21 상세(주문) 화면 — 시안별 디자인 (gen_pdp.py로 생성) ===== */\n']
a = lambda sel, body: out.append(r(ALL, sel, body))
# ---------- 공통 ----------
a('.post_border_cont_dv,.product_view_txt>.row .gap', 'display:none!important')
a(T, 'height:auto!important;padding:0!important;margin:0!important;float:none!important;white-space:normal!important')
a(PC, 'display:block')
a([ROW, GRP], 'margin:0!important;padding:0!important;float:none!important;width:100%!important')
a([CODEW, PRICEW], 'float:none!important;width:100%!important;margin:0!important;padding:0!important;height:auto!important;min-height:0!important')
a(CODE, 'float:none!important;width:auto!important;padding:0!important;margin:0!important;line-height:1.4!important;height:auto!important')
a(PRICE, 'float:none!important;border:0!important;padding:0!important;width:auto!important')
a([PRICEW, CODEW], 'border:0!important')
a([REC, REC+' *'], 'text-align:left!important')
a(['#selected_item_list_cont','#spec_order_cont','#selected_item_list_cont .option_list','.productFilter',TOT+' .row',TOT+' .form-group'], 'border:0!important;background:none!important;box-shadow:none!important')
a(REC, 'width:auto!important')
a(CA, 'display:block!important;width:100%!important;float:none!important;position:static!important')
a(SW, 'padding-left:0;padding-right:0')
a('.productFilter', 'padding:0!important')
a(['.productFilter .row', '.productFilter .form-group'], 'margin:0!important;float:none!important')
a(FL, 'float:none!important;width:100%!important;padding:0!important;line-height:1.4!important;margin:0 0 10px!important;display:block!important')
a('.productFilter .col-xs-10', 'float:none!important;width:100%!important;padding:0!important')
a(SEL, 'width:100%!important;min-width:0!important;max-width:none!important;box-shadow:none!important;font-size:14px!important;padding:0 16px!important;-webkit-appearance:none;appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%278%27%3E%3Cpath d=%27M1 1l5 5 5-5%27 fill=%27none%27 stroke=%27%23111%27 stroke-width=%271.5%27/%3E%3C/svg%3E")!important;background-repeat:no-repeat!important;background-position:right 16px center!important')
# 고른 사이즈 줄: 1줄 [사이즈 ··· ×] / 2줄 [가격 ··· - 1 +]
a('#selected_item_list_cont .option_list', 'margin:0!important')
a(['#selected_item_list_cont','#spec_order_cont','#spec_order_cont .spec_order_tpl_','#selected_item_list_cont .option_list'], 'float:none!important;width:100%!important;border:0!important;background:none!important;margin-left:0!important;margin-right:0!important')
a(FG, 'display:grid!important;grid-template-columns:minmax(0,1fr) auto;align-items:center;row-gap:10px;margin:10px 0 0!important;padding:14px 16px!important;position:relative;height:auto!important')
a(FG+'>label', 'grid-column:1;grid-row:1;width:auto!important;float:none!important;padding:0 36px 0 0!important;margin:0!important;font-size:14px;font-weight:600;height:auto!important;min-height:0!important;line-height:1.4!important;white-space:normal')
a(FG+'>label *', 'line-height:1.4!important;height:auto!important')
a(FG+'>label .small', 'display:none!important')
a(FG+' .so_option_desc_:before', 'content:"사이즈 ";font-weight:400;opacity:.6')
a(FG+'>.form-control-static', 'display:block!important;grid-column:1;grid-row:2;width:auto!important;float:none!important;padding:0!important;margin:0!important;min-height:0!important;height:auto!important;line-height:1.4!important;position:static!important;text-align:left!important;font-size:15px;font-weight:700;white-space:nowrap')
a(FG+' .btn-close-item', 'position:absolute!important;top:12px;right:10px;float:none!important;width:24px;height:24px;border:0!important;background:none!important;color:#999;padding:0;margin:0!important')
a(FG+'>.col-xs-2', 'grid-column:2;grid-row:2;width:auto!important;float:none!important;padding:0!important;height:auto!important')
a(FG+' .bootstrap-touchspin', 'display:flex!important;width:auto!important;border:1px solid #d9d9d9;background:#fff;float:none!important')
a(FG+' .bootstrap-touchspin .input-group-btn', 'display:block!important;width:auto!important')
a(FG+' .bootstrap-touchspin button', 'width:32px!important;height:32px!important;border:0!important;border-radius:0!important;background:transparent!important;color:inherit!important;font-size:16px;padding:0!important;margin:0!important')
a(FG+' .bootstrap-touchspin input', 'width:40px!important;height:32px!important;float:none!important;text-align:center!important;border:0!important;border-radius:0!important;padding:0!important;font-size:14px!important;box-shadow:none!important;background:transparent!important;color:inherit!important')
# 합계
a(TOT, 'float:none!important;width:100%!important;padding:0!important')
a(TOT+' .row', 'margin:0!important;width:100%!important;float:none!important')
a(TOT+' .form-group', 'display:flex!important;justify-content:space-between;align-items:baseline;height:auto!important;line-height:1.3!important;margin:0!important;float:none!important;width:100%!important')
a([TOTL, TOTV], 'float:none!important;width:auto!important;padding:0!important;line-height:1.3!important')
# 버튼
a(BG, 'display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0!important;float:none!important')
a(BG+'>div', 'width:auto!important;float:none!important;padding:0!important;margin:0!important;min-height:0!important;position:static!important')
a(BG+'>div:first-child', 'grid-column:1/-1')
a(BG+'>div:has(>button[style*="display: none"]),'+BG+'>div:has(>button[style*="display:none"])', 'display:none!important')
a([CO]+SEC, 'width:100%!important;margin:0!important;box-shadow:none!important;text-shadow:none!important;height:52px!important;line-height:1!important;font-size:14px!important;font-weight:600!important;letter-spacing:.04em;padding:0 10px!important;display:flex!important;align-items:center;justify-content:center')
a(CO, 'height:56px!important;font-size:15px!important')
# 관심상품 버튼 → 하트 아이콘 정사각 버튼 (장바구니·재입고 알림 오른쪽)
a(BG, 'grid-template-columns:minmax(0,1fr) minmax(0,1fr) 52px!important')
a(BG+'>div:nth-child(2)', 'order:2')
a(BG+'>div:nth-child(4)', 'order:3')
a(BG+'>div:nth-child(3)', 'order:4')
a(BG+':not(:has(>div:nth-child(4)>button:not([style*="display: none"]):not([style*="display:none"])))', 'grid-template-columns:minmax(0,1fr) 52px!important')
a('#btn_add_wishlist', 'font-size:0!important;letter-spacing:0!important;padding:0!important;position:relative')
a('#btn_add_wishlist:before', 'content:"";width:20px;height:20px;background-color:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.6 0 5.6 3.5 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z%27 fill=%27none%27 stroke=%27black%27 stroke-width=%271.8%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.4 4.5 7 4.5c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.6 0 5.6 3.5 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z%27 fill=%27none%27 stroke=%27black%27 stroke-width=%271.8%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E") center/contain no-repeat;transition:transform .2s')
a('#btn_add_wishlist:hover:before', 'transform:scale(1.12)')
a(['#btn_add_wishlist.active','#btn_add_wishlist.on','#btn_add_wishlist.wished'], 'color:#e10b25!important')
a(NP, 'margin:10px 0 0!important;float:none!important')
a(NP+'>div', 'padding:0!important;float:none!important;width:100%!important')
a('#thumbCarousel img,#thumbCarousel .slick-current img', 'outline:0!important')
out.append('@media (min-width:992px){\n')
a('.row.transitionfx', 'display:flex!important;align-items:flex-start')
a('.row.transitionfx>div:first-child', 'flex:0 0 56%!important;min-width:0!important;max-width:none!important;width:auto!important;float:none!important')
a('#navigation_right_cont', 'flex:0 0 44%!important;min-width:0!important;box-sizing:border-box!important;max-width:none!important;width:auto!important;float:none!important;padding-left:48px!important;position:sticky!important;top:110px')
a('#itemCarousel,#thumbCarousel', 'width:100%!important;float:none!important')
out.append('}\n')

def imp(b):
    return ';'.join(d if (not d.strip() or 'important' in d) else d+'!important' for d in b.split(';'))
def skin(k, rules, pc=(), mo=()):
    rules=[(x,imp(y)) for x,y in rules]; pc=[(x,imp(y)) for x,y in pc]; mo=[(x,imp(y)) for x,y in mo]
    out.append(f'\n/* ---------- 시안 {k} ---------- */\n')
    for s, b in rules: out.append(r(S(k), s, b))
    if pc:
        out.append('@media (min-width:992px){\n')
        for s, b in pc: out.append(r(S(k), s, b))
        out.append('}\n')
    if mo:
        out.append('@media (max-width:991px){\n')
        for s, b in mo: out.append(r(S(k), s, b))
        out.append('}\n')

LBL = 'display:block;font-size:12px;font-weight:600;color:#555;margin:0 0 10px'
ENL = 'display:block;font-size:11px;font-weight:700;letter-spacing:.18em;color:#111;margin:0 0 10px'

# ===== A: 카드 패널 =====
skin('A', [
 (V, 'border:1px solid #e8e8e8!important;border-radius:6px!important;box-shadow:0 10px 36px rgba(0,0,0,.06)!important;background:#fff!important;padding:0!important;overflow:hidden')
,(GRP, 'padding:28px 28px 0!important')
,(T+':before', 'content:"ALPINESTARS";display:table;font-size:10px;font-weight:700;letter-spacing:.16em;border:1px solid #111;border-radius:3px;padding:4px 8px;margin:0 0 14px;line-height:1.2')
,(T, 'font-size:26px!important;font-weight:600!important;line-height:1.25!important;letter-spacing:-.01em!important;text-transform:none!important;color:#111!important')
,(PC, 'font-size:14px;font-weight:500;color:#888;margin-top:4px')
,(GRP, 'display:flex!important;flex-wrap:wrap;align-items:flex-end')
,(T, 'flex:0 0 100%')
,(PRICEW, 'order:2;flex:1 1 auto;width:auto!important;margin-top:20px!important')
,(CODEW, 'order:3;flex:0 0 auto;width:auto!important;margin-top:20px!important')
,(REC, 'order:4;flex:0 0 calc(100% + 56px);margin:22px -28px 0!important;padding:18px 28px!important;border-top:1px solid #eee!important')
,(REC+':before', 'content:"컬러";'+LBL)
,(CODE, 'font-size:11px!important;color:#aaa!important;letter-spacing:.04em;padding-bottom:6px!important')
,(CODE+' *', 'color:#aaa!important;font-size:11px!important')
,(PRICE+','+PRICE+' *', 'font-size:26px!important;font-weight:700!important;color:#111!important')
,(SW, 'border-top:1px solid #eee!important;padding:18px 28px 0!important')
,(FL, 'font-size:12px!important;font-weight:600!important;color:#555!important')
,(SEL, 'height:48px!important;border:1px solid #dcdcdc!important;border-radius:4px!important;background-color:#fff!important')
,(FG, 'background:#f7f7f7!important;border:0!important;border-radius:4px')
,(FG+' .bootstrap-touchspin', 'border-color:#e3e3e3;border-radius:4px;overflow:hidden')
,(TOT, 'margin:18px 0 0 -28px!important;width:calc(100% + 56px)!important;background:#fafafa;border-top:1px solid #eee;padding:16px 28px!important')
,(TOTL, 'font-size:13px!important;color:#666!important')
,(TOTV+','+TOTV+' *', 'font-size:24px!important;font-weight:700!important;color:#111!important')
,(BG, 'border-top:1px solid #eee;padding:18px 28px 0!important')
,(NP, 'padding:0 28px 24px!important')
,(CO, 'background:#111!important;color:#fff!important;border:0!important;border-radius:4px!important')
,(SEC, 'background:#fff!important;color:#111!important;border:1px solid #dcdcdc!important;border-radius:4px!important')
], mo=[(GRP, 'padding:22px 20px 0!important'),(REC, 'flex-basis:calc(100% + 40px);margin:20px -20px 0!important;padding:16px 20px!important'),(SW, 'padding:16px 20px 0!important'),(TOT, 'margin-left:-20px!important;width:calc(100% + 40px)!important;padding:14px 20px!important'),(BG, 'padding:16px 20px 0!important'),(NP, 'padding:0 20px 20px!important'),(T, 'font-size:22px!important')])

# ===== B: 다크 헤더 카드 =====
DK = '#0d0d0d'
skin('B', [
 (V, 'border:1px solid #e6e6e6!important;border-radius:6px!important;background:#fff!important;padding:0!important;overflow:hidden;box-shadow:none!important')
,(GRP, 'display:flex!important;flex-wrap:wrap;align-items:flex-end;background:'+DK+';padding:26px 28px 0!important')
,(T+':before', 'content:"ALPINESTARS";display:block;font-size:10px;font-weight:700;letter-spacing:.22em;color:#e10b25;margin:0 0 12px')
,(T, 'flex:0 0 100%;font-size:26px!important;font-weight:700!important;line-height:1.2!important;letter-spacing:-.005em!important;text-transform:uppercase!important;color:#fff!important')
,(PC, 'font-size:13px;font-weight:500;color:rgba(255,255,255,.55);margin-top:6px;letter-spacing:.06em')
,(PRICEW, 'order:2;flex:1 1 auto;width:auto!important;margin-top:22px!important;padding:0 0 26px!important')
,(CODEW, 'order:3;flex:0 0 auto;width:auto!important;margin-top:22px!important;padding:0 0 26px!important')
,(PRICE+','+PRICE+' *', 'font-size:26px!important;font-weight:700!important;color:#fff!important')
,(CODE+','+CODE+' *', 'font-size:11px!important;color:rgba(255,255,255,.45)!important;letter-spacing:.06em')
,(REC, 'order:4;flex:0 0 calc(100% + 56px);margin:0 -28px!important;padding:18px 28px!important;background:#fff')
,(REC+':before', 'content:"COLOR";'+ENL)
,(SW, 'border-top:1px solid #eee!important;padding:18px 28px 0!important')
,(FLB, 'font-size:0!important')
,(FLB+':after', 'content:"SIZE";font-size:11px;font-weight:700;letter-spacing:.16em;color:#111')
,(SEL, 'height:48px!important;border:1px solid #dcdcdc!important;border-radius:4px!important;background-color:#fff!important')
,(FG, 'background:#fff!important;border:1px solid #ececec!important;border-radius:4px')
,(FG+' .bootstrap-touchspin', 'border-color:#e3e3e3;border-radius:4px;overflow:hidden')
,(TOT, 'margin:18px 0 0 -28px!important;width:calc(100% + 56px)!important;border-top:1px solid #eee;padding:16px 28px!important')
,(TOTL, 'font-size:0!important')
,(TOTL+':after', 'content:"TOTAL";font-size:11px;font-weight:700;letter-spacing:.16em;color:#111')
,(TOTV+','+TOTV+' *', 'font-size:24px!important;font-weight:800!important;color:#111!important')
,(BG, 'padding:4px 28px 0!important')
,(NP, 'padding:0 28px 24px!important')
,(CO, 'background:#e10b25!important;color:#fff!important;border:0!important;border-radius:4px!important;letter-spacing:.12em')
,(SEC, 'background:#fff!important;color:#111!important;border:1px solid #dcdcdc!important;border-radius:4px!important')
], mo=[(GRP, 'padding:22px 20px 0!important'),(REC, 'flex-basis:calc(100% + 40px);margin:0 -20px!important;padding:16px 20px!important'),(SW, 'padding:16px 20px 0!important'),(TOT, 'margin-left:-20px!important;width:calc(100% + 40px)!important;padding:14px 20px!important'),(BG, 'padding:4px 20px 0!important'),(NP, 'padding:0 20px 20px!important'),(T, 'font-size:22px!important')])

# ===== C: 볼드 브랜드 =====
skin('C', [
 (V, 'border:0!important;box-shadow:none!important;background:none!important;padding:0!important;border-radius:0!important')
,(GRP, 'display:flex!important;flex-wrap:wrap;align-items:baseline')
,(T+':before', 'content:"ALPINESTARS";display:block;font-size:11px;font-weight:700;letter-spacing:.24em;color:#e10b25;margin:0 0 12px')
,(T, 'flex:0 0 100%;font-size:34px!important;font-weight:800!important;line-height:1.05!important;letter-spacing:-.015em!important;text-transform:uppercase!important;color:#111!important')
,(PC, 'font-size:15px;font-weight:600;color:#888;letter-spacing:.04em;margin-top:8px')
,(CODEW, 'order:2;flex:0 0 100%;margin-top:14px!important')
,(CODE+','+CODE+' *', 'font-size:11px!important;color:#999!important;letter-spacing:.08em')
,(PRICEW, 'order:3;flex:0 0 100%;margin:18px 0 22px!important')
,(PRICE+','+PRICE+' *', 'font-size:28px!important;font-weight:800!important;letter-spacing:-.01em;color:#111!important')
,(REC, 'order:4;flex:0 0 100%;border-top:1px solid #111!important;padding:16px 0!important;margin:0!important')
,(REC+':before', 'content:"COLOR";'+ENL)
,(SW, 'border-top:1px solid #111!important;padding:16px 0 0!important')
,(FLB, 'font-size:0!important')
,(FLB+':after', 'content:"SIZE";font-size:11px;font-weight:700;letter-spacing:.18em;color:#111')
,(SEL, 'height:52px!important;border:1px solid #d9d9d9!important;border-radius:0!important;background-color:#fff!important')
,(FG, 'background:#f6f6f6!important;border:0!important;border-left:3px solid #e10b25!important;border-radius:0')
,(TOT, 'margin:18px 0 0!important;border-top:1px solid #111;padding:16px 0 18px!important')
,(TOTL, 'font-size:0!important')
,(TOTL+':after', 'content:"TOTAL";font-size:12px;font-weight:700;letter-spacing:.14em;color:#111')
,(TOTV+','+TOTV+' *', 'font-size:26px!important;font-weight:800!important;color:#111!important')
,(CO, 'background:#e10b25!important;color:#fff!important;border:0!important;border-radius:0!important;font-weight:800!important;letter-spacing:.18em;justify-content:space-between!important;padding:0 22px!important')
,(CO+':after', 'content:"→";font-size:18px;font-weight:400')
,(SEC, 'background:#fff!important;color:#111!important;border:1px solid #d9d9d9!important;border-radius:0!important')
], mo=[(T, 'font-size:26px!important')])

# ===== D: 바로우 타이포 =====
BW = 'font-family:"Barlow Condensed","Inter","Noto Sans KR",sans-serif!important'
skin('D', [
 (V, 'border:0!important;box-shadow:none!important;background:none!important;padding:0!important;border-radius:0!important')
,(GRP, 'display:flex!important;flex-wrap:wrap;align-items:baseline')
,(T, 'flex:0 0 100%;'+BW+';font-size:52px!important;font-weight:600!important;line-height:.95!important;letter-spacing:.005em!important;text-transform:uppercase!important;color:#000!important')
,(PC, 'font-size:22px;font-weight:500;color:#888;letter-spacing:.04em;margin-top:6px')
,(PRICEW, 'order:2;flex:1 1 auto;width:auto!important;margin-top:20px!important;padding:12px 0!important;border-top:2px solid #000;border-bottom:1px solid #000')
,(CODEW, 'order:3;flex:0 0 auto;width:auto!important;margin-top:20px!important;padding:12px 0!important;border-top:2px solid #000;border-bottom:1px solid #000;align-self:stretch;display:flex!important;align-items:center')
,(PRICE+','+PRICE+' *', BW+';font-size:34px!important;font-weight:600!important;color:#000!important')
,(CODE+','+CODE+' *', BW+';font-size:15px!important;letter-spacing:.1em;color:#888!important')
,(REC, 'order:4;flex:0 0 100%;padding:14px 0!important;margin:6px 0 0!important;border-bottom:1px solid #e5e5e5!important')
,(REC+':before', 'content:"01  COLOR";white-space:pre;display:block;'+BW+';font-size:16px;font-weight:600;letter-spacing:.12em;color:#000;margin:0 0 10px')
,(REC+' img', 'filter:grayscale(1);opacity:.7')
,(REC+' .swiper-slide-active img', 'filter:none;opacity:1')
,(SW, 'padding:14px 0 0!important')
,(FLB, 'font-size:0!important')
,(FLB+':after', 'content:"02  SIZE";white-space:pre;'+BW+';font-size:16px;font-weight:600;letter-spacing:.12em;color:#000')
,(SEL, 'height:52px!important;border:1px solid #000!important;border-radius:0!important;background-color:#fff!important')
,(FG, 'background:none!important;border:0!important;border-bottom:1px solid #e5e5e5!important;border-radius:0;padding:14px 0!important')
,(FG+' .btn-close-item', 'right:0!important')
,(FG+'>.form-control-static', BW+';font-size:22px!important;font-weight:600!important')
,(FG+' .bootstrap-touchspin', 'border-color:#000')
,(TOT, 'margin:6px 0 0!important;padding:16px 0 18px!important')
,(TOTL, 'font-size:0!important')
,(TOTL+':after', 'content:"TOTAL";'+BW+';font-size:16px;font-weight:600;letter-spacing:.12em;color:#000')
,(TOTV+','+TOTV+' *', BW+';font-size:34px!important;font-weight:700!important;color:#000!important')
,(CO, 'background:#000!important;color:#fff!important;border:0!important;border-radius:0!important;height:58px!important;font-size:0!important')
,(CO+':after', 'content:"BUY NOW";'+BW+';font-size:20px;font-weight:600;letter-spacing:.16em')
,(SEC, 'background:#fff!important;color:#000!important;border:1px solid #cfcfcf!important;border-radius:0!important')
], mo=[(T, 'font-size:36px!important'),(PC, 'font-size:18px'),(PRICE+','+PRICE+' *', 'font-size:28px!important')])

open('src/pdp.css', 'w', encoding='utf-8').write(''.join(out))
print(len(''.join(out)))
