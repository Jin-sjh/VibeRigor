// Builds the Agensi skill pack: dist/agensi/viberigor/ and dist/agensi/viberigor.zip.
// Agensi serves skills through its MCP instead of installing them into a project, so the pack
// carries shared/agensi-delivery.md, an Agensi version of the install check, and a few exact
// wording changes. Every change must match exactly once, so edits to the skills that break it fail here.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deflateRawSync } from 'node:zlib';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = join(root, 'packaging', 'agensi');
const out = join(root, 'dist', 'agensi');
const pack = join(out, 'viberigor');
const version = readFileSync(join(root, 'skills', 'vr-onboard', 'VERSION'), 'utf8').trim();

const DELIVERY = '按本技能包根目录的 `shared/agensi-delivery.md`';
const EDITS = {
  'skills/vr-onboard/SKILL.md': [
    ['核对已安装的 Skill、', '核对能否通过 Agensi 加载本技能包的 Skill、'],
    ['以及重装新版 Skill 之后把项目跟进到新版。', '以及技能包更新后把项目跟进到新版。'],
    ['（Claude Code 下是 `node .claude/skills/vr-onboard/scripts/manifest.mjs verify`）',
      `（通过 Agensi 使用时${DELIVERY}的“运行脚本”执行）`],
    ['它们和本 Skill 装在同一个技能目录里。缺少其中一个时，报告缺哪个并给出安装核对里的安装命令。',
      `它们和本 Skill 在同一个技能包里，${DELIVERY}加载。加载不到其中一个时，报告缺哪个，请用户检查 Agent 与 Agensi 的连接。`],
  ],
  'skills/vr-onboard/references/engine.md': [
    ['表里的 Skill 都在本仓库的 `skills/` 下，随安装一起装进项目。',
      '表里的 Skill 在 Agensi 技能包 VibeRigor 里，用 `get_skill({ slug: "<本技能包的 slug>", path: "skills/<Skill 名>" })` 加载；本地装着同名的 `vr-*` Skill 时不用本地的。'],
    ['先按安装核对检查它是否装上、名称是否一致；', '先检查 Agent 与 Agensi 的连接、slug 和 Skill 名称是否正确；'],
    ['目标 Agent 能加载项目里的 Skill，', '目标 Agent 能通过 Agensi 加载本技能包的 Skill，'],
  ],
  'skills/vr-onboard/references/upgrade.md': [
    ['开始前用户已经在项目根重跑过 [安装核对](installation.md) 里的安装命令，技能目录里是新版；',
      '本技能包通过 Agensi 交付，Agent 加载到的总是最新版，不需要重装；'],
    ['项目记的版本比装着的 Skill 新。告诉用户重跑安装命令装回最新版，结束，不写任何文件',
      '项目记的版本比 Agensi 交付的技能包新。告诉用户技能包的版本比项目记的旧，请用户确认连接的是否是本技能包，结束，不写任何文件'],
    ['的第 3 节核对新版 Skill 是否装全', '的第 2 节核对新版 Skill 是否都能加载'],
    ['有缺口就让用户重跑安装命令，补齐后再继续。', '有缺口就请用户检查 Agent 与 Agensi 的连接，补齐后再继续。'],
    ['然后按安装核对的第 4 节重写', '然后按安装核对的第 3 节重写'],
  ],
  'skills/vr-onboard/references/upgrade-notes.md': [
    ['当前版本号在 `vr-onboard` 目录下的 `VERSION` 文件里，', '当前版本号在 `vr-onboard` 目录下的 `VERSION` 文件里（Agensi 版的 manifest 脚本里写入了同一个版本号），'],
  ],
  'skills/vr-onboard/references/project-contract.md': [
    ['| 技能、CI、检查脚本 | 各工具和 Agent 的原生位置 |', '| CI、检查脚本 | 各工具和 Agent 的原生位置（本技能包的 Skill 通过 Agensi 加载，不写进项目） |'],
  ],
  'skills/vr-workflow-setup/SKILL.md': [
    ['找不到 `vr-onboard` 时停下，告诉用户先安装本仓库的全部 Skill，并给出安装核对里的安装命令。',
      '加载不到 `vr-onboard` 时停下，请用户检查 Agent 与 Agensi 的连接。'],
    ['“表里的 Skill 都在本仓库的 `skills/` 下，随安装一起装进项目”一句改成“表里的 Skill 装在 `<目标 Agent 的项目技能目录>`”',
      '“表里的 Skill 在 Agensi 技能包 VibeRigor 里”一句保留'],
  ],
  'skills/vr-rule-system/SKILL.md': [
    ['找不到 `vr-onboard` 时停下，告诉用户先安装本仓库的全部 Skill。',
      '加载不到 `vr-onboard` 时停下，请用户检查 Agent 与 Agensi 的连接。'],
  ],
  // Agensi runs a script from a temporary file, so it cannot read ../VERSION: write the version in.
  'skills/vr-onboard/scripts/manifest.mjs': [
    ["function installedVersion() {\n  if (!existsSync(versionFile)) throw new Error(`${versionFile} not found; reinstall the skills`);\n  const version = readFileSync(versionFile, 'utf8').trim();\n  if (!VERSION.test(version)) throw new Error(`${versionFile}: \"${version}\" is not a major.minor.patch version`);\n  return version;\n}",
      `function installedVersion() {\n  return '${version}'; // the pack's version, written in by tools/pack-agensi.mjs\n}`],
  ],
};

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(pack, { recursive: true });
cpSync(join(root, 'skills'), join(pack, 'skills'), { recursive: true });
cpSync(join(source, 'README.md'), join(pack, 'README.md'));
cpSync(join(source, 'shared'), join(pack, 'shared'), { recursive: true });
cpSync(join(source, 'installation.md'), join(pack, 'skills', 'vr-onboard', 'references', 'installation.md'));

