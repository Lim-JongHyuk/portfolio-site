import { cp, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { isPublishablePath, projectRoot, publishEntries } from './site-files.mjs';
import { validate } from './validate.mjs';

await validate();
const output = path.join(projectRoot, 'dist');
// Only this exact generated output directory can be cleared.
if (path.dirname(output) !== projectRoot || path.basename(output) !== 'dist') throw new Error('Invalid build target');
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const entry of publishEntries) await cp(path.join(projectRoot, entry), path.join(output, entry), { recursive: true, filter: file => isPublishablePath(file) });
await validate(output);
console.log('Static website ready in dist/. Upload the contents of this folder.');
