# src/ns-original.css + 시안별 src/plan-*.css + 공통 수정 → dist/시안X_ns.css, dist/plan-x.css, ns-live.css 생성
import re
base=open('src/ns-original.css',encoding='utf-8').read()
base_imps=re.findall(r'@import url\([^)]*\)[^;\n]*;\n',base)
base_body=re.sub(r'@import url\([^)]*\)[^;\n]*;\n','',base)
titles='''
/* ===== 섹션 제목 변경: MD'S PICK → Editor's Choice, Picks & Guides → Stories & Guides ===== */
html.ns.ns.pg-main body .main_banner_cont_type_3:first-child>h3 strong,
html.ns.ns.pg-main body .main_banner_cont_type_1>h3 strong{display:none}
html.ns.pg-main body .main_banner_cont_type_3:first-child>h3:after{content:"Editor\\2019s Choice"}
html.ns.pg-main body .main_banner_cont_type_1>h3:after{content:"Stories & Guides"}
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
/* ===== 공통: NEW·BEST 라벨 (흰 바탕 + 빨간 점) ===== */
html.ns.ns body .main_items_type1 .new-product,
html.ns.ns body .main_items_type1 .best-product,
html.ns.ns body .main_items_type1 .discount{background:#fff!important;color:#000!important;font-size:10px!important;font-weight:600!important;letter-spacing:.12em!important;text-transform:uppercase!important;line-height:20px!important;padding:0 8px 0 7px!important;border:0!important;border-radius:4px!important;top:10px!important;left:10px!important;bottom:auto!important;box-shadow:0 1px 3px rgba(0,0,0,.12)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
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
/* ===== 이 시안의 NEW·BEST 라벨: 반투명 검정 + 빨간 점 + 흰 글자 ===== */
html.ns.ns.ns body .main_items_type1 .new-product,
html.ns.ns.ns body .main_items_type1 .best-product,
html.ns.ns.ns body .main_items_type1 .discount{background:rgba(0,0,0,.6)!important;color:#fff!important;border-radius:2px!important;box-shadow:none!important;-webkit-backdrop-filter:blur(4px)!important;backdrop-filter:blur(4px)!important}
'''
plans={'A':(None,'NS 기존 스킨'),'B':('a','Gallery White'),'C':('b','Paddock Night'),'D':('d','Lookbook')}
srcfile={'a':'src/plan-b.css','b':'src/plan-c.css','d':'src/plan-d.css'}
import os
for old in ['dist/ns_A.css','dist/ns_B.css','dist/ns_C.css','dist/시안A_ns.css','dist/시안B_ns.css','dist/시안C_ns.css','dist/시안D_ns.css']:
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
    out=''.join(base_imps+imps)+f'/* 알파인스타즈 코리아 NS 스킨 — 시안 {plan} ({n})\n   로그넷 미리보기 스위치(html.ns)가 켜지면 적용 */\n'+base_body+body+titles+mobile_footer+common_fix+(dark_label if plan in 'CD' else '')
    open(f'dist/시안{plan}_ns.css','w',encoding='utf-8').write(out)
    print(plan, n, len(out), out.count('/*')==out.count('*/'), out.count('{')==out.count('}'))
import shutil
for plan in 'ABCD':
    shutil.copyfile(f'dist/시안{plan}_ns.css', f'dist/plan-{plan.lower()}.css')
shutil.copyfile('dist/시안A_ns.css','ns-live.css')
print('ascii copies + ns-live.css (= 시안 A)')
