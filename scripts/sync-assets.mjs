#!/usr/bin/env node
// Exports images listed in design/figma/assets.json from Figma into assets/figma/.
//   FIGMA_TOKEN=<token with file_content:read> npm run sync:assets
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const token = process.env.FIGMA_TOKEN;
if (!token) {
  console.error('Set FIGMA_TOKEN (Figma personal access token, scope file_content:read).');
  process.exit(1);
}
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { assets } = JSON.parse(readFileSync(path.join(root, 'design/figma/assets.json'), 'utf8'));

// Group by file + format + scale so each group is one images API call.
const groups = new Map();
for (const a of assets) {
  const k = `${a.fileKey}|${a.format}|${a.scale ?? 1}`;
  groups.set(k, [...(groups.get(k) ?? []), a]);
}
for (const [k, list] of groups) {
  const [fileKey, format, scale] = k.split('|');
  const ids = list.map((a) => a.nodeId).join(',');
  const res = await fetch(`https://api.figma.com/v1/images/${fileKey}?ids=${ids}&format=${format}&scale=${scale}`, {
    headers: { 'X-Figma-Token': token },
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  const { images } = await res.json();
  for (const a of list) {
    const url = images[a.nodeId];
    if (!url) throw new Error(`No render for ${a.name} (${a.nodeId})`);
    const out = path.join(root, 'assets/figma', `${a.name}.${format}`);
    mkdirSync(path.dirname(out), { recursive: true });
    writeFileSync(out, Buffer.from(await (await fetch(url)).arrayBuffer()));
    console.log(`Wrote ${path.relative(root, out)}`);
  }
}
