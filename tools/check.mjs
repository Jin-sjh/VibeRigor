// Repository self-check: skills, the Engine table, the upstream map and links must agree.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const skillsDir = join(root, 'skills');
// The skills that set the system up. Naming other skills is their job, and they do not follow the skill template.
const SETUP = new Set(['vr-onboard', 'vr-workflow-setup', 'vr-rule-system']);
// Sections every rewritten skill must have; see "写一个 Skill" in CONTRIBUTING.md.
const REQUIRED_SECTIONS = ['在流程中的位置', '做法', '停下询问用户', '完成标准'];
const MAX_SKILL_LINES = 200;
// Version checks only apply to changes bound for main: pass --target=<branch> locally, CI passes the pull request's base.
const target = process.argv.find(arg => arg.startsWith('--target='))?.slice('--target='.length) || process.env.GITHUB_BASE_REF || 'main';
// Sources of the files generated into a project; changing them means projects must regenerate.
const TEMPLATES = ['skills/vr-workflow-setup/references/', 'skills/vr-workflow-setup/assets/', 'skills/vr-rule-system/references/', 'skills/vr-rule-system/assets/', 'skills/vr-onboard/references/engine.md'];
// Wording that only works on one agent, or names an upstream skill we renamed.
const BANNED = [
  [/\bSkill tool\b/, 'agent-specific wording "Skill tool"'],
  [/\bAskUserQuestion\b/, 'agent-specific tool "AskUserQuestion"'],
  [/\bTodoWrite\b/, 'agent-specific tool "TodoWrite"'],
  [/\bsuperpowers:[a-z-]+/, 'upstream skill reference "superpowers:…"'],
  [/\bopenspec-(explore|propose|apply-change|sync-specs|verify-change|archive-change)\b/, 'upstream OpenSpec skill name'],
];

const errors = [];
const fail = (file, message) => errors.push(`${relative(root, file).replaceAll('\\', '/')}: ${message}`);
const read = file => readFileSync(file, 'utf8');

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    if (entry.name === '.git' || entry.name === 'node_modules') return [];
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

// Drop fenced code blocks so examples inside them are not checked.
const withoutFences = text => text.replace(/^([ \t]*)(```|~~~)[\s\S]*?^\1\2[ \t]*$/gm, '');

const skills = readdirSync(skillsDir, { withFileTypes: true }).filter(e => e.isDirectory()).map(e => e.name);
const skillSet = new Set(skills);

// 1. Directory name, frontmatter name and naming rules.
for (const skill of skills) {
  const file = join(skillsDir, skill, 'SKILL.md');
  if (!existsSync(file)) { fail(join(skillsDir, skill), 'missing SKILL.md'); continue; }
  const frontmatter = read(file).match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const name = frontmatter?.[1].match(/^name:\s*(.+?)\s*$/m)?.[1];
  if (name !== skill) fail(file, `frontmatter name "${name}" does not match directory "${skill}"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(skill) || skill.length > 64) fail(file, 'name must be lowercase letters, digits and single hyphens, at most 64 characters');
  if (!skill.startsWith('vr-')) fail(file, 'skill name must start with "vr-"');
  if (!/^description:\s*\S/m.test(frontmatter?.[1] ?? '')) fail(file, 'missing description');
}

// 2. Every skill named in the Engine table exists.
const engineFile = join(skillsDir, 'vr-onboard', 'references', 'engine.md');
const engineSkills = new Set([...read(engineFile).matchAll(/`(vr-[a-z0-9-]+)`/g)].map(m => m[1]));
for (const skill of engineSkills) if (!skillSet.has(skill)) fail(engineFile, `Engine names "${skill}", which is not in skills/`);