const errors = [];
for (const [file, edits] of Object.entries(EDITS)) {
  const path = join(pack, file);
  let text = readFileSync(path, 'utf8');
  for (const [from, to] of edits) {
    const count = text.split(from).length - 1;
    if (count !== 1) { errors.push(`${file}: expected the text once, found ${count}: ${from.slice(0, 40)}…`); continue; }
    text = text.replace(from, () => to);
  }
  writeFileSync(path, text);
}

// Links inside the pack must resolve within the pack.
const files = walk(pack);
for (const file of files.filter(f => f.endsWith('.md'))) {
  const prose = readFileSync(file, 'utf8').replace(/^([ \t]*)(```|~~~)[\s\S]*?^\1\2[ \t]*$/gm, '');
  for (const [, target] of prose.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(target) || /[<>{}]/.test(target)) continue;
    const path = decodeURIComponent(target.split('#')[0]);
    if (path && !existsSync(resolve(dirname(file), path))) errors.push(`${relative(pack, file)}: broken link "${target}"`);
  }
}

// Agensi limits: 50 skills per pack; a buyer's agent receives every SKILL.md plus up to 200 other text files.
const skillFiles = files.filter(f => f.endsWith('SKILL.md'));
const others = files.length - skillFiles.length;
const chars = files.reduce((n, f) => n + readFileSync(f, 'utf8').length, 0);
if (skillFiles.length > 50) errors.push(`${skillFiles.length} skills, Agensi allows 50 per pack`);
if (others > 200) errors.push(`${others} files besides SKILL.md, a buyer's agent receives at most 200`);
if (chars > 6_000_000) errors.push(`${chars} characters, Agensi serves at most 6,000,000 per listing`);

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }

// A plain deflate ZIP with one top-level folder, so the build needs nothing beyond Node.
const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = buf => { let c = 0xffffffff; for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const local = [], central = [];
let offset = 0;
for (const file of files.sort()) {
  const name = Buffer.from(relative(out, file).replaceAll('\\', '/'));
  const data = readFileSync(file), packed = deflateRawSync(data), crc = crc32(data);
  const head = Buffer.alloc(30);
  head.writeUInt32LE(0x04034b50, 0); head.writeUInt16LE(20, 4); head.writeUInt16LE(0x0800, 6); head.writeUInt16LE(8, 8);
  head.writeUInt32LE(crc, 14); head.writeUInt32LE(packed.length, 18); head.writeUInt32LE(data.length, 22); head.writeUInt16LE(name.length, 26);
  const dir = Buffer.alloc(46);
  dir.writeUInt32LE(0x02014b50, 0); dir.writeUInt16LE(20, 4); dir.writeUInt16LE(20, 6); dir.writeUInt16LE(0x0800, 8); dir.writeUInt16LE(8, 10);
  dir.writeUInt32LE(crc, 16); dir.writeUInt32LE(packed.length, 20); dir.writeUInt32LE(data.length, 24); dir.writeUInt16LE(name.length, 28); dir.writeUInt32LE(offset, 42);
  local.push(head, name, packed); central.push(dir, name);
  offset += head.length + name.length + packed.length;
}
const centralSize = central.reduce((n, b) => n + b.length, 0);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(centralSize, 12); end.writeUInt32LE(offset, 16);
writeFileSync(join(out, 'viberigor.zip'), Buffer.concat([...local, ...central, end]));

console.log(`OK: dist/agensi/viberigor.zip, version ${version}, ${skillFiles.length} skills, ${others} other files, ${chars} characters.`);
