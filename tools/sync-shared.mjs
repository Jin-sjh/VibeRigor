// Release standalone skill packages without broken cross-skill file links.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
if (process.argv.slice(2).some(arg => arg !== '--check')) {
  throw new Error('Usage: node tools/sync-shared.mjs [--check]');
}
const copies = [];
for (const module of ['setup-engineering-skills', 'repo-rule-system']) {
  for (const name of ['project-contract.md', 'agent-adapters.md', 'artifact-paths.md', 'engine.md', 'installation.md']) {
    copies.push([`viberigor/references/${name}`, `${module}/references/${name}`]);
  }
}
for (const module of ['viberigor', 'setup-engineering-skills', 'repo-rule-system']) {
  copies.push(['LICENSE', `${module}/LICENSE`]);
  copies.push(['external-versions.json', `${module}/assets/external-versions.json`]);
  copies.push(['viberigor/assets/manifest-template.json', `${module}/assets/manifest-template.json`]);
}
let differences = 0;
for (const [source, target] of copies) {
  if (source === target) continue;
  const content = readFileSync(resolve(root, source));
  const path = resolve(root, target);
  if (existsSync(path) && readFileSync(path).equals(content)) continue;
  differences++;
  if (!check) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  }
  console.log(`${check ? 'OUT OF SYNC' : 'SYNC'} ${target}`);
}
if (check && differences) process.exitCode = 1;
else console.log(check ? 'Shared package resources are in sync.' : 'Shared package resources synchronized.');
