#!/usr/bin/env node
// Create a sitemap only for indexable pages after a real HTTPS domain is configured.
import fs from 'node:fs';
import path from 'node:path';
const base=(process.env.SITE_URL||'').replace(/\/$/,'');
if(!/^https:\/\/[^\/]+\.[^\/]+$/.test(base)||/github\.com|localhost|example\.com/.test(base)){
  console.error('Set verified SITE_URL=https://your-real-domain.com before generating a sitemap.');process.exit(2);
}
const root=process.cwd();
const skip=new Set(['.git','node_modules','assets','archive','docs','scripts','.github','PAGE_LINK_IMAGES']);
const files=[];
function scan(dir){
  for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
    if(entry.isDirectory()){if(!skip.has(entry.name))scan(path.join(dir,entry.name));continue;}
    if(entry.name!=='index.html')continue;
    const file=path.join(dir,entry.name);const html=fs.readFileSync(file,'utf8');
    const match=html.match(/<meta[^>]+name=["']robots["'][^>]*>/i);
    if(match&&/noindex/i.test(match[0]))continue;
    let rel=path.relative(root,path.dirname(file)).split(path.sep).join('/');
    const url=rel?'/'+rel+'/':'/';
    if(rel.startsWith('generated-preview/')||rel.startsWith('dist/'))continue;
    files.push(base+url);
  }
}
scan(root);
files.sort();
const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+files.map(url=>'  <url><loc>'+url.replace(/&/g,'&amp;')+'</loc></url>').join('\n')+'\n</urlset>\n';
fs.writeFileSync('sitemap.xml',xml);
fs.writeFileSync('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+base+'/sitemap.xml\n');
console.log('Sitemap created for '+files.length+' indexable HTML pages. Drafts with noindex are excluded.');
