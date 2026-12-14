# Agensi 商品页文字

提交表单各字段的内容。商品页不能出现外部链接（包括 GitHub）。技能包用 `node tools/pack-agensi.mjs` 生成，上传 `dist/agensi/viberigor.zip`。

## Name

VibeRigor Spec-Driven Engineering Workflow

## Summary

Sets up a spec-driven engineering workflow in your code repository, then takes every change through seven stages, from requirements to archive, with written specs, tests first, review and verified delivery.

## What it does

- Onboards a new or existing repository: generates its workflow, three layers of rules and the agent entry file
- Maps an existing codebase, recovers its architecture and records a test baseline before any change
- Grades each request by risk and runs it through requirements, design, tasks, implementation, verification, delivery and archive
- Writes proposals, delta specs, designs and task lists that are checked against the code before delivery
- Reviews, debugs and verifies with evidence, and keeps the project's specs in step with what shipped

## Who it's for

| Who | What they get | A request to try |
|---|---|---|
| Developers working with coding agents | Changes that arrive with specs, tests and review, not just code | "用 vr-onboard 为这个项目完整接入工程体系" |
| Teams adopting AI coding | One workflow every agent session follows, written into the repository | "Onboard this repository to VibeRigor" |
| Maintainers of older codebases | A code map, architecture notes and a test baseline before anything changes | "Run the brownfield prelude on this repository" |

## Description

Coding agents write code fast, but on a real project the hard part is everything around the code: knowing what was actually asked, keeping the design written down, proving the change works and not breaking what was already there. Prompting for that by hand, every session, does not hold up.

### How it works

VibeRigor is a pack of 35 skills that work as one system. You start with `vr-onboard`. It writes a workflow, project rules and an entry block into your repository under `.viberigor/`, so every later agent session follows the same process. An existing codebase first goes through a one-time prelude: a code map, architecture recovery and a test baseline. A new project goes through a PRD, architecture and roadmap instead.

After that, each request is graded L0 to L4 by risk and runs through seven stages: requirements, design, task breakdown, implementation, verification, delivery and archive. Each stage names the skills it uses and the files it leaves behind, and stops at a gate for you to confirm.

### Frameworks and tools

Works with any language and stack. Uses Git, and Node.js 22+ for one small bookkeeping script. Specialist skills cover frontend, accessibility, performance, security, migrations, CI/CD and observability, and are pulled in only when a change needs them.

### Why this beats prompting it yourself

The process lives in your repository, not in a prompt you have to remember. Specs are checked against the code before delivery, tests are written before the implementation, review is done by a fresh agent, and nothing is called done without the command output that proves it.

### Use cases

- Bringing an existing repository under a written, repeatable process
- Starting a new project from a PRD and architecture instead of from code
- Fixing a bug with a reproduction, a root cause and a regression test
- Planning a risky change with a rollback path before it ships

### Known limitations

- The skill instructions are written in Chinese. Agents follow them in any language, and the files it writes into your project are in Chinese.
- Your agent must be connected to Agensi in every session that uses the workflow.
- It adds process. Small changes are graded L0 or L1 and stay light, but it is built for projects where correctness matters more than speed.

## Technical details

- Files written into your project: `.viberigor/` (manifest, execution record, workflow, project Engine, rules, specs, changes and archive), a managed block in the agent's entry file (for example `CLAUDE.md`), and optionally a commit-message check script with a local Git hook and a CI step.
- Script: `vr-onboard/scripts/manifest.mjs` records hashes of the files it manages and compares versions. It reads and writes only `.viberigor/manifest.json` and the managed files in the project.
- Skills are loaded through Agensi's `get_skill`; nothing is installed into skill directories.

## See it in action

**Request:** "Onboard this repository to VibeRigor." The repository is a small Node.js CLI that splits shared bills, with three commits and two tests.

**What happened:**

1. The agent loaded the pack, checked that Git and Node.js were available and that every skill in the pack could be loaded, then wrote `.viberigor/` (manifest, execution record, workflow, project Engine, templates, rules) and a managed block in `CLAUDE.md`. It added a commit-message check with a local Git hook, recorded file hashes and stopped for a local commit.
2. Asked to run the prelude for an existing codebase, it scanned the code into an overview, found and logged one defect without fixing it, recovered the architecture with a glossary and an ADR for an old rounding rule, then wrote three characterization tests, confirmed each one can fail, and recorded the test baseline.
3. In a new session that only read `CLAUDE.md`, the request "add a --json option that prints the settlement as JSON" was graded L2. It went through a proposal, a delta spec with scenarios, a short design, four tasks written test-first, a spec check, a regression run and a review by a fresh agent. The review found one untested error path; the agent added the test and the second review came back clean. The spec was synced into `.viberigor/specs/` and the change archived, with 10 of 10 tests passing and 15 local commits, none pushed.

## Compatibility note

Requires Git and Node.js 22 or later. Tested with Claude Code.

## Pricing

Free

## Categories

（提交时从表单的 32 个分类里选：开发／编程类、代码审查或测试类、项目管理类。）

## Tags

spec-driven development, engineering workflow, code review, TDD, debugging, architecture, test baseline, onboarding, Claude Code

## Limitations and FAQ

**Does it change my code when onboarding?** No. Onboarding only writes the workflow, rules and entry block, and stops. Product work starts when you ask for it.

**Can I use one skill on its own?** Yes. Each skill names the capabilities it needs rather than other skills, so for example the code review or debugging skill can be used without onboarding.

**Does it push or open pull requests?** Only when you approve. It commits locally at stage boundaries if you agree, and leaves push, merge and release to you.
