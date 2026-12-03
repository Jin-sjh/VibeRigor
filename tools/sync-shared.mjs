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
// Shared protocols each module needs when installed on its own.
const shared = {
  'setup-engineering-skills': ['project-contract.md', 'engine.md', 'installation.md'],
  'repo-rule-system': ['project-contract.md'],
};
for (const [module, names] of Object.entries(shared)) {
  for (const name of names) {
    copies.push([`skills/viberigor/references/${name}`, `skills/${module}/references/${name}`]);
  }
  copies.push(['skills/viberigor/assets/manifest-template.json', `skills/${module}/assets/manifest-template.json`]);
}
for (const module of ['viberigor', ...Object.keys(shared)]) {
  copies.push(['LICENSE', `skills/${module}/LICENSE`]);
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
