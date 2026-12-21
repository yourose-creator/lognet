# src/ns-original.css + 시안별 src/plan-*.css + 공통 수정 → dist/시안X_ns.css, dist/plan-x.css, ns-live.css 생성
import re
base=open('src/ns-original.css',encoding='utf-8').read()
base_imps=re.findall(r'@import url\([^)]*\)[^;\n]*;\n',base)
base_body=re.sub(r'@import url\([^)]*\)[^;\n]*;\n','',base)
titles='''
/* ===== 섹션 제목 변경: MD'S PICK → Editor's Choice, Picks & Guides → Stories & Guides ===== */
html.ns.ns.pg-main body .main_banner_cont_type_3:first-child>h3 strong,
html.ns.ns.pg-main body .main_banner_cont_type_1>h3 strong{display:none}
html.ns.pg-main body .main_banner_cont_type_3:first-child>h3:after{content:"Season Pick"}
html.ns.pg-main body .main_banner_cont_type_1>h3:after{content:"Explore Alpinestars"}
'''

mobile_footer='''
/* ===== 모바일 푸터 정리: 배지 겹침 해소, 글자 크기·여백 정돈 ===== */
@media (max-width:991px){
 html.ns.ns body footer .red_footer_banner{padding:24px 0 20px!important}
 html.ns.ns body footer .red_footer_banner img{height:36px}
 html.ns.ns body footer>div:not(.red_footer_banner){padding:28px 20px 36px!important;margin:0!important}
 html.ns.ns body footer .col-lg-9,html.ns.ns body footer .col-lg-3{padding:0!important;float:none;width:100%}
 html.ns.ns body footer .col-lg-9 .footer-top{display:flex;flex-wrap:wrap;row-gap:10px;height:auto!important;margin-bottom:18px}
 html.ns.ns body footer .col-lg-9 .footer-top{column-gap:18px}
 html.ns.ns body footer .footer-top a{font-size:12px!important;font-weight:500;letter-spacing:.04em;padding:0!important;border-left:0!important}
 html.ns.ns body footer .footer-bottom .col-xs-12{padding:0!important;position:static}
 html.ns.ns body footer .col-lg-9 .footer-bottom span{display:block;font-size:11px!important;line-height:1.75!important}
 html.ns.ns body footer .col-lg-9 .footer-bottom br{display:none}
 html.ns.ns body footer .footer-bottom .pull-right{position:static!important;float:none!important;display:flex!important;align-items:center;gap:10px;margin:16px 0 0!important;width:auto!important}
 html.ns.ns body footer .footer-bottom .pull-right>*{float:none!important;margin:0!important}
 html.ns.ns body footer .footer-bottom .pull-right img{height:30px!important;width:auto!important}
 html.ns.ns body footer .col-lg-9>div:last-child{font-size:11px!important;margin-top:12px}
 html.ns.ns body footer .col-lg-3{margin-top:24px;padding-top:20px!important;border-top:1px solid rgba(255,255,255,.15)}
 html.ns.ns body footer .col-lg-3 .footer-top{font-size:11px!important;font-weight:500;letter-spacing:.08em;color:rgba(255,255,255,.6)}
 html.ns.ns body footer .col-lg-3 .footer-bottom{width:auto!important;height:auto!important}
 html.ns.ns body footer .col-lg-3 h1{font-size:24px!important;font-weight:500!important;margin:6px 0 0!important;padding:0!important;line-height:1.2}
 html.ns.ns body footer .col-lg-3 br{display:none}
}
'''

common_fix='''
/* ===== 공통: NEW·BEST 라벨 — 11번 (각진 흰 칩 + 빨간 점) ===== */
html.ns.ns body .main_items_type1 .new-product,
html.ns.ns body .main_items_type1 .best-product,
html.ns.ns body .main_items_type1 .discount{background:#fff!important;color:#111!important;font-size:10px!important;font-weight:600!important;letter-spacing:.16em!important;text-transform:uppercase!important;line-height:22px!important;height:22px!important;padding:0 9px 0 8px!important;border:0!important;border-radius:3px!important;top:10px!important;left:10px!important;bottom:auto!important;box-shadow:0 2px 8px rgba(0,0,0,.12)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
html.ns.ns body .main_items_type1 .new-product:before,
html.ns.ns body .main_items_type1 .best-product:before,
html.ns.ns body .main_items_type1 .discount:before{content:"";display:inline-block;width:5px;height:5px;border-radius:50%;background:#e10b25;margin-right:6px;vertical-align:middle;position:relative;top:-1px}

/* ===== 공통: 상품명 길이와 상관없이 가격 줄 맞춤 (PC 2줄, 모바일 3줄 고정) ===== */
html.ns.ns body .main_items_type1 .description h5 a{display:-webkit-box!important;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;line-height:1.35!important;min-height:2.7em}
@media (max-width:991px){
 html.ns.ns body .main_items_type1 .description h5 a{-webkit-line-clamp:3;min-height:4.05em}
}
'''
dark_label='''
/* ===== 이 시안의 NEW·BEST 라벨: 17번 (흰 칩 + 왼쪽 빨간 블록) ===== */
html.ns.ns.ns body .main_items_type1 .new-product,
html.ns.ns.ns body .main_items_type1 .best-product,
html.ns.ns.ns body .main_items_type1 .discount{display:inline-flex!important;align-items:center;background:#fff!important;color:#111!important;font-weight:700!important;letter-spacing:.14em!important;height:22px!important;line-height:22px!important;padding:0 9px 0 0!important;border-radius:2px!important;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.12)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
html.ns.ns.ns body .main_items_type1 .new-product:before,
html.ns.ns.ns body .main_items_type1 .best-product:before,
html.ns.ns.ns body .main_items_type1 .discount:before{width:6px!important;height:22px!important;border-radius:0!important;margin-right:8px!important;top:0!important}
'''

