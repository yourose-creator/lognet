window.__pdp3=async(k)=>{
const P='html.ns.ns.ns.ns.ns body #product-detail-form';
const base=`html.ns body .main-container{width:100%!important;max-width:1320px!important}
html.ns body{zoom:.8}
${P} .row.transitionfx{display:flex;align-items:flex-start}
${P} .row.transitionfx>div:first-child{flex:0 0 56%!important;max-width:none!important;width:auto!important}
${P} #navigation_right_cont{flex:0 0 44%!important;max-width:none!important;width:auto!important;padding-left:48px!important}
${P} #itemCarousel,${P} #thumbCarousel{width:100%!important;float:none!important}
${P} #itemCarousel img{width:100%!important;height:auto!important}
${P} .post_border_cont_dv{display:none!important}
${P} #product-title{height:auto!important}
${P} .product_view_txt{border:0!important;box-shadow:none!important;padding:0!important;background:none!important;border-radius:0!important}
${P} #thumbCarousel img{outline:0!important}
${P} .buy_btn_groupcont{display:grid!important;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0 0!important}
${P} .buy_btn_groupcont>div{width:auto!important;float:none!important;padding:0!important;min-height:0!important}
${P} .buy_btn_groupcont>div:first-child{grid-column:1/-1}
${P} .buy_btn_groupcont>div:last-child{grid-column:1/-1}
${P} .buy_btn_groupcont button{margin:0!important;box-shadow:none!important;text-shadow:none!important}
${P} #naver_pay_button_area{margin-top:12px}
`;
const sel=`${P} .productFilter select`, sec=`${P} #btn_add_cart,${P} #btn_add_wishlist,${P} #btn_add_restock`,
 grp=`${P} #selected_item_list_cont .form-group`, tot=`${P} .option_item_selet_container_dv>div:last-child`;
const O={
1:`${P} #product-title{font-size:30px!important;font-weight:400!important;letter-spacing:-.01em!important;line-height:1.25!important}
${P} #product-title:before{content:"Alpinestars — Leather Jacket";display:block;font-size:11px;font-weight:500;letter-spacing:.22em;text-transform:uppercase;color:#888;margin-bottom:14px}
${P} .control-label,${P} .control-label *{font-size:11px!important;letter-spacing:.08em;color:#9a9a9a!important}
${P} .product-price,${P} .product-price *{font-size:20px!important;font-weight:400!important;color:#111!important}
${P} .recommended{border-top:1px solid #e8e8e8;margin-top:22px;padding-top:6px}
${sel}{height:50px!important;border:0!important;border-bottom:1px solid #111!important;border-radius:0!important;padding-left:0!important;background-color:transparent!important;font-size:14px}
${grp}{border-bottom:1px solid #eee!important;background:none!important}
${tot}{border-top:0!important}
${P} #btn_go_checkout{height:56px!important;background:#111!important;color:#fff!important;border:0!important;border-radius:0!important;font-size:13px!important;letter-spacing:.2em;font-weight:500!important}
${sec}{height:44px!important;border:0!important;border-bottom:1px solid #d0d0d0!important;border-radius:0!important;background:#fff!important;color:#111!important;font-size:13px!important;letter-spacing:.06em}`,
2:`${P} .product_view_txt>.row>.form-group{border:1px solid #e2e2e2;padding:22px 22px 6px!important}
${P} #product-title{font-size:26px!important;font-weight:700!important;text-transform:uppercase;letter-spacing:.01em!important;line-height:1.2!important}
${P} .control-label,${P} .control-label *{font-family:"SFMono-Regular",Menlo,Consolas,monospace!important;font-size:11px!important;color:#666!important}
${P} .control-label{background:#f3f3f3;display:inline-block!important;width:auto!important;padding:4px 8px!important;margin:6px 0!important}
${P} .product-price,${P} .product-price *{font-size:24px!important;font-weight:700!important;font-variant-numeric:tabular-nums}
${P} .option_item_selet_container_dv{border:1px solid #e2e2e2;border-top:0;padding:16px 22px!important}
${sel}{height:48px!important;border:1px solid #cfcfcf!important;border-radius:0!important;font-size:14px;font-family:inherit}
${grp}{border:1px dashed #d6d6d6!important;background:#fafafa!important}
${tot},${tot} *{font-variant-numeric:tabular-nums}
${P} .buy_btn_groupcont{gap:0!important;border:1px solid #111}
${P} #btn_go_checkout{height:58px!important;background:#111!important;color:#fff!important;border:0!important;border-radius:0!important;font-weight:700!important;letter-spacing:.16em;text-align:left!important;padding:0 22px!important}
${P} #btn_go_checkout:after{content:"→";float:right;font-size:18px}
${sec}{height:48px!important;border:0!important;border-top:1px solid #111!important;border-radius:0!important;background:#fff!important;color:#111!important;font-weight:600!important;font-size:13px!important}
${P} .buy_btn_groupcont>div:nth-child(2n) button{border-right:1px solid #111!important}`,
3:`${P} #navigation_right_cont{padding-left:40px!important}
${P} .product_view_txt{background:#f5f4f1!important;padding:40px 36px!important}
${P} #product-title{font-size:28px!important;font-weight:500!important;line-height:1.3!important;letter-spacing:-.01em!important}
${P} .control-label,${P} .control-label *{color:#999!important;font-size:12px!important}
${P} .product-price,${P} .product-price *{font-size:22px!important;font-weight:600!important}
${P} .recommended{border-top:1px solid #e3e1dc;margin-top:18px}
${P} .option_item_selet_container_dv{border-top:1px solid #e3e1dc!important;padding-top:16px!important}
${sel}{height:50px!important;border:1px solid #e3e1dc!important;border-radius:2px!important;background-color:#fff!important;font-size:14px}
${grp}{background:#fff!important;border:0!important;border-radius:2px}
${tot}{border-top:1px solid #e3e1dc!important}
${P} #btn_go_checkout{height:56px!important;background:#1c1c1c!important;color:#fff!important;border:0!important;border-radius:2px!important;letter-spacing:.12em;font-weight:500!important}
${sec}{height:48px!important;border:1px solid #d8d5cf!important;border-radius:2px!important;background:transparent!important;color:#222!important}`,
4:`${P} #product-title{font-size:30px!important;font-weight:800!important;line-height:1.15!important;text-transform:uppercase;letter-spacing:-.01em!important;border-left:4px solid #e10b25;padding-left:16px!important}
${P} #product-title:before{content:"ALPINESTARS";display:block;font-size:11px;font-weight:700;letter-spacing:.24em;color:#999;margin-bottom:8px}
${P} .control-label{padding-left:20px!important}
${P} .control-label,${P} .control-label *{font-size:12px!important;color:#999!important}
${P} .product-price{padding-left:20px!important}
${P} .product-price,${P} .product-price *{font-size:26px!important;font-weight:700!important}
${P} .recommended{border-top:1px solid #e6e6e6;margin-top:20px}
${sel}{height:52px!important;border:1px solid #d9d9d9!important;border-radius:0!important;font-size:14px}
${grp}{border:0!important;border-left:2px solid #e10b25!important;background:#f7f7f7!important}
${P} #btn_go_checkout{height:58px!important;background:#111!important;color:#fff!important;border:0!important;border-bottom:4px solid #e10b25!important;border-radius:0!important;font-weight:700!important;letter-spacing:.16em}
${sec}{height:48px!important;border:1px solid #d9d9d9!important;border-radius:0!important;background:#fff!important;color:#111!important}`,
5:`${P} #product-title{font-size:26px!important;font-weight:600!important;line-height:1.3!important}
${P} .control-label,${P} .control-label *{font-size:12px!important;color:#999!important}
${P} .product-price,${P} .product-price *{font-size:28px!important;font-weight:700!important}
${P} .recommended{border-top:1px solid #eee;margin-top:18px}
${sel}{height:50px!important;border:1px solid #d9d9d9!important;border-radius:6px!important;font-size:14px}
${grp}{border:1px solid #e6e6e6!important;border-radius:6px!important;background:#fff!important}
${tot}{background:#f6f6f6;border-radius:6px;padding:4px 16px!important;border:0!important}
${tot} *{font-size:15px}
${P} .buy_btn_groupcont{grid-template-columns:1fr 1fr 52px 52px!important;gap:8px!important}
${P} .buy_btn_groupcont>div:first-child{grid-column:auto!important;order:2}
${P} .buy_btn_groupcont>div:nth-child(2){order:1}
${P} .buy_btn_groupcont>div:nth-child(3){order:3}${P} .buy_btn_groupcont>div:nth-child(4){order:4}
${P} #btn_go_checkout{height:56px!important;background:#111!important;color:#fff!important;border:0!important;border-radius:6px!important;font-weight:600!important;letter-spacing:.04em}
${P} #btn_add_cart{height:56px!important;border:1px solid #111!important;border-radius:6px!important;background:#fff!important;color:#111!important;font-weight:600!important}
${P} #btn_add_wishlist,${P} #btn_add_restock{height:56px!important;border:1px solid #d9d9d9!important;border-radius:6px!important;background:#fff!important;color:transparent!important;font-size:0!important;position:relative}
${P} #btn_add_wishlist:after{content:"♡";font-size:20px;color:#111;position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
${P} #btn_add_restock:after{content:"🔔";font-size:16px;filter:grayscale(1);position:absolute;inset:0;display:flex;align-items:center;justify-content:center}`,
6:`${P} #product-title{font-size:30px!important;font-weight:600!important;line-height:1.2!important;letter-spacing:-.01em!important}
${P} .control-label,${P} .control-label *{font-size:12px!important;color:#999!important}
${P} .product-price,${P} .product-price *{font-size:24px!important;font-weight:600!important}
${P} .cart-actions{background:#111!important;padding:24px!important;margin-top:18px;color:#fff}
${P} .cart-actions *{color:#fff}
${P} .option_item_selet_container_dv label,${P} .option_item_selet_container_dv .control-label{color:rgba(255,255,255,.6)!important}
${sel}{height:50px!important;background-color:#1d1d1d!important;color:#fff!important;border:1px solid #3a3a3a!important;border-radius:0!important;font-size:14px}
${grp}{background:#1d1d1d!important;border:0!important}
${grp} input{background:#111!important;color:#fff!important;border-color:#3a3a3a!important}
${grp} button{background:#1d1d1d!important;color:#fff!important;border-color:#3a3a3a!important}
${tot}{border-top:1px solid #333!important}
${P} #btn_go_checkout{height:56px!important;background:#fff!important;color:#111!important;border:0!important;border-radius:0!important;font-weight:700!important;letter-spacing:.14em}
${sec}{height:46px!important;border:1px solid #444!important;border-radius:0!important;background:transparent!important;color:#fff!important}`};
let st=document.getElementById('pdpmock');if(!st){st=document.createElement('style');st.id='pdpmock';document.head.appendChild(st)}
st.textContent=base+O[k];document.querySelectorAll('.mfp-bg,.mfp-wrap,.nsq,.nsq-top,.nsq-cap').forEach(e=>e.remove());
await new Promise(r=>setTimeout(r,500));const f=document.querySelector('#product-detail-form');scrollTo(0,f.getBoundingClientRect().top*0.8+scrollY*1-60);await new Promise(r=>setTimeout(r,300));return 1};
(async()=>{const s=document.querySelector('.productFilter select');if(s&&!document.querySelector('#selected_item_list_cont .form-group')){const o=[...s.options].find(o=>o.value&&!/품절/.test(o.text));if(o){if(window.jQuery){jQuery(s).val(o.value).trigger('change')}else{s.value=o.value;s.dispatchEvent(new Event('change',{bubbles:true}))}}}})();
