# ns.css + 목업 레이어 + 섹션 제목 변경 → dist/ns_A.css 등 완성 파일 생성
import re
base=open('ns.css',encoding='utf-8').read()
base_imps=re.findall(r'@import url\([^)]*\)[^;\n]*;\n',base)
base_body=re.sub(r'@import url\([^)]*\)[^;\n]*;\n','',base)
titles='''
/* ===== 섹션 제목 변경: MD'S PICK → Editor's Choice, Picks & Guides → Stories & Guides ===== */
html.ns.ns.pg-main body .main_banner_cont_type_3:first-child>h3 strong,
html.ns.ns.pg-main body .main_banner_cont_type_1>h3 strong{display:none}
html.ns.pg-main body .main_banner_cont_type_3:first-child>h3:after{content:"Editor\\2019s Choice"}
html.ns.pg-main body .main_banner_cont_type_1>h3:after{content:"Stories & Guides"}
'''
names={'a':'Gallery White','b':'Paddock Night','c':'Race Spec'}
for v,n in names.items():
    src=open(f'ns-{v}.css',encoding='utf-8').read()
    imps=re.findall(r'@import url\([^)]*\)[^;\n]*;\n',src)
    body=re.sub(r'@import url\([^)]*\)[^;\n]*;\n','',src).replace(f'html.ns.v-{v}','html.ns.ns')
    body=re.sub(r'\n\s*사용법:[^\n]*\*/',' */',body)
    out=''.join(base_imps+imps)+f'/* 알파인스타즈 코리아 NS 스킨 — 목업 {v.upper()} ({n})\n   ns.css + 목업 {v.upper()} + 섹션 제목 변경을 합친 완성 파일. 로그넷 미리보기 스위치(html.ns)가 켜지면 적용 */\n'+base_body+f'\n/* ==================== 목업 {v.upper()}: {n} ==================== */\n'+body+titles
    assert f'v-{v}' not in out, v
    open(f'dist/ns_{v.upper()}.css','w',encoding='utf-8').write(out)
    print(v, len(out))
