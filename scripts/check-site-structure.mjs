import fs from 'node:fs';
import path from 'node:path';

const root='.pages-dist';
const base='/hvac-near-me-website/';
const indexFiles=[];
function walk(dir){
 for(const e of fs.readdirSync(dir,{withFileTypes:true})){
  const name=path.join(dir,e.name);
  if(e.isDirectory()) walk(name);
  else if(e.name==='index.html') indexFiles.push(name);
 }
}
if(!fs.existsSync(root))throw new Error('Missing built .pages-dist');
walk(root);
const failures=[];
function verify(cond,msg){if(!cond)failures.push(msg)}
verify(indexFiles.length===109,'Expected 109 HTML files, found '+indexFiles.length);
const required=['index.html','services/index.html','services/ac-repair/index.html','branches/index.html','branches/iqbal-block/index.html','locations/lahore/bahria-town/index.html'];
for(const rel of required)verify(fs.existsSync(path.join(root,rel)),rel+' missing');
let titles=0,descriptions=0,noindexes=0;
for(const file of indexFiles){
 const relative=path.relative(root,file).split(path.sep).join('/');
 const s=fs.readFileSync(file,'utf8');
 const retired=/^branches\/sector-[a-h]\/index\.html$/.test(relative);
 if(/<title>[^<]+<\/title>/i.test(s))titles++;else failures.push(relative+' missing title');
 if(/<meta\b[^>]*name=["']robots["'][^>]*content=["']noindex/i.test(s)||/<meta\b[^>]*content=["']noindex[^"']*["'][^>]*name=["']robots["']/i.test(s))noindexes++;else failures.push(relative+' is indexable in preview');
 if(!retired){if(/<meta\b[^>]*name=["']description["'][^>]*content=["'][^"']+/i.test(s)||/<meta\b[^>]*content=["'][^"']+["'][^>]*name=["']description["']/i.test(s))descriptions++;else failures.push(relative+' missing meta description');}
 if(!retired && /physical shop in sector [a-h]|shops across the eight sectors|the sector's reported physical shop/i.test(s))failures.push(relative+' contains obsolete sector-shop claim');
 if(retired && !s.includes('../iqbal-block/'))failures.push(relative+' missing redirect to main branch');
 const refs=[...s.matchAll(/(?:href|src|action|poster)=["'](\/hvac-near-me-website\/[^"']*)["']/gi)];
 for(const match of refs){
  const loc=match[1].split(/[?#]/)[0];
  let rel=loc.slice(base.length);
  try{rel=decodeURIComponent(rel)}catch{}
  if(rel.includes('..'))continue;
  const target=path.join(root,rel);
  if(!(fs.existsSync(target)&& (fs.statSync(target).isFile()||fs.existsSync(path.join(target,'index.html'))))){
   failures.push(relative+' -> broken '+loc);
  }
 }
}
console.log(JSON.stringify({htmlFiles:indexFiles.length,activePages:indexFiles.length-8,legacyRedirects:8,physicalBranches:1,titles,noindexPreview:noindexes,descriptionsOnActive:descriptions,failedChecks:failures.length,examples:failures.slice(0,14)},null,2));
if(failures.length)process.exitCode=1;
