import fs from 'node:fs';
import path from 'node:path';
import { withSharedSiteHeader } from './shared-site-header.mjs';

// Makes all repository-source HTML match what GitHub Pages actually publishes.
// Re-runnable, safe for approved page bodies; only header and its own assets change.
const skip=new Set(['.git','.github','.pages-dist','node_modules','archive','docs','scripts','data','source-archive','generated-preview','PAGE_LINK_IMAGES','content','site','dist']);
const changed=[],unchanged=[];
function walk(dir='.'){
  for(const ent of fs.readdirSync(dir,{withFileTypes:true})){
    const file=path.join(dir,ent.name);
    if(ent.isDirectory()){if(!skip.has(ent.name))walk(file);continue;}
    if(ent.name!=='index.html')continue;
    const old=fs.readFileSync(file,'utf8');
    const next=withSharedSiteHeader(old,file);
    if(next!==old){fs.writeFileSync(file,next);changed.push(file);}else unchanged.push(file);
  }
}
walk();
if(changed.length+unchanged.length!==109)throw Error('Unexpected HTML inventory, expected 109 but saw '+(changed.length+unchanged.length));
console.log(JSON.stringify({updated:changed.length,unchanged:unchanged.length,total:changed.length+unchanged.length,changedPaths:changed},null,2));
