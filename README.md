<div align="center">

# VibeRigor

**给 AI 编码助手用的项目级工程接入体系**

[![check](https://github.com/Jin-sjh/VibeRigor/actions/workflows/check.yml/badge.svg)](https://github.com/Jin-sjh/VibeRigor/actions/workflows/check.yml)
[![license](https://img.shields.io/github/license/Jin-sjh/VibeRigor)](LICENSE)
[![version](https://img.shields.io/github/v/tag/Jin-sjh/VibeRigor?label=version)](skills/vr-onboard/references/upgrade-notes.md)

[快速开始](#快速开始) · [使用指南](#使用指南) · [Skill 一览](#skill-一览) · [工作原理](#工作原理) · [项目状态](#项目状态)

</div>

VibeRigor 把一组 Skill 串成固定的、规格驱动的开发流程：每个阶段有固定的能力和固定的产物，由流程自动选 Skill 逐阶段推进，每个阶段结束交给人确认。

体系用到的 Skill 全部在本仓库的 `skills/` 下，一条命令装进项目，不需要再安装其他框架。

## 特性

- **规格驱动的固定流程**：一次性的前置阶段加七阶段任务流程，每个阶段的能力和产物都是固定的。
- **每个阶段由人确认**：阶段结束输出小结并等你确认；推送、开 PR、合并、发布每一步都要你当次明确同意。
- **按风险分级**：任务定为 L0–L4，改文案和小 Bug 直接改，L2 及以上才走完整流程。
- **新项目和历史项目都能接入**：两类项目各有自己的前置阶段，之后共用同一套任务流程。
- **一条命令装齐**：39 个 Skill 都在本仓库，不依赖其他框架和命令行工具。
- **可中断、可升级**：执行记录让新会话接着做；你手工改过的流程和规则有哈希保护，更新前会先问你。
- **对 Agent 要求低**：能加载项目里的 Skill、会读项目入口文件就够了。

## 流程总览

```mermaid
flowchart TD
    A[安装 Skill] --> B[用 vr-onboard 接入]
    B --> C{项目类型}
    C -->|新项目| D[产品定义 → 架构 → 首版拆分]
    C -->|历史项目| E[代码库扫描 → 架构还原 → 测试基线]
    D --> F[提需求、报 Bug 或要求重构]
    E --> F
    F --> G{定级 L0–L4}
    G -->|L0、L1| H[直接改并做基础验证]
    G -->|L2 及以上| I[七阶段任务流程<br/>每个阶段结束等你确认]
    I --> J[交付、沉淀与归档]
```

## 快速开始

VibeRigor 是一组 Agent Skill。接入时调用一次入口；接入之后日常开发不需要手动调用它们，由项目入口文件里的受管区块驱动流程。

### 前置条件

Git，以及能运行 Skills CLI 的 Node.js（22 或更高）。

### 1. 安装 Skill

在目标项目根安装本仓库的全部 Skill。`--agent` 填目标 Agent，可以填多个，用空格隔开。

Claude Code：

```sh
npx --yes skills add Jin-sjh/VibeRigor --skill "*" --agent claude-code --copy -y
```

Codex：

```sh
npx --yes skills add Jin-sjh/VibeRigor --skill "*" --agent codex --copy -y
```

Qoder：

```sh
npx --yes skills add Jin-sjh/VibeRigor --skill "*" --agent qoder --copy -y
```

其他 Agent 的取值见 [各 Agent 的安装指令](docs/install-commands.md)。接入目前只支持 Claude Code 和 Codex：其他 Agent 能装上 Skill，但下面由 `vr-onboard` 写入口文件这一步还没有它们的写法。

### 2. 接入项目

在目标项目里打开 Agent，提出：

> 用 vr-onboard 为这个项目完整接入工程体系。

Agent 会问清项目类型（新项目或历史项目），核对 Skill 是否装全，生成流程与规则，并把受管区块写进项目入口文件（`CLAUDE.md` 或 `AGENTS.md`）。接入完成后 Agent 停下，不会开始业务开发。

## 使用指南

### 前置阶段（每个项目一次）

接入后先做一次性的前置阶段：

| | 新项目 | 历史项目 |
|---|---|---|
| 1 | 产品定义 → `prd.md` | 代码库扫描 → `overview.md` |
| 2 | 架构 → `architecture.md`、领域模型、ADR | 架构还原 → `architecture.md` |
| 3 | 首版拆分 → `roadmap.md` | 测试基线 → `baseline.md` |

向 Agent 提出“开始前置阶段”即可。新项目随后按 `roadmap.md` 的顺序，把每个变更各走一遍任务流程。

### 日常开发（每个任务）

像平时一样向 Agent 提需求、报 Bug 或要求重构。

**提需求的两种方式**

- **只有口述需求**：直接说，例如“按工程流程做一个新需求：订单列表支持导出 Excel”。Agent 会逐项追问，直到范围、验收条件和需保留的现有行为都清楚，再写成 `proposal.md`。
- **已有需求文档**：把路径给 Agent，例如“按工程流程做这个需求，文档在 `docs/订单导出需求.docx`”。原文会存进需求目录的 `source/`，Agent 对照现有规格、架构和代码，只追问文档的缺口和冲突，再转写成 `proposal.md`。你确认后以提案为准。

新项目还有两条规则：首版建设期间提出 `roadmap.md` 以外的需求，Agent 会停下请你决定纳入首版还是排到之后；首版交付之后的需求，交付时会把产品层的需求回写进 `prd.md`。

受管区块让 Agent 按 `.viberigor/workflow/engineering.md` 推进：

1. **定级**：Agent 澄清需求，按复杂度和风险定为 L0–L4。L0、L1（改文案、小 Bug）直接改并做基础验证，结束时汇报一次。
2. **逐阶段推进**：L2 及以上在 `.viberigor/changes/<需求名>/` 建需求目录，依次走七个阶段。每个阶段结束输出“产物、验证、未解决、下一阶段”四项小结，等你确认。
3. **你需要做的**：在阶段小结后确认或提出修改。需求有歧义、方案与事实矛盾、要改公共接口、验证反复失败时，Agent 会中途停下问你。
4. **交付**：推送、开 PR、合并、发布每一步都要你当次明确同意。

| 阶段 | 产物 |
|---|---|
| 1 需求与分级 | `proposal.md` |
| 2 方案 | `design.md` |
| 3 规格与任务 | 规格变更、`tasks.md` |
| 4 开发 | 代码与测试、`verification.md` |
| 5 回归与审查 | `verification.md` 补全 |
| 6 交付 | 正式规格已同步；新项目首版之后的需求还会回写 `prd.md` |
| 7 沉淀与归档 | `knowledge.md`，需求目录归档 |

### 更新、升级与恢复

- 只调整某一部分时，提出“用 vr-onboard 仅更新规则”或“仅更新工作流”。更新前 Agent 会核对文件哈希，你手工改过的文件会先问你怎么合并。
- 本仓库出了新版时分两步升级。当前版本号在 [VERSION](skills/vr-onboard/VERSION)，各版的变化在 [升级说明](skills/vr-onboard/references/upgrade-notes.md)。
  1. 先提交项目当前的状态，再在项目根重跑接入时的安装命令，把 Skill 换成新版。
  2. 在项目里对 Agent 提出“用 vr-onboard 升级工程体系”。Agent 比对版本后清理已删除的 Skill、重新生成流程类文件、登记新版本号，细节见 [升级步骤](skills/vr-onboard/references/upgrade.md)。规则正文不会被重写，只核对结构。升级全程不提交，结束后由你检查改动并提交，不满意就用 Git 丢弃。
- 装进项目的 Skill 不要手改：重装会不提示地覆盖它们。项目特有的调整写到 `.viberigor/` 下的流程和规则里，那里有哈希保护。重装前可以运行 `npx skills check` 查看哪些 Skill 被改过。
- 日常流程不会联网检查新版，升级的时机由你决定。
- 接入或某个任务中途中断，在新会话里让 Agent 继续即可：它会读 `.viberigor/state/workflow-state.md`，核对未完成步骤的实际状态后接着做。

## Skill 一览

| Skill | 用途 |
|---|---|
| [vr-onboard](skills/vr-onboard/SKILL.md) | 入口：为项目接入、更新或升级工程体系，写项目入口 |
| [vr-workflow-setup](skills/vr-workflow-setup/SKILL.md) | 配置工程流程：前置阶段加七阶段任务流程 |
| [vr-rule-system](skills/vr-rule-system/SKILL.md) | 建设 L1 工具检查、L2 目录规则、L3 全局正文与专题 |
| [vr-issue-capture](skills/vr-issue-capture/SKILL.md) | 记下开发中发现的范围外缺陷，交付时经同意提交到问题跟踪系统 |
| 其余 `vr-` 开头的 Skill | 流程各阶段用到的能力，来自上游开源项目并做了适配，见 [上游映射表](UPSTREAM.md) |

## 工作原理

- **流程**：[新项目前置阶段](skills/vr-workflow-setup/references/greenfield-prelude.md) 或 [历史项目前置阶段](skills/vr-workflow-setup/references/brownfield-prelude.md)，加上共用的 [任务流程](skills/vr-workflow-setup/references/task-workflow.md)。流程文档只写每个阶段需要的能力。
- **Engine**：[能力对照表](skills/vr-onboard/references/engine.md) 把能力映射到具体的 Skill，并规定自动推进、阶段小结和何时停下询问。
- **规格**：需求目录在 `.viberigor/changes/`，正式规格在 `.viberigor/specs/`，由名称以 `vr-spec-` 开头的一组 Skill 直接读写文件。规格变更的写法源自 OpenSpec，但不建 `openspec/` 目录，也不用它的命令行。
- **计划**：`tasks.md` 是唯一的计划和任务状态。每个任务都写明改哪些文件、步骤和验证方式，缺了不能进入开发。
- **开发**：每个任务先写失败的测试，再实现，运行验证并记进 `verification.md`，通过后才打勾。
- **验证**：先查实现与规格是否一致，再做回归并与测试基线对比，分清新增失败和历史遗留。验收条件逐条要有实际运行的证据。
- **经验**：每个任务结束写 `knowledge.md`，做方案时按模块检索已归档的经验。
- **规则**：三层规则按“违反时由谁发现”落位；专题只写项目特有的约定，通用方法引用对应的 Skill。
- **文件**：流程、规则和执行记录放在 `.viberigor/`，详见 [项目文件协议](skills/vr-onboard/references/project-contract.md)。

对 Agent 的要求只有两条：能加载项目里的 Skill，会读项目入口文件。子 agent、按路径加载规则、浏览器工具这些功能有就用，没有时流程照常进行。

## 项目状态

项目处于早期，真实项目上尚未使用过。

- **已验证**：安装命令（Skills CLI 1.10.0 支持的 79 个 Agent 取值都实测过）；两个演示项目共四次试跑都走到了归档；中断后能接上。
- **部分验证**：在真实的 Claude Code 会话里 38 个 Skill 都能加载，但入口文件的受管区块没有进入那次会话的上下文，原因还没有定位。
- **尚未验证**：Codex 会话里的实际运行；升级路径的完整试跑。

逐项的实测记录和已知限制见 [项目状态](docs/status.md)。

## 参与贡献

改动后运行自检，它也会在每次 PR 时自动运行：

```sh
node tools/check.mjs
```

自检的检查项、版本号规则和升级收录 Skill 的做法见 [参与贡献](CONTRIBUTING.md)。

## 许可证

本仓库以 [MIT](LICENSE) 许可证发布。收录的第三方 Skill 的来源与各自的许可证见 [上游映射表](UPSTREAM.md)。
