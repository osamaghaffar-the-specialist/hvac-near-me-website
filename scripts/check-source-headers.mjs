import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ignored=new Set(['.git','.github','node_modules','.pages-dist','docs','scripts','archive','source-archive','data','dist','site','content','generated-preview','PAGE_LINK_IMAGES']);
const files=[],problems=[];
function walk(dir='.'){
  for(const f of fs.readdirSync(dir,{withFileTypes:true})){
    const p=path.join(dir,f.name);
    if(f.isDirectory()){if(!ignored.has(f.name))walk(p);continue;}
    if(f.name==='index.html')files.push(p);
  }
}
walk();
const hash=x=>crypto.createHash('sha256').update(x).digest('hex');
const hashes=new Map();
let active=0;
for(const file of files) {
  const rel=path.relative('.',file).split(path.sep).join('/');
  if(/^branches\/sector-[a-h]\/index\.html$/.test(rel))continue;
  active++;
  const html=fs.readFileSync(file,'utf8');
  const header=html.match(/<header\b[^>]*>[\s\S]*?<\/header>/i)?.[0]||'';
  const sharedStyle=html.match(/<style id="hvac-global-header-styles">([\s\S]*?)<\/style>/i)?.[1]||'';
  if(!header.includes('data-shared-header="cobalt-v1"')||!header.includes('id="hvac-global-header"'))problems.push(rel+': stale original header');
  if((html.match(/id="hvac-global-header"/g)||[]).length!==1)problems.push(rel+': duplicate/missing shared header');
  if((html.match(/id="hvac-global-header-styles"/g)||[]).length!==1)problems.push(rel+': duplicate/missing header CSS');
  if(!sharedStyle)problems.push(rel+': empty shared style');
  hashes.set(rel,hash(sharedStyle));
  if(!header.includes('class="desktop-nav"')||!header.includes('class="mobile-nav" id="mobile-nav"'))problems.push(rel+': incomplete navigation');
  if(!header.includes('class="hgh-wordmark"'))problems.push(rel+': brand wordmark missing');
}
const uniques=new Set(hashes.values());
if(uniques.size!==1)problems.push('Header CSS differs between original HTML source files');
if(active!==101||files.length!==109)problems.push('Unexpected page count, active '+active+', HTML '+files.length);
console.log(JSON.stringify({totalHTML:files.length,activeSources:active,matchingSourceHeaderCSS:hashes.size,uniqueCSSVariants:uniques.size,issues:problems.length,examples:problems.slice(0,20)},null,2));
if(problems.length)process.exitCode=1;
