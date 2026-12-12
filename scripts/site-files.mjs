import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const publishEntries = ['index.html', '404.html', 'about', 'services', 'project', 'graphic', 'article', 'assets'];
export async function listFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const children = await Promise.all(entries.map(entry => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? listFiles(file) : [file];
  }));
  return children.flat();
}
export async function siteFiles(root = projectRoot) {
  const groups = await Promise.all(publishEntries.map(async entry => {
    const target = path.join(root, entry);
    return (await stat(target)).isDirectory() ? listFiles(target) : [target];
  }));
  return groups.flat();
}