mobile_hero='''
/* ==================== 모바일 메인: 로고·메뉴를 배너 위에 투명하게 (PC와 같은 느낌) ====================
   ns.js가 화면 맨 위에 있을 때 html에 ns-top 을 붙임 → 내리면 원래 헤더 색으로 */
@media (max-width:991px){
 html.ns.ns.pg-main body .top_banner.headerOffset{padding-top:0!important}
 html.ns.ns.pg-main body .navbar,html.ns.ns.pg-main body .navbar .navbar-top,html.ns.ns.pg-main body .navbar .navbar-top + .container.text-center{transition:background-color .3s,background-image .3s,border-color .3s}
 html.ns.ns.pg-main.ns-top body .navbar,html.ns.ns.pg-main.ns-top body .navbar .navbar-top,html.ns.ns.pg-main.ns-top body .navbar .navbar-top + .container.text-center{background-color:transparent!important;border-color:transparent!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:none!important}
 html.ns.ns.pg-main.ns-top body .navbar{background-image:linear-gradient(rgba(0,0,0,.5),rgba(0,0,0,0))!important}
 html.ns.ns.pg-main.ns-top body .navbar .navbar-top{border-bottom:1px solid rgba(255,255,255,.18)!important}
 html.ns.ns.pg-main.ns-top body .navbar .userMenu li a{color:#fff!important}
 html.ns.ns.pg-main.ns-top body .navbar .navbar-brand>img{filter:none!important}
 html.ns.ns.pg-main.ns-top body .navbar .top_nav_left a,html.ns.ns.pg-main.ns-top body .navbar .top_nav_left i,html.ns.ns.pg-main.ns-top body .navbar .top_nav_left span,
 html.ns.ns.pg-main.ns-top body .navbar .top_nav_right a,html.ns.ns.pg-main.ns-top body .navbar .top_nav_right i,html.ns.ns.pg-main.ns-top body .navbar .top_nav_right span{color:#fff!important}
 html.ns.ns.pg-main.ns-top body .navbar .navbar-toggle .icon-bar{background-color:#fff!important}
}
'''
hero_css='\n'+open('src/hero.css',encoding='utf-8').read()+'\n'+open('src/pdp.css',encoding='utf-8').read()
quick_css='\n'+open('src/quick.css',encoding='utf-8').read()
plans={'A':('e','NS 스킨 + 비대칭 배치'),'B':('a','Gallery White'),'C':('b','Paddock Night'),'D':('d','Editorial')}
srcfile={'e':'src/plan-a.css','a':'src/plan-b.css','b':'src/plan-c.css','d':'src/plan-d.css'}
import os
for old in ['dist/시안A_ns.css','dist/시안B_ns.css','dist/시안C_ns.css','dist/시안D_ns.css']:
    if os.path.exists(old): os.remove(old)
for plan,(v,n) in plans.items():
    imps=[]; body=''
    if v:
        src=open(srcfile[v],encoding='utf-8').read()
        imps=re.findall(r'@import url\([^)]*\)[^;\n]*;\n',src)
        body=re.sub(r'@import url\([^)]*\)[^;\n]*;\n','',src).replace(f'html.ns.v-{v}','html.ns.ns')
        body=re.sub(r'\n\s*사용법:[^\n]*\*/',' */',body)
        assert f'v-{v}' not in body, v
        body=f'\n/* ==================== 시안 {plan}: {n} ==================== */\n'+body
    out=''.join(base_imps+imps)+f'/* 알파인스타즈 코리아 NS 스킨 — 시안 {plan} ({n})\n   로그넷 미리보기 스위치(html.ns)가 켜지면 적용 */\n'+base_body+body+titles+mobile_footer+common_fix+mobile_hero+quick_css+hero_css+(dark_label if plan in 'CD' else '')
    open(f'dist/시안{plan}_ns.css','w',encoding='utf-8').write(out)
    print(plan, n, len(out), out.count('/*')==out.count('*/'), out.count('{')==out.count('}'))
import shutil
for plan in 'ABCD':
    shutil.copyfile(f'dist/시안{plan}_ns.css', f'dist/plan-{plan.lower()}.css')
    shutil.copyfile(f'dist/시안{plan}_ns.css', f'dist/ns_{plan}.css')  # 헤더 로더가 불러오는 파일
print('ascii copies (ns-live.css는 투표 후 직접 교체)')

shutil.copyfile('src/ns.js','dist/ns.js')
print('ns.js copied')
