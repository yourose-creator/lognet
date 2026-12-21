window.__pdp=async(k)=>{
const P='html.ns.ns.ns.ns body #product-detail-form';
const base=`html.ns body .main-container{width:100%!important;max-width:1320px!important}
html.ns body{zoom:.8}
${P} .row.transitionfx{display:flex;align-items:flex-start}
${P} .row.transitionfx>div:first-child{flex:0 0 56%!important;max-width:none!important;width:auto!important}
${P} #navigation_right_cont{flex:0 0 44%!important;max-width:none!important;width:auto!important;padding-left:48px!important;position:sticky;top:96px}
${P} #itemCarousel,${P} #thumbCarousel{width:100%!important;float:none!important}
${P} #itemCarousel img{width:100%!important;height:auto!important}
${P} .post_border_cont_dv{display:none!important}
${P} #product-title{height:auto!important}
`;
const O={
1:`${P} #product-title{font-size:30px!important;font-weight:500!important;letter-spacing:-.01em!important;line-height:1.2!important}
${P} .product-price,${P} .product-price *{font-size:24px!important;font-weight:500!important}
${P} .recommended{border-top:1px solid #111;border-bottom:1px solid #e5e5e5;margin-top:18px}
${P} .productFilter select{height:52px!important;border:0!important;border-bottom:1px solid #111!important;border-radius:0!important;padding-left:0!important;font-size:15px}
${P} #btn_go_checkout{height:58px!important;background:#111!important;color:#fff!important;border-radius:0!important;letter-spacing:.14em}
${P} #btn_add_cart,${P} #btn_add_wishlist,${P} #btn_add_restock{border:0!important;border-bottom:1px solid #111!important;border-radius:0!important;background:#fff!important;height:46px!important;letter-spacing:.08em}
${P} #thumbCarousel .slick-current img{outline:1px solid #111;outline-offset:2px}`,
2:`${P} #product-title{font-size:28px!important;font-weight:600!important;line-height:1.25!important}
${P} .product-price,${P} .product-price *{font-size:24px!important;font-weight:700!important}
${P} .recommended{background:#f7f7f7;border-radius:14px;padding:6px 18px!important;margin:18px 0}
${P} .productFilter select{height:52px!important;border:1px solid #ddd!important;border-radius:12px!important;font-size:15px}
${P} .option_item_selet_container_dv>div:nth-child(2){background:#f7f7f7;border-radius:14px;padding:0 18px}
${P} #btn_go_checkout{height:58px!important;background:#111!important;color:#fff!important;border-radius:999px!important;letter-spacing:.06em;font-size:15px!important}
${P} #btn_add_cart,${P} #btn_add_wishlist,${P} #btn_add_restock{border:1px solid #ddd!important;border-radius:999px!important;background:#fff!important}
${P} #itemCarousel img{border-radius:18px}${P} #thumbCarousel img{border-radius:10px}`,
3:`${P} #product-title{font-size:34px!important;font-weight:800!important;letter-spacing:-.02em!important;line-height:1.1!important;text-transform:uppercase}
${P} #product-title:before{content:"ALPINESTARS";display:block;font-size:12px;font-weight:700;letter-spacing:.24em;color:#e10b25;margin-bottom:12px}
${P} .product-price,${P} .product-price *{font-size:28px!important;font-weight:800!important}
${P} .recommended{border-top:3px solid #e10b25;margin-top:18px}
${P} .productFilter select{height:54px!important;border:2px solid #111!important;border-radius:0!important;font-weight:600}
${P} #btn_go_checkout{height:60px!important;background:#e10b25!important;color:#fff!important;border:0!important;border-radius:0!important;font-weight:800!important;letter-spacing:.16em}
${P} #btn_add_cart,${P} #btn_add_wishlist,${P} #btn_add_restock{border:2px solid #111!important;border-radius:0!important;background:#fff!important;font-weight:700!important}
${P} #thumbCarousel .slick-current img{outline:2px solid #e10b25;outline-offset:2px}`,
4:`${P} .product_view_txt{border:1px solid #e6e6e6;border-radius:16px;padding:32px!important;box-shadow:0 12px 40px rgba(0,0,0,.06);background:#fff}
${P} #product-title{font-size:26px!important;font-weight:600!important;line-height:1.3!important}
${P} .control-label{color:#999!important}
${P} .product-price,${P} .product-price *{font-size:26px!important;font-weight:700!important}
${P} .recommended{border-top:1px solid #eee;border-bottom:1px solid #eee;margin:14px 0}
${P} .productFilter select{height:50px!important;border:1px solid #d9d9d9!important;border-radius:8px!important}
${P} #btn_go_checkout{height:56px!important;background:#111!important;color:#fff!important;border-radius:8px!important}
${P} #btn_add_cart,${P} #btn_add_wishlist,${P} #btn_add_restock{border:1px solid #d9d9d9!important;border-radius:8px!important;background:#fff!important}`};
let st=document.getElementById('pdpmock');if(!st){st=document.createElement('style');st.id='pdpmock';document.head.appendChild(st)}
st.textContent=base+O[k];document.querySelectorAll('.mfp-bg,.mfp-wrap,.nsq,.nsq-top,.nsq-cap').forEach(e=>e.remove());
await new Promise(r=>setTimeout(r,600));scrollTo(0,0);await new Promise(r=>setTimeout(r,300));return 1};
