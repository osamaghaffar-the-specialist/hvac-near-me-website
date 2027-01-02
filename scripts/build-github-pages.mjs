import fs from 'node:fs';
import path from 'node:path';
import { withSharedSiteHeader } from './shared-site-header.mjs';

// Build a GitHub Pages project-path preview without changing approved source HTML.
const repoName = (process.env.GITHUB_REPOSITORY || 'osamaghaffar-the-specialist/hvac-near-me-website').split('/').at(-1);
const basePath = (process.env.PAGES_BASE_PATH ?? '/' + repoName).replace(/\/$/, '');
const out = '.pages-dist';
const skip = new Set(['.git', '.github', '.pages-dist', 'node_modules', 'archive', 'docs', 'scripts', 'data', 'source-archive', 'generated-preview', 'PAGE_LINK_IMAGES', 'content', 'site', 'dist']);
const extensions = new Set(['.html', '.css', '.js', '.webp', '.svg', '.png', '.jpg', '.jpeg', '.gif', '.ico', '.txt', '.xml', '.woff', '.woff2', '.webmanifest']);
fs.rmSync(out, {recursive: true, force: true});
fs.mkdirSync(out, {recursive: true});
let htmlCount = 0;
function rebase(value) {
  return value
    .replace(/\b(href|src|action|poster|data-src|data-href)=(['"])\/(?!\/)/gi, (_m, attr, q) => attr + '=' + q + basePath + '/')
    .replace(/\b(srcset)=(['"])([^'"]*)\2/gi, (_m, attr, q, value) => attr + '=' + q + value.replace(/(^|,\s*)\/(?!\/)/g, (_x, prefix) => prefix + basePath + '/') + q)
    .replace(/url\(\s*(['"]?)\/(?!\/)/gi, (_m, q) => 'url(' + q + basePath + '/');
}
function walk(dir = '.') {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const src = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!skip.has(entry.name)) walk(src);
      continue;
    }
    const ext = path.extname(entry.name).toLowerCase();
    if (!extensions.has(ext)) continue;
    const dest = path.join(out, src);
    fs.mkdirSync(path.dirname(dest), {recursive: true});
    if (ext === '.html' || ext === '.css') {
      let body = fs.readFileSync(src, 'utf8');
      if (ext === '.html') {
        // Single source of truth for header design. The approved source body is preserved.
        body = withSharedSiteHeader(body, src);
        htmlCount++;
      }
      body = rebase(body);
      if (ext === '.html') {
        if (process.env.PREVIEW_NOINDEX !== 'false') {
          // Only mutate the preview artifact. Preserve the locked HTML source as-is.
          // Remove any pre-existing robots meta, including index,follow with reversed attribute order.
          body = body.replace(/<meta\b(?=[^>]*\bname\s*=\s*['"]robots['"])[^>]*>/gi, '');
          body = body.replace(/<head\b[^>]*>/i, tag => tag + '\n<meta name="robots" content="noindex, follow">');
        }
      }
      fs.writeFileSync(dest, body);
    } else fs.copyFileSync(src, dest);
  }
}
walk();
fs.writeFileSync(path.join(out, '.nojekyll'), '');
if (!fs.existsSync(path.join(out, 'index.html'))) throw new Error('Homepage missing');
if (!fs.existsSync(path.join(out, 'services', 'ac-repair', 'index.html'))) throw new Error('Approved AC Repair page missing');
console.log('Built ' + htmlCount + ' HTML pages for GitHub Pages path ' + basePath + '/. Preview noindex=' + (process.env.PREVIEW_NOINDEX !== 'false'));
