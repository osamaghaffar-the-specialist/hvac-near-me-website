import path from 'node:path';

// One canonical visual header for every published HVAC Near me landing page.
// Injected at build time so approved homepage/service body designs remain unchanged.
const NAV = [
  ['home','Home','/'],
  ['services','Services','/services/'],
  ['solutions','Solutions','/solutions/'],
  ['process','How It Works','/how-it-works/'],
  ['areas','Service Areas','/locations/lahore/bahria-town/'],
  ['faqs','FAQs','/faqs/']
];
const EXTRA = [
  ['blog','Blog & Guides','/blog/'],
  ['work','Our Work','/our-work/'],
  ['branch','Main Branch','/branches/iqbal-block/'],
  ['contact','Contact','/contact/']
];
const CSS = [
'#hvac-global-header{box-sizing:border-box!important;position:sticky!important;top:0!important;left:auto!important;right:auto!important;width:100%!important;max-width:none!important;margin:0!important;padding:0!important;z-index:4000!important;border:0!important;border-bottom:1px solid #cfe1f1!important;border-radius:0!important;background:rgba(240,249,255,.96)!important;box-shadow:0 8px 26px rgba(20,74,134,.06)!important;backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif!important;line-height:1.3!important;color:#143b61!important}',
'#hvac-global-header *,#hvac-global-header *:before,#hvac-global-header *:after{box-sizing:border-box}',
'#hvac-global-header .hgh-row{width:min(1220px,calc(100% - 38px));min-height:85px;margin:0 auto;display:grid;grid-template-columns:minmax(182px,1fr) auto minmax(210px,1fr);align-items:center;gap:16px}',
'#hvac-global-header .brand{display:flex!important;flex-direction:row!important;align-items:center!important;gap:9px!important;width:max-content!important;max-width:100%!important;text-decoration:none!important;color:#163e69!important;min-width:0!important}',
'#hvac-global-header .brand img{display:block!important;object-fit:contain!important;width:50px!important;height:50px!important;max-width:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:none!important;flex:0 0 50px!important}',
'#hvac-global-header .hgh-wordmark{display:block!important;font-size:20px!important;font-weight:850!important;white-space:nowrap!important;letter-spacing:-.6px!important;line-height:1!important;color:#153e6a!important}',
'#hvac-global-header .hgh-wordmark span{color:#ed781e!important}',
'#hvac-global-header .desktop-nav{display:flex!important;align-items:center!important;justify-content:center!important;gap:2px!important;border:1px solid rgba(255,255,255,.96)!important;padding:5px!important;margin:0!important;border-radius:999px!important;background:linear-gradient(110deg,rgba(255,255,255,.93),rgba(222,238,251,.84))!important;box-shadow:0 7px 24px rgba(6,69,135,.095)!important;white-space:nowrap!important}',
'#hvac-global-header .desktop-nav a{display:inline-flex!important;align-items:center!important;justify-content:center!important;min-height:36px!important;padding:10px 13px!important;border:0!important;border-radius:999px!important;background:transparent!important;color:#4a627c!important;text-decoration:none!important;font-size:12px!important;font-weight:700!important;letter-spacing:0!important;line-height:1.1!important;white-space:nowrap!important;box-shadow:none!important;transition:background .2s,color .2s,box-shadow .2s!important}',
'#hvac-global-header .desktop-nav a:hover{color:#0869bc!important;background:#edf6ff!important}',
'#hvac-global-header .desktop-nav a.active,#hvac-global-header .desktop-nav a[aria-current="page"]{background:linear-gradient(135deg,#0986e6,#0864c7)!important;color:#fff!important;box-shadow:0 5px 14px rgba(6,111,209,.24)!important}',
'#hvac-global-header .head-actions{display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:14px!important;min-width:0!important}',
'#hvac-global-header .head-action{display:flex!important;align-items:center!important;gap:9px!important;width:auto!important;min-width:0!important;height:auto!important;padding:0!important;margin:0!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;color:#163a61!important;text-decoration:none!important;transform:none!important}',
'#hvac-global-header .head-action:before,#hvac-global-header .head-action:after{content:none!important;display:none!important}',
'#hvac-global-header .head-action img{display:block!important;width:35px!important;height:35px!important;object-fit:contain!important;max-width:none!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important}',
'#hvac-global-header .hgh-contact-label{display:inline!important;font-size:12px!important;font-weight:850!important;color:#193e64!important;white-space:nowrap!important}',
'#hvac-global-header .menu-toggle{display:flex!important;position:relative!important;align-items:center!important;justify-content:center!important;flex-direction:column!important;gap:5px!important;width:43px!important;min-width:43px!important;height:43px!important;padding:0!important;border:1px solid #cadeef!important;border-radius:14px!important;background:linear-gradient(145deg,#fff,#edf7ff)!important;box-shadow:0 5px 14px rgba(9,72,124,.09)!important;cursor:pointer!important;transform:none!important}',
'#hvac-global-header .menu-toggle span,#hvac-global-header .menu-toggle:not([aria-expanded=true]) span{display:block!important;position:static!important;opacity:1!important;width:19px!important;height:2px!important;background:#164b7a!important;border-radius:4px!important;transition:transform .2s,opacity .2s!important}',
'#hvac-global-header .menu-toggle[aria-expanded=true] span:first-child{transform:translateY(7px) rotate(45deg)!important}',
'#hvac-global-header .menu-toggle[aria-expanded=true] span:nth-child(2){opacity:0!important}',
'#hvac-global-header .menu-toggle[aria-expanded=true] span:last-child{transform:translateY(-7px) rotate(-45deg)!important}',
'#hvac-global-header .mobile-nav{display:none!important;position:absolute!important;top:100%!important;left:0!important;right:0!important;width:100%!important;margin:0!important;max-height:min(78dvh,720px)!important;overflow-y:auto!important;padding:12px max(18px,calc((100vw - 1200px)/2)) 18px!important;background:rgba(248,252,255,.99)!important;border:1px solid #d7e6f5!important;border-top:0!important;border-radius:0 0 20px 20px!important;box-shadow:0 20px 32px #153e6428!important;z-index:50!important}',
'#hvac-global-header .mobile-nav.open{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;column-gap:13px!important;row-gap:7px!important}',
'#hvac-global-header .mobile-nav a{display:block!important;border:1px solid #d9eaf8!important;border-radius:11px!important;padding:12px 14px!important;margin:0!important;background:#fff!important;text-decoration:none!important;color:#154a7b!important;font-size:13px!important;font-weight:750!important;line-height:1.35!important}',
'#hvac-global-header .mobile-nav a[aria-current="page"]{border-color:#7bb5e8!important;color:#0564be!important;background:#eaf5ff!important}',
'#hvac-global-header a:focus-visible,#hvac-global-header button:focus-visible{outline:3px solid #1389ed!important;outline-offset:3px!important}',
'@media(max-width:1110px){#hvac-global-header .hgh-row{grid-template-columns:1fr auto;gap:10px;min-height:74px}#hvac-global-header .desktop-nav{display:none!important}#hvac-global-header .head-actions{gap:10px}}',
'@media(max-width:580px){#hvac-global-header .hgh-row{width:calc(100% - 30px);min-height:69px}#hvac-global-header .brand img{width:42px!important;height:42px!important;flex-basis:42px!important}#hvac-global-header .hgh-wordmark{font-size:16px!important}#hvac-global-header .head-action img{width:33px!important;height:33px!important}#hvac-global-header .hgh-contact-label{display:none!important}#hvac-global-header .menu-toggle{width:42px!important;min-width:42px!important;height:42px!important}#hvac-global-header .mobile-nav.open{grid-template-columns:1fr!important}#hvac-global-header .mobile-nav{padding:12px 16px 18px!important}}',
'@media(min-width:581px) and (max-width:800px){#hvac-global-header .mobile-nav.open{grid-template-columns:repeat(2,minmax(0,1fr))!important}}',
'@media(prefers-reduced-motion:reduce){#hvac-global-header *,#hvac-global-header *:before,#hvac-global-header *:after{transition:none!important;animation:none!important}}'
].join('\n');

