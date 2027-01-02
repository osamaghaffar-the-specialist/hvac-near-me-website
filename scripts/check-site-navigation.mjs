import fs from 'node:fs';
import path from 'node:path';

/* Verify the deployed GitHub Pages artifact, not just original source HTML. */
const ROOT='.pages-dist',BASE='/hvac-near-me-website/';
const requiredNavigation=['/','/services/','/solutions/','/how-it-works/','/locations/lahore/bahria-town/','/faqs/'];
const requiredDetailRoutes=[
 '/services/ac-repair/','/services/fridge-freezer-repair/','/services/geyser-water-heating/',
 '/services/room-heating/','/services/air-cooler-water-dispenser/','/services/ventilation-ducting/',
 '/services/commercial-hvac/','/services/commercial-refrigeration/','/services/hvac-installation-maintenance/'
];
const problems=[],pages=new Map(),links=new Map(),incoming=new Map();
const htmlFiles=[];
function walk(dir=ROOT){
 for(const ent of fs.readdirSync(dir,{withFileTypes:true})){
  const loc=path.join(dir,ent.name);
  if(ent.isDirectory())walk(loc);
  else if(ent.name==='index.html')htmlFiles.push(loc);
 }
}
walk();
const routeFromFile=file=>{
 const rel=path.relative(ROOT,file).split(path.sep).join('/');
 return rel==='index.html'?'/':'/'+rel.slice(0,-10);
};
const normalRoute=pathname=>{
 let part=path.posix.normalize(pathname);
 if(part.endsWith('/index.html'))part=part.slice(0,-10);
 if(part==='/index.html')part='/';
 if(!part.endsWith('/')&&!path.posix.extname(part))part+='/';
 return part;
};
const ownBase=p=>BASE+(p==='/'?'':p.replace(/^\//,''));
const navPattern=/<nav\b[^>]*(?:class="desktop-nav"|class="navlinks"|class="links"|class="nav")[^>]*>[\s\S]*?<\/nav>/i;
const retired=r=>/^\/branches\/sector-[a-h]\/$/.test(r);
for(const file of htmlFiles){
 const route=routeFromFile(file),html=fs.readFileSync(file,'utf8');
 pages.set(route,html);
 if(!retired(route)){
  const nav=html.match(navPattern)?.[0];
  if(!nav)problems.push(route+': missing primary navigation');
  else for(const wanted of requiredNavigation){
   const expected='href="'+ownBase(wanted)+'"';
   if(!nav.includes(expected))problems.push(route+': nav lacks '+wanted);
  }
 }
}
for(const [route,html] of pages){
 if(retired(route))continue;
 incoming.set(route,0);
}
let hrefs=0,fragmentLinks=0,brokenFragments=0,brokenRoutes=0;
for(const [route,html] of pages){
 if(retired(route))continue;
 const idset=new Set([...html.matchAll(/\bid\s*=\s*(["'])(.*?)\1/gi)].map(m=>m[2]));
 const outbound=new Set();
 const hrefMatches=[...html.matchAll(/<a\b[^>]*\bhref\s*=\s*(["'])(.*?)\1/gi)];
 for(const match of hrefMatches){
  hrefs++;const href=match[2].replace(/&amp;/g,'&').trim();
  if(!href||href==='#'||/^javascript:/i.test(href)){problems.push(route+': inert link '+JSON.stringify(href));continue}
  if(/^(https?:\/\/|\/\/|mailto:|tel:|sms:)/i.test(href))continue;
  const hash=href.indexOf('#');
  const query=href.indexOf('?');
  let end=href.length;if(hash>=0)end=Math.min(end,hash);if(query>=0)end=Math.min(end,query);
  const hrefPath=href.slice(0,end),frag=hash>=0?href.slice(hash+1).split('?')[0]:'';
  if(!hrefPath){
   fragmentLinks++;if(frag&&!idset.has(frag)){problems.push(route+': missing #'+frag);brokenFragments++}
   continue;
  }
  let targetPath;
  if(hrefPath.startsWith(BASE))targetPath='/'+hrefPath.slice(BASE.length);
  else if(hrefPath.startsWith('/')){problems.push(route+': URL not rebased: '+href);continue}
  else{
   const currentDir=route;
   targetPath=path.posix.join(currentDir,hrefPath);
  }
  const destination=normalRoute(targetPath);
  if(pages.has(destination)){
   if(!retired(destination))outbound.add(destination);
   if(frag){const targetIDs=new Set([...pages.get(destination).matchAll(/\bid\s*=\s*(["'])(.*?)\1/gi)].map(x=>x[2]));if(!targetIDs.has(frag)){problems.push(route+': missing target '+destination+'#'+frag);brokenFragments++}}
  }else if(path.posix.extname(targetPath)){
   const target=path.join(ROOT,targetPath.replace(/^\//,''));
   if(!fs.existsSync(target)){problems.push(route+': broken file link '+href);brokenRoutes++}
  }else{problems.push(route+': broken page link '+href);brokenRoutes++}
 }
 links.set(route,outbound);
}
for(const [route,outbound] of links)for(const dest of outbound)if(incoming.has(dest))incoming.set(dest,incoming.get(dest)+1);
const orphan=[...incoming].filter(([route,n])=>route!=='/'&&n===0).map(([route])=>route);
for(const p of orphan)problems.push('No inbound HTML page links to '+p);
const main=pages.get('/')||'',services=pages.get('/services/')||'';
for(const route of requiredDetailRoutes){
 const expected=ownBase(route);
 if(!main.includes('href="'+expected+'"'))problems.push('Homepage missing dedicated service link '+route);
 if(!services.includes('href="'+expected+'"'))problems.push('Service overview missing dedicated service link '+route);
}
for(const route of ['/blog/ac-not-cooling-causes/','/blog/gas-geyser-not-heating/','/blog/commercial-ac-maintenance-plan/']){
 if(!main.includes('href="'+ownBase(route)+'"'))problems.push('Homepage blog card missing link '+route);
}
for(const sector of 'abcdefgh'){
 const expected='/locations/lahore/bahria-town/sector-'+sector+'/';
 if(!main.includes('href="'+ownBase(expected)+'"'))problems.push('Homepage sector chip missing '+expected);
}
const report={htmlPages:htmlFiles.length,activePages:incoming.size,retiredRedirects:htmlFiles.length-incoming.size,primaryNavPages:[...pages.keys()].filter(x=>!retired(x)).length,linksAudited:hrefs,fragmentLinks,brokenFragments,brokenRoutes,orphanPages:orphan.length,failedChecks:problems.length,examples:problems.slice(0,45)};
console.log(JSON.stringify(report,null,2));
if(problems.length)process.exitCode=1;