// 3. UPSTREAM.md: the "映射" table lists the skills that still hold adapted text; every other skill is ours.
const upstreamFile = join(root, 'UPSTREAM.md');
const mappingSection = read(upstreamFile).split(/^## /m).find(part => part.startsWith('映射')) ?? '';
const mapped = new Set([...mappingSection.matchAll(/^\| `(vr-[a-z0-9-]+)` \|/gm)].map(m => m[1]));
for (const skill of mapped) if (!skillSet.has(skill)) fail(upstreamFile, `row "${skill}" has no directory in skills/`);
for (const skill of SETUP) if (mapped.has(skill)) fail(upstreamFile, `"${skill}" is our own skill and must not be listed`);
// Rewritten skills: original, and neither a setup skill nor still in the mapping table.
const rewritten = new Set(skills.filter(skill => !SETUP.has(skill) && !mapped.has(skill)));

// 3a. Rewritten skills follow the template and name no other skill.
for (const skill of rewritten) {
  const file = join(skillsDir, skill, 'SKILL.md');
  if (!existsSync(file)) continue;
  const text = read(file);
  const lines = text.split('\n').length - (text.endsWith('\n') ? 1 : 0);
  if (lines > MAX_SKILL_LINES) fail(file, `${lines} lines, more than ${MAX_SKILL_LINES}; move details into references/`);
  for (const section of REQUIRED_SECTIONS) {
    if (!new RegExp(`^## ${section}\\s*$`, 'm').test(text)) fail(file, `missing section "## ${section}"`);
  }
  for (const other of walk(join(skillsDir, skill)).filter(f => /\.(md|ya?ml|json)$/.test(f))) {
    for (const [, name] of read(other).matchAll(/\b(vr-[a-z0-9]+(?:-[a-z0-9]+)*)\b/g)) {
      if (name !== skill && skillSet.has(name)) fail(other, `names the skill "${name}"; name the capability instead`);
    }
  }
}

const notesFile = join(skillsDir, 'vr-onboard', 'references', 'upgrade-notes.md');

// 4–6. Links, skill references and banned wording in every Markdown file.
for (const file of walk(root).filter(f => f.endsWith('.md'))) {
  const text = read(file);
  const prose = withoutFences(text);
  const inSkills = file.startsWith(skillsDir);

  for (const [, target] of prose.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|mailto:|#)/.test(target) || /[<>{}]/.test(target)) continue;
    const path = decodeURIComponent(target.split('#')[0]);
    if (path && !existsSync(resolve(dirname(file), path))) fail(file, `broken link "${target}"`);
  }

  if (!inSkills && file !== join(root, 'README.md')) continue;
  // The upgrade notes name skills that were removed or renamed.
  if (file !== notesFile) for (const [, name] of prose.matchAll(/`(vr-[a-z0-9]+(?:-[a-z0-9]+)*)`/g)) {
    if (!skillSet.has(name)) fail(file, `references "${name}", which is not in skills/`);
  }
  if (inSkills) for (const [pattern, label] of BANNED) if (pattern.test(text)) fail(file, label);
}

// 7. No CRLF in tracked text, so skill content is identical on every platform.
for (const file of walk(skillsDir)) {
  if (statSync(file).size < 1_000_000 && /\.(md|json|ya?ml|sh|mjs|js|ts)$/.test(file) && read(file).includes('\r\n')) fail(file, 'CRLF line endings');
}

// 8. The version file is valid and the upgrade notes have a section for it.
const versionFile = join(skillsDir, 'vr-onboard', 'VERSION');
const version = existsSync(versionFile) ? read(versionFile).trim() : null;
if (!version || !/^\d+\.\d+\.\d+$/.test(version)) fail(versionFile, 'must hold one major.minor.patch version');
const notes = version && read(notesFile).split(/^## /m).find(part => part.split(/\r?\n/)[0].trim() === version);
if (version && !notes) fail(notesFile, `no "## ${version}" section`);

// 9. Compared with the base commit: changed skills need a new version, changed templates
// need more than a patch bump, and removed skills must be named in the upgrade notes.
const git = (...args) => {
  try { return execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return null; }
};
// CI checks out the merge commit of a pull request, or the pushed commit: the first parent is the base.
const base = process.env.VIBERIGOR_CHECK_BASE
  || (process.env.GITHUB_ACTIONS ? git('rev-parse', '--verify', 'HEAD^1') : git('merge-base', 'HEAD', 'origin/main') ?? git('merge-base', 'HEAD', 'main'));
let skipped = '';
if (target !== 'main') {
  skipped = ` Version checks skipped: the target is ${target}, not main.`;
} else if (!base || git('cat-file', '-e', `${base}^{commit}`) === null) {
  skipped = ' Version checks skipped: no base commit to compare with.';
} else if (version) {
  const changed = [
    ...(git('diff', '--name-only', '--no-renames', base, '--', 'skills') ?? '').split('\n'),
    ...(git('ls-files', '--others', '--exclude-standard', '--', 'skills') ?? '').split('\n'),
  ].filter(Boolean);
  const baseVersion = git('show', `${base}:skills/vr-onboard/VERSION`);
  if (changed.length && baseVersion !== null) {
    const minor = text => text.split('.').slice(0, 2).join('.');
    const templates = changed.filter(file => TEMPLATES.some(prefix => file.startsWith(prefix)));
    if (baseVersion === version) fail(versionFile, `skills/ changed but the version is still ${version}`);
    else if (templates.length && minor(baseVersion) === minor(version)) fail(versionFile, `${templates[0]} changed, which needs a minor or major bump, not ${baseVersion} -> ${version}`);
  }
  const before = (git('ls-tree', '-d', '--name-only', base, 'skills/') ?? '').split('\n').filter(Boolean).map(path => path.split('/')[1]);
  for (const skill of before) {
    if (!skillSet.has(skill) && !notes?.includes(`\`${skill}\``)) fail(notesFile, `"${skill}" was removed but section ${version} does not name it`);
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} problem(s).`);
  process.exitCode = 1;
} else {
  console.log(`OK: ${skills.length} skills, ${engineSkills.size} named in the Engine table, ${mapped.size} mapped to upstream, ${rewritten.size} rewritten, version ${version}.${skipped}`);
}