function routeFor(file) {
  const rel=path.relative('.',file).split(path.sep).join('/');
  return rel==='index.html'?'/':'/'+rel.slice(0,-10);
}
function currentSection(route) {
 if(route==='/')return 'home';
 if(route.startsWith('/services/'))return 'services';
 if(route.startsWith('/solutions/'))return 'solutions';
 if(route==='/how-it-works/')return 'process';
 if(route.startsWith('/locations/'))return 'areas';
 if(route==='/faqs/')return 'faqs';
 if(route.startsWith('/blog/'))return 'blog';
 if(route==='/our-work/')return 'work';
 if(route.startsWith('/branches/'))return 'branch';
 if(route==='/contact/')return 'contact';
 return '';
}
function item(item,active,mobile=false) {
 const selected=item[0]===active;
 const attrs=selected?' class="active" aria-current="page"':'';
 return '<a'+attrs+' href="'+item[2]+'">'+item[1]+(mobile?' <span aria-hidden="true">↗</span>':'')+'</a>';
}
function headerFor(html,route) {
 const active=currentSection(route);
 const booking=html.includes('id="booking"')?'#booking':(html.includes('id="service-request"')?'#service-request':'/contact/');
 const desktop=NAV.map(entry=>item(entry,active)).join('');
 const mobile='<a href="'+booking+'">Book A Service <span aria-hidden="true">↗</span></a>'+NAV.concat(EXTRA).map(entry=>item(entry,active,true)).join('');
 return '<header id="hvac-global-header" class="hgh-header" data-shared-header="cobalt-v1">'+
 '<div class="hgh-row">'+
 '<a class="brand" href="/" aria-label="HVAC Near me Home">'+
 '<img src="/assets/brand/hvac_brand_mark_no_tile.webp" alt="HVAC Near me logo" width="50" height="50" decoding="async">'+
 '<span class="hgh-wordmark">HVAC <span>Near me</span></span></a>'+
 '<nav class="desktop-nav" aria-label="Main Navigation">'+desktop+'</nav>'+
 '<div class="head-actions">'+
 '<a class="head-action" href="'+booking+'" aria-label="Contact or book HVAC Near me service">'+
 '<img src="/assets/brand/whatsapp_glyph_no_tile.webp" alt="" width="35" height="35" decoding="async">'+
 '<span class="hgh-contact-label">Contact / Booking</span></a>'+
 '<button class="menu-toggle" type="button" aria-controls="mobile-nav" aria-expanded="false" aria-label="Open menu" id="hvac-header-menu-toggle"><span></span><span></span><span></span></button>'+
 '</div></div><nav class="mobile-nav" id="mobile-nav" aria-label="Mobile Navigation">'+mobile+'</nav></header>';
}
const JS = '<script id="hvac-global-header-mobile-script">(()=>{'+
 'const menu=document.getElementById("hvac-header-menu-toggle"),nav=document.getElementById("mobile-nav");'+
 'if(!menu||!nav)return;'+
 'function close(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");menu.setAttribute("aria-label","Open menu");}'+
 'menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));menu.setAttribute("aria-label",open?"Close menu":"Open menu");nav.classList.toggle("open",open);});'+
 'nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));'+
 'document.addEventListener("keydown",e=>{if(e.key==="Escape")close();});'+
 '})();</script>';

