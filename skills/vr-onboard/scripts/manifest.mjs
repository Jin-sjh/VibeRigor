#!/usr/bin/env node
// Record and verify sha256 hashes of managed files in .viberigor/manifest.json.
// Content is normalized to LF before hashing so a CRLF checkout does not look like a user edit.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const USAGE = `Usage (run from the project root):
  node manifest.mjs hash <key>...     print the hash of each key
  node manifest.mjs record <key>...   write the current hash of each key into the manifest
  node manifest.mjs forget <key>...   remove keys from the manifest
  node manifest.mjs verify            compare every recorded key with the file on disk

A key is a project-relative path. "<entry file>#viberigor" means only the managed
block of that file: the lines between the viberigor:begin and viberigor:end markers.
Set VIBERIGOR_MANIFEST to use a manifest path other than .viberigor/manifest.json.`;

const manifestPath = resolve(process.env.VIBERIGOR_MANIFEST ?? '.viberigor/manifest.json');
const BLOCK = '#viberigor';

function content(key) {
  const file = key.endsWith(BLOCK) ? key.slice(0, -BLOCK.length) : key;
  if (!existsSync(file)) return null;
  const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  if (!key.endsWith(BLOCK)) return text;
  const lines = text.split('\n');
  const begin = lines.findIndex(line => line.includes('viberigor:begin'));
  const end = lines.findIndex(line => line.includes('viberigor:end'));
  if (begin === -1 || end <= begin) throw new Error(`${file}: managed block markers not found or out of order`);
  return lines.slice(begin + 1, end).join('\n') + '\n';
}

const hash = key => {
  const text = content(key);
  return text === null ? null : `sha256:${createHash('sha256').update(text, 'utf8').digest('hex')}`;
};

function loadManifest() {
  if (!existsSync(manifestPath)) throw new Error(`${manifestPath} not found; create it from the manifest template first`);
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  manifest.files ??= {};
  return manifest;
}

const saveManifest = manifest => writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n');

const [command, ...keys] = process.argv.slice(2);
try {
  if (command === 'hash' && keys.length) {
    for (const key of keys) console.log(`${hash(key) ?? 'MISSING'}  ${key}`);
  } else if (command === 'record' && keys.length) {
    const manifest = loadManifest();
    for (const key of keys) {
      const value = hash(key);
      if (value === null) throw new Error(`${key}: file not found`);
      manifest.files[key] = value;
      console.log(`recorded  ${key}`);
    }
    saveManifest(manifest);
  } else if (command === 'forget' && keys.length) {
    const manifest = loadManifest();
    for (const key of keys) delete manifest.files[key];
    saveManifest(manifest);
  } else if (command === 'verify') {
    const { files } = loadManifest();
    let problems = 0;
    for (const [key, recorded] of Object.entries(files)) {
      const current = hash(key);
      const state = current === null ? 'MISSING' : current === recorded ? 'ok' : 'CHANGED';
      if (state !== 'ok') problems++;
      console.log(`${state.padEnd(8)}${key}`);
    }
    console.log(problems ? `${problems} file(s) differ from the manifest.` : 'All managed files match the manifest.');
    process.exitCode = problems ? 1 : 0;
  } else {
    console.error(USAGE);
    process.exitCode = 2;
  }
} catch (error) {
  console.error(`error: ${error.message}`);
  process.exitCode = 2;
}
