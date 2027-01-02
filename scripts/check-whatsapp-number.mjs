import fs from 'node:fs';
import path from 'node:path';

const root = '.pages-dist';
const whatsapp = '923324218325';
const pages = [];
function scan(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) scan(file);
    else if (entry.name === 'index.html') pages.push(file);
  }
}
scan(root);
let forms = 0;
const problems = [];
for (const file of pages) {
  const html = fs.readFileSync(file, 'utf8');
  const relative = path.relative(root, file).replaceAll(path.sep, '/');
  if (!/<form\b/i.test(html)) continue;
  forms++;
  if (!html.includes(whatsapp)) problems.push(relative + ': missing official WhatsApp number');
  if (!html.includes('https://wa.me/')) problems.push(relative + ': missing WhatsApp click-to-chat destination');
  if (/const WHATSAPP_NUMBER\s*=\s*['"]["']\s*;/.test(html)) problems.push(relative + ': blank WhatsApp configuration');
  if (/business WhatsApp number not set|business WhatsApp number is not configured|Live WhatsApp number is not configured yet/i.test(html)) problems.push(relative + ': old disconnected WhatsApp copy');
  if (!/encodeURIComponent\(\s*(?:msg|message)\s*\)/.test(html)) problems.push(relative + ': prefilled request not encoded');
}
if (pages.length !== 109) problems.push('Expected 109 HTML files; found ' + pages.length);
if (forms !== 99) problems.push('Expected 99 booking forms; found ' + forms);
console.log(JSON.stringify({ htmlPages: pages.length, formsChecked: forms, whatsappNumber: whatsapp, errors: problems.length, problems: problems.slice(0, 15) }, null, 2));
if (problems.length) process.exitCode = 1;