export function withSharedSiteHeader(html,file) {
 const rel=path.relative('.',file).split(path.sep).join('/');
 // Do not modify the eight historical noindex redirects.
 if(/^branches\/sector-[a-h]\/index\.html$/.test(rel))return html;
 // Idempotent source + deployment transform: strip earlier shared assets first.
 html=html.replace(/<style id="hvac-global-header-styles">[\s\S]*?<\/style>/g,'');
 html=html.replace(/<script id="hvac-global-header-mobile-script">[\s\S]*?<\/script>/g,'');
 const match=/<header\b[^>]*>[\s\S]*?<\/header>/i.exec(html);
 if(!match)throw new Error('Expected site header in '+rel);
 const route=routeFor(file);
 const newHeader=headerFor(html,route);
 const prefix=html.slice(0,match.index);
 const suffix=html.slice(match.index+match[0].length);
 // Draft templates place the old header INSIDE the content .wrap.
 // Hoist it outside so all pages have the exact same full-width header.
 const wrap=/<div class="wrap">\s*$/i.exec(prefix);
 if(wrap){
   html=prefix.slice(0,wrap.index)+newHeader+'<div class="wrap">'+suffix;
 }else{
   html=prefix+newHeader+suffix;
 }
 if(!/<\/head>/i.test(html))throw new Error('Missing head in '+rel);
 html=html.replace(/<\/head>/i,'<style id="hvac-global-header-styles">'+CSS+'</style></head>');
 // Three approved pages already attach their own mobile button handlers.
 const legacyMenu=new Set(['index.html','services/index.html','services/ac-repair/index.html']);
 if(!legacyMenu.has(rel))html=html.replace(/<\/body>/i,JS+'</body>');
 return html;
}
