import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import puppeteer from 'puppeteer-core';

const ROOT=path.resolve('.pages-dist'),BASE='/hvac-near-me-website/';
const issues=[];
const targets=['/','/services/','/solutions/','/how-it-works/','/locations/lahore/bahria-town/','/faqs/','/blog/','/branches/iqbal-block/','/contact/','/services/ac-repair/'];
const mime={'.html':'text/html','.css':'text/css','.js':'application/javascript','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{
  let pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if(!pathname.startsWith(BASE)){res.writeHead(404);res.end('invalid base');return;}
  pathname=pathname.slice(BASE.length);
  let real=path.resolve(ROOT,pathname);
  if(!real.startsWith(ROOT)){res.writeHead(403);res.end();return;}
  try{
   if(fs.statSync(real).isDirectory())real=path.join(real,'index.html');
   res.writeHead(200,{'content-type':mime[path.extname(real)]||'application/octet-stream','cache-control':'no-store'});
   fs.createReadStream(real).pipe(res);
  }catch{res.writeHead(404);res.end('missing '+pathname)}
});
const listen=()=>new Promise(resolve=>server.listen(0,'127.0.0.1',()=>resolve(server.address().port)));
function roundRect(r){return {x:Math.round(r.x),y:Math.round(r.y),width:Math.round(r.width),height:Math.round(r.height)}}
function headerInfo(){
 const el=document.getElementById('hvac-global-header'),nav=el?.querySelector('.desktop-nav'),brand=el?.querySelector('.brand'),actions=el?.querySelector('.head-actions'),logo=el?.querySelector('.brand img'),wa=el?.querySelector('.head-action img');
 if(!el)return null;
 const rect=x=>{if(!x)return null;const r=x.getBoundingClientRect();return {x:Math.round(r.x),y:Math.round(r.y),width:Math.round(r.width),height:Math.round(r.height)}};
 return {header:rect(el),brand:rect(brand),nav:rect(nav),actions:rect(actions),
  navDisplay:nav?getComputedStyle(nav).display:null,
  sticky:getComputedStyle(el).position,
  logoLoaded:logo?.complete&&logo?.naturalWidth>0,
  whatsappLoaded:wa?.complete&&wa?.naturalWidth>0,
  activeLink:nav?.querySelector('[aria-current="page"]')?.getAttribute('href')||null,
  hasMobileButton:!!el.querySelector('.menu-toggle'),
  bg:getComputedStyle(el).backgroundColor,
  border:getComputedStyle(el).borderBottomWidth,
  sourceVersion:el.dataset.sharedHeader};
}
function compare(base,other,route,width){
 for(const key of ['header','brand','nav','actions']){
  if(!base[key]||!other[key]){issues.push(route+' missing element '+key+' at '+width+'px');continue;}
  for(const attr of ['x','y','width','height']){
   if(Math.abs(base[key][attr]-other[key][attr])>2)issues.push(route+' header mismatch '+key+'.'+attr+' at '+width+'px: '+other[key][attr]+' vs '+base[key][attr]);
  }
 }
 for(const key of ['navDisplay','sticky','bg','border','sourceVersion']){
  if(base[key]!==other[key])issues.push(route+' header style mismatch '+key+' at '+width+'px: '+other[key]+' vs '+base[key]);
 }
}
const screenshotRoutes=new Set(['/','/services/','/solutions/','/how-it-works/','/faqs/','/locations/lahore/bahria-town/']);
let chrome,port,checked=0,mobileMenus=0;
try{
 port=await listen();
 const binary=process.env.CHROME_BIN||['/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium'].find(x=>fs.existsSync(x));
 if(!binary)throw Error('Chrome binary missing on CI runner');
 chrome=await puppeteer.launch({headless:true,executablePath:binary,args:['--no-sandbox','--disable-dev-shm-usage']});
 fs.mkdirSync('.header-qa',{recursive:true});
 const files=[];
 function walk(dir=ROOT){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const f=path.join(dir,e.name);if(e.isDirectory())walk(f);else if(e.name==='index.html'&&!/^branches\/sector-[a-h]\/index\.html$/.test(path.relative(ROOT,f).split(path.sep).join('/')))files.push('/'+path.relative(ROOT,f).split(path.sep).join('/').replace(/(^index\.html$|index\.html$)/g,''))}}
 walk();
 // Compare actual desktop computed layout across all 101 active pages.
 const page=await chrome.newPage();
 await page.setViewport({width:1440,height:900,deviceScaleFactor:1});
 let baseline;
 for(const route of files){
  await page.goto('http://127.0.0.1:'+port+BASE+route.slice(1),{waitUntil:'domcontentloaded',timeout:30000});
  await page.evaluate(()=>Promise.all([...document.querySelectorAll('#hvac-global-header img')].map(i=>i.decode().catch(()=>{}))));
  const info=await page.evaluate(headerInfo);
  if(!info){issues.push('No shared header: '+route);continue;}
  if(!info.logoLoaded||!info.whatsappLoaded)issues.push('Header image missing '+route);
  if(info.navDisplay!=='flex')issues.push('Desktop nav hidden '+route);
  if(info.sticky!=='sticky')issues.push('Header not sticky '+route);
  if(route==='/')baseline=info;
  if(baseline&&route!=='/')compare(baseline,info,route,1440);
  if(screenshotRoutes.has(route)){await (await page.$('#hvac-global-header')).screenshot({path:'.header-qa/desktop-'+(route==='/'?'home':route.split('/').filter(Boolean).join('-'))+'.png'});}
  checked++;
 }
 await page.close();
 // Repeat key pages at a true small mobile viewport and test menu interaction.
 const mob=await chrome.newPage();await mob.setViewport({width:390,height:844,deviceScaleFactor:1,hasTouch:true,isMobile:true});
 let baselineMobile;
 for(const route of targets){
  await mob.goto('http://127.0.0.1:'+port+BASE+route.slice(1),{waitUntil:'domcontentloaded',timeout:30000});
  await mob.evaluate(()=>Promise.all([...document.querySelectorAll('#hvac-global-header img')].map(i=>i.decode().catch(()=>{}))));
  const info=await mob.evaluate(headerInfo);
  if(!info){issues.push('No mobile header: '+route);continue;}
  if(!baselineMobile)baselineMobile=info;else compare(baselineMobile,info,route,390);
  if(info.navDisplay!=='none')issues.push('Desktop menu visible on mobile '+route);
  if(screenshotRoutes.has(route)){await (await mob.$('#hvac-global-header')).screenshot({path:'.header-qa/mobile-'+(route==='/'?'home':route.split('/').filter(Boolean).join('-'))+'.png'});}
  const btn=await mob.$('#hvac-header-menu-toggle');if(!btn){issues.push('No mobile toggle '+route);continue}
  await btn.click();
  const expanded=await mob.evaluate(()=>({isOpen:document.getElementById('hvac-header-menu-toggle')?.getAttribute('aria-expanded'),display:getComputedStyle(document.getElementById('mobile-nav')).display}));
  if(expanded.isOpen!=='true'||expanded.display==='none')issues.push('Mobile menu fails to open on '+route+': '+JSON.stringify(expanded));
  else mobileMenus++;
  await btn.click();
 }
 await mob.close();
} catch(err){issues.push(String(err?.stack||err))}
finally {if(chrome)await chrome.close();await new Promise(resolve=>server.close(resolve));}
console.log(JSON.stringify({renderedDesktopPages:checked,desktopViewport:1440,mobileViewport:390,mobileMenusTested:mobileMenus,visualReference:'Homepage',checksFailed:issues.length,failures:issues.slice(0,35)},null,2));
if(issues.length)process.exitCode=1;
