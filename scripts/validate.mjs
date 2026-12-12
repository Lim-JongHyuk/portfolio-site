import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { projectRoot, siteFiles } from './site-files.mjs';

export async function validate(root = projectRoot) {
  const all = await siteFiles(root);
  const pages = all.filter(file => file.endsWith('.html'));
  const errors = [];
  let references = 0;
  const decode = value => value.replaceAll('&amp;', '&').replaceAll('&quot;', '"');
  async function checkReference(file, value) {
    if (!value || /^(?:[a-z]+:|\/\/)/i.test(value)) return;
    references++;
    const [pathname, hash] = decode(value).split('#');
    const cleanPath = decodeURIComponent(pathname.split('?')[0]);
    let target = cleanPath.startsWith('/') ? path.join(root, cleanPath) : cleanPath ? path.resolve(path.dirname(file), cleanPath) : file;
    const relative = path.relative(root, target);
    if (relative.startsWith('..') || path.isAbsolute(relative)) { errors.push(`${file}: path escapes site: ${value}`); return; }
    try {
      if ((await stat(target)).isDirectory()) target = path.join(target, 'index.html');
      await stat(target);
      if (hash && target.endsWith('.html')) {
        const html = await readFile(target, 'utf8');
        if (!html.includes(`id="${decodeURIComponent(hash)}"`)) errors.push(`${file}: missing anchor ${value}`);
      }
    } catch { errors.push(`${path.relative(root, file)}: missing file ${value}`); }
  }
  for (const file of pages) {
    const html = await readFile(file, 'utf8');
    if (!/^<!doctype html>/i.test(html)) errors.push(`${file}: doctype missing`);
    if (!/<html lang="ko"/.test(html)) errors.push(`${file}: language missing`);
    if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${file}: title missing`);
    if (html.includes('/_next/') || html.includes('self.__next_f') || html.includes('data-nimg')) errors.push(`${file}: framework dependency remains`);
    if (/<script(?![^>]*\bsrc=)[^>]*>\s*\S/.test(html)) errors.push(`${file}: inline script remains`);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    if (new Set(ids).size !== ids.length) errors.push(`${file}: duplicate IDs`);
    for (const [, ref] of html.matchAll(/\b(?:href|src)="([^"]*)"/g)) await checkReference(file, ref);
  }
  for (const file of all.filter(file => file.endsWith('.css'))) {
    const css = await readFile(file, 'utf8');
    for (const [, ref] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) await checkReference(file, ref);
  }
  if (errors.length) throw new Error(errors.join('\n'));
  console.log(`PASS: ${pages.length} HTML pages, ${references} local references, ${all.length} publishable files. No framework runtime dependencies.`);
  return { pages: pages.length, references, files: all.length };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await validate(process.argv[2] ? path.resolve(process.argv[2]) : projectRoot);
}
