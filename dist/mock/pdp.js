window.__pdp=async(k)=>{
const P='html.ns.ns.ns.ns body #product-detail-form';
const base=`html.ns body .main-container{width:100%!important;max-width:1320px!important}
html.ns body{zoom:.8}
${P} .row.transitionfx{display:flex;align-items:flex-start}
${P} #navigation_right_cont{position:sticky;top:96px}
${P} #itemCarousel,${P} #thumbCarousel{width:100%!important;float:none!important}
${P} #itemCarousel img{width:100%!important;height:auto!important}
${P} .post_border_cont_dv{border:0!important}
${P} #btn_add_cart,${P} #btn_add_wishlist,${P} #btn_add_restock{height:52px}
`;
const O={
A:`${P} .row.transitionfx>div:first-child{flex:0 0 58%!important;max-width:none!important;width:auto!important}
${P} #navigation_right_cont{flex:0 0 42%!important;max-width:none!important;width:auto!important;padding-left:40px!important}
${P} #product-title{font-family:"Inter Tight","Inter",sans-serif!important;font-size:34px!important;font-weight:500!important;letter-spacing:-.02em!important;line-height:1.15!important;text-transform:none!important;height:auto!important}
${P} #product-title:before{content:"ALPINESTARS · LEATHER";display:block;font-size:12px;font-weight:600;letter-spacing:.2em;color:#e10b25;margin-bottom:14px}
${P} .product-price,${P} .product-price *{font-size:26px!important;font-weight:500!important}
${P} .productFilter select{height:54px!important;border:1px solid #111!important;border-radius:0!important;font-size:15px}
${P} #btn_go_checkout{height:60px!important;background:#111!important;color:#fff!important;border-radius:0!important;font-size:15px!important;letter-spacing:.1em}
${P} #btn_add_cart,${P} #btn_add_wishlist,${P} #btn_add_restock{border:1px solid #d5d5d5!important;border-radius:0!important;background:#fff!important}
${P} .recommended{border-top:1px solid #eee;border-bottom:1px solid #eee}
${P} #itemCarousel img{border-radius:0}`,
B:`html.ns body .main-container{background:#fff}
${P} .row.transitionfx>div:first-child{flex:0 0 55%!important;max-width:none!important;width:auto!important;background:#f3f3f1;padding:40px!important}
${P} #itemCarousel,${P} #thumbCarousel{width:100%!important}
${P} #navigation_right_cont{flex:0 0 45%!important;max-width:none!important;width:auto!important;padding-left:56px!important;padding-top:20px!important}
${P} #product-title{font-size:26px!important;font-weight:500!important;letter-spacing:.01em!important;line-height:1.3!important;height:auto!important}
${P} .product-price,${P} .product-price *{font-size:22px!important}
${P} .post_border_cont_dv,${P} .recommended,${P} .option_item_selet_container_dv{border-top:1px solid #e5e5e5!important;padding-top:18px}
${P} .post_text_cont:after{content:"  · 30일 무료 반품";color:#888}
${P} .productFilter select{height:52px!important;border:1px solid #111!important;border-radius:2px!important}
${P} #btn_go_checkout{height:58px!important;background:#111!important;color:#fff!important;border-radius:2px!important;letter-spacing:.12em}
${P} #btn_add_cart,${P} #btn_add_wishlist,${P} #btn_add_restock{border:1px solid #111!important;border-radius:2px!important;background:#fff!important}`,
C:`html.ns.ns.ns.ns body,html.ns.ns.ns.ns body .main-container,html.ns.ns.ns.ns body .main-container.headerOffset,html.ns.ns.ns.ns body .main-container>div{background:#0a0a0a!important;color:#fff}
${P} .row.transitionfx>div:first-child{flex:0 0 56%!important;max-width:none!important;width:auto!important}
${P} #navigation_right_cont{flex:0 0 44%!important;max-width:none!important;width:auto!important;padding-left:48px!important;padding-top:24px!important}
${P} *{color:#f2f2f2}
${P} #product-title{font-size:32px!important;font-weight:500!important;letter-spacing:-.01em!important;line-height:1.2!important;color:#fff!important;height:auto!important}
${P} #product-title:before{content:"01 — ROAD COLLECTION";display:block;font-size:11px;font-weight:600;letter-spacing:.18em;color:#e10b25;margin-bottom:14px}
${P} .product-price,${P} .product-price *{font-size:26px!important;color:#fff!important}
${P} .control-label,${P} .control-label *{color:rgba(255,255,255,.5)!important}
${P} .recommended,${P} .post_border_cont_dv{border-color:#262626!important}
${P} .productFilter select{height:54px!important;background:#141414!important;color:#fff!important;border:1px solid #333!important;border-radius:0!important}
${P} #btn_go_checkout{height:60px!important;background:#e10b25!important;color:#fff!important;border:0!important;border-radius:0!important;letter-spacing:.14em}
${P} #btn_add_cart,${P} #btn_add_wishlist,${P} #btn_add_restock{background:transparent!important;color:#fff!important;border:1px solid #3a3a3a!important;border-radius:0!important}
${P} #thumbCarousel img{opacity:.6}${P} #thumbCarousel .slick-current img{opacity:1;outline:1px solid #e10b25}`,
D:`html.ns.ns.ns.ns body,html.ns.ns.ns.ns body .main-container,html.ns.ns.ns.ns body .main-container.headerOffset,html.ns.ns.ns.ns body .main-container>div{background:#000!important;color:#fff}
${P} .row.transitionfx>div:first-child{flex:0 0 60%!important;max-width:none!important;width:auto!important}
${P} #navigation_right_cont{flex:0 0 40%!important;max-width:none!important;width:auto!important;padding-left:44px!important}
${P} *{color:#eee}
${P} #product-title{font-family:"Barlow Condensed","Inter",sans-serif!important;font-size:54px!important;font-weight:600!important;line-height:.98!important;letter-spacing:.005em!important;text-transform:uppercase;color:#fff!important;height:auto!important;padding-bottom:18px;border-bottom:1px solid rgba(255,255,255,.55)}
${P} .control-label,${P} .control-label *{color:rgba(255,255,255,.45)!important;font-family:"Barlow Condensed",sans-serif;letter-spacing:.08em}
${P} .product-price,${P} .product-price *{font-family:"Barlow Condensed",sans-serif!important;font-size:34px!important;font-weight:600!important;color:#fff!important}
${P} .recommended,${P} .post_border_cont_dv{border-color:#262626!important}
${P} .productFilter select{height:56px!important;background:#000!important;color:#fff!important;border:1px solid rgba(255,255,255,.55)!important;border-radius:0!important}
${P} #btn_go_checkout{height:62px!important;background:#fff!important;color:#000!important;border:0!important;border-radius:0!important;font-weight:700!important;letter-spacing:.16em}
${P} #btn_add_cart,${P} #btn_add_wishlist,${P} #btn_add_restock{background:transparent!important;color:#fff!important;border:1px solid rgba(255,255,255,.3)!important;border-radius:0!important}
${P} #thumbCarousel img{filter:grayscale(1);opacity:.7}${P} #thumbCarousel .slick-current img{filter:none;opacity:1}`};
let st=document.getElementById('pdpmock');if(!st){st=document.createElement('style');st.id='pdpmock';document.head.appendChild(st)}
st.textContent=base+O[k];document.querySelectorAll('.mfp-bg,.mfp-wrap,.nsq,.nsq-top,.nsq-cap').forEach(e=>e.remove());
await new Promise(r=>setTimeout(r,600));scrollTo(0,0);await new Promise(r=>setTimeout(r,300));return 1};
