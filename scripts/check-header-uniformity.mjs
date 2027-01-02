import fs from 'node:fs';
import path from 'node:path';

const root='.pages-dist',base='/hvac-near-me-website/';
const wanted=['/','/services/','/solutions/','/how-it-works/','/locations/lahore/bahria-town/','/faqs/'];
const expected=route=>{
 if(route==='/')return '/';
 if(route.startsWith('/services/'))return '/services/';
 if(route.startsWith('/solutions/'))return '/solutions/';
 if(route==='/how-it-works/')return '/how-it-works/';
 if(route.startsWith('/locations/'))return '/locations/lahore/bahria-town/';
 if(route==='/faqs/')return '/faqs/';
 return null;
};
const files=[],issues=[];
function crawl(dir=root){
 for(const f of fs.readdirSync(dir,{withFileTypes:true})){
  const loc=path.join(dir,f.name);
  if(f.isDirectory())crawl(loc);else if(f.name==='index.html')files.push(loc);
 }
}
crawl();
let active=0,uniform=0,menuScripts=0;
for(const file of files){
 const rel=path.relative(root,file).split(path.sep).join('/');
 if(/^branches\/sector-[a-h]\/index\.html$/.test(rel))continue;
 active++;
 const route=rel==='index.html'?'/':'/'+rel.slice(0,-10);
 const html=fs.readFileSync(file,'utf8');
 const firstHeader=html.match(/<header\b[^>]*>[\s\S]*?<\/header>/i)?.[0]||'';
 const siteHeaderCount=(html.match(/<header\b[^>]*id="hvac-global-header"/gi)||[]).length;
 if(siteHeaderCount!==1)issues.push(route+': expected exactly one SITE header, got '+siteHeaderCount);
 if(!firstHeader.includes('id="hvac-global-header"')||!firstHeader.includes('data-shared-header="cobalt-v1"'))issues.push(route+': shared component not rendered');
 if(!html.includes('id="hvac-global-header-styles"'))issues.push(route+': CSS not loaded');
 if(!firstHeader.includes('class="desktop-nav"'))issues.push(route+': glass navigation missing');
 if(!firstHeader.includes('class="mobile-nav" id="mobile-nav"'))issues.push(route+': mobile menu missing');
 if(!firstHeader.includes('id="hvac-header-menu-toggle"'))issues.push(route+': menu toggle missing');
 if(!firstHeader.includes('class="hgh-contact-label">Contact / Booking'))issues.push(route+': booking header CTA missing');
 if(!firstHeader.includes(base+'assets/brand/hvac_brand_mark_no_tile.webp'))issues.push(route+': logo missing / broken project URL');
 if(!firstHeader.includes(base+'assets/brand/whatsapp_glyph_no_tile.webp'))issues.push(route+': WhatsApp icon missing');
 for(const item of wanted){const uri=base+(item==='/'?'':item.slice(1));if(!firstHeader.includes('href="'+uri+'"'))issues.push(route+': missing header link '+item)}
 const nav=firstHeader.match(/<nav class="desktop-nav"[\s\S]*?<\/nav>/)?.[0]||'';
 const activePage=nav.match(/<a\b[^>]*aria-current="page"[^>]*href="([^"]+)"/);
 // nav link uses class=active before aria-current then href on active tabs.
 const activeLinks=[...nav.matchAll(/<a\b[^>]*aria-current="page"[^>]*>/g)].map(x=>x[0]);
 const should=expected(route);
 if(should===null && activeLinks.length!==0)issues.push(route+': unexpected active main-tab');
 if(should!==null && activeLinks.length!==1)issues.push(route+': expected one active main-tab');
 if(should!==null && activeLinks.length===1 && !activeLinks[0].includes('href="'+base+(should==='/'?'':should.slice(1))+'"'))issues.push(route+': wrong active main-tab');
 const legacy=['index.html','services/index.html','services/ac-repair/index.html'].includes(rel);
 if(!legacy){if(!html.includes('id="hvac-global-header-mobile-script"'))issues.push(route+': missing mobile toggle script');else menuScripts++;}
 if(/<div class="wrap">\s*<header\b/.test(html))issues.push(route+': header still constrained inside content wrapper');
 uniform++;
}
if(files.length!==109||active!==101)issues.push('Unexpected page count: html '+files.length+', active '+active);
console.log(JSON.stringify({htmlFiles:files.length,activePages:active,sharedHeaderInstances:uniform,menuHandlersAddedToDraftPages:menuScripts,visualVariant:'cobalt-v1',brokenHeaderChecks:issues.length,examples:issues.slice(0,35)},null,2));
if(issues.length)process.exitCode=1;
