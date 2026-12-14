<div align="center">

# VibeRigor

**给 AI 编码助手用的项目级工程接入体系**

[![check](https://github.com/Jin-sjh/VibeRigor/actions/workflows/check.yml/badge.svg)](https://github.com/Jin-sjh/VibeRigor/actions/workflows/check.yml)
[![license](https://img.shields.io/github/license/Jin-sjh/VibeRigor)](LICENSE)
[![version](https://img.shields.io/github/v/tag/Jin-sjh/VibeRigor?label=version)](skills/vr-onboard/references/upgrade-notes.md)

[核心亮点](#核心亮点) · [快速开始](#快速开始) · [使用指南](#使用指南) · [三层规则体系](#三层规则体系) · [Skill 一览](#skill-一览) · [工作原理](#工作原理) · [项目状态](#项目状态)

</div>

VibeRigor 给项目装上两样东西：一套**规格驱动的开发流程**，和一套**按仓库实况生成的三层工程规则**。流程决定每一步做什么、产出什么、何时停下等你确认；规则决定 AI 写代码时必须遵守什么，并且尽量交给工具强制，而不是只靠 AI 记得。

体系用到的 Skill 全部在本仓库的 `skills/` 下，一条命令装进项目，不需要再安装其他框架。

## 核心亮点

### 1. 三层规则体系：规则按“违反时由谁发现”落位

接入时 `vr-rule-system` 调查你的仓库，从源码、配置、现有文档和你的决定里提炼约定，分三层落位：

- **L1 工具检查**：能机械判定的规则写成检查脚本，接入 CI 或 Hook，违反即失败。
- **L2 目录规则**：只和某个目录相关的约定，改到那些路径时自动加载（Claude Code 用 `.claude/rules/`，Codex 用目录级 `AGENTS.md`）。
- **L3 全局与专题**：常驻原则、验证矩阵和索引；Git、前端、接口等专题只在命中场景时才读。

规则还会随项目演进：任务里沉淀的项目级经验经你审核写回规则，反复被违反的 L3 规则评估提升到 L2 或 L1。详见 [三层规则体系](#三层规则体系)。

### 2. 规格驱动的固定流程，每个阶段由你确认

一次性的前置阶段加七阶段任务流程，每个阶段的能力和产物都是固定的：先有 `proposal.md`、`design.md`、规格变更和 `tasks.md`，再写代码。阶段结束输出小结等你确认；推送、开 PR、合并、发布每一步都要你当次明确同意。

### 3. 按风险分级，小事不走大流程

任务定为 L0–L4：改文案、小 Bug 直接改并做基础验证；L2 及以上才走完整流程。

### 4. 测试先行，验收要有证据

每个任务先写失败的测试再实现；回归结果与测试基线对比，分清新增失败和历史遗留；验收条件逐条要有实际运行的记录。

### 5. 新项目和历史项目都能接入

新项目从产品定义、架构、首版拆分起步；历史项目先扫描代码库、还原架构、建立测试基线。之后共用同一套任务流程和规则。

### 6. 自包含、可中断、可升级

- 35 个 Skill 都在本仓库，全部原创，一条命令装齐，不依赖其他框架和命令行工具。
- 执行记录让新会话接着做；你手工改过的流程和规则有哈希保护，更新前会先问你。
- 对 Agent 要求低：能加载项目里的 Skill、会读项目入口文件就够了。

## 流程总览

先看总图，再看三个分图。每个部分有固定的编号和颜色，总图和分图用的是同一套：

- 🟦 **① 新项目**：接入后从零定义产品、建首版。
- 🟩 **② 历史项目**：接入后先摸清现有代码，再做增量需求。
- 🟨 **③ 规则体系**：接入时生成，贯穿 ① 和 ② 的每个任务。

```mermaid
flowchart TD
    A[安装 Skill] --> B1
    subgraph ON[vr-onboard 接入]
        direction LR
        B1[核对 Skill] --> B2[配置工程流程] --> B3[建设三层规则] --> B4[写项目入口]
    end
    B4 --> C{项目类型}
    C -->|新项目| P1[① 新项目<br/>产品定义 → 架构 → 首版拆分 → 首版建设]
    C -->|历史项目| P2[② 历史项目<br/>代码库扫描 → 架构还原 → 测试基线 → 增量需求]
    B3 -.-> P3[③ 规则体系<br/>贯穿 ① ② 的每个任务]
    P3 -.-> P1
    P3 -.-> P2

    classDef common fill:#f3f4f6,stroke:#6b7280,color:#111827
    classDef p1 fill:#dbeafe,stroke:#2563eb,stroke-width:2px,color:#1e3a8a
    classDef p2 fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d
    classDef p3 fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f
    class A,B1,B2,B4,C common
    class P1 p1
    class P2 p2
    class B3,P3 p3
    style ON fill:#f9fafb,stroke:#9ca3af,color:#111827
```

### 🟦 ① 新项目

```mermaid
flowchart TD
    D1[产品定义 → prd.md] --> D2[架构 → architecture.md、领域模型、ADR] --> D3[首版拆分 → roadmap.md]
    D3 --> D4[首版建设<br/>按 roadmap 顺序，每个变更走一遍七阶段任务流程]
    O[roadmap 以外的需求] -.->|停下问你：纳入首版，还是排到之后| D4
    D4 --> D5[首版交付，建立测试基线]
    D5 --> D6[后续需求：同 ② 的增量需求处理<br/>交付时把产品层需求回写 prd.md]

    classDef p1 fill:#dbeafe,stroke:#2563eb,stroke-width:2px,color:#1e3a8a
    classDef p2 fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d
    classDef note fill:#ffffff,stroke:#2563eb,stroke-dasharray:4 3,color:#1e3a8a
    class D1,D2,D3,D4,D5 p1
    class D6 p2
    class O note
```

最后一步用绿色，表示首版之后的需求转入 ② 的增量需求处理。

### 🟩 ② 历史项目

```mermaid
flowchart TD
    E1[代码库扫描 → overview.md] --> E2[架构还原 → architecture.md] --> E3[测试基线 → baseline.md]
    E3 --> N[提需求、报 Bug 或要求重构]
    subgraph INC[开发：增量需求处理]
        N -->|Bug| DB[调试定位]
        N -->|业务需求| S{需求来源}
        S -->|只有口述| S1[按需先做构想探索，再逐项追问<br/>范围、验收条件、需保留的现有行为]
        S -->|已有需求文档| S2[原文存进 source/<br/>对照规格、架构和代码列出缺口与冲突<br/>只追问这些]
        S1 --> G{定级 L0–L4}
        S2 --> G
        DB --> G
    end
    G -->|L0、L1| H[直接改并做基础验证]
    G -->|L2 及以上| PR[proposal.md，你确认范围和验收]
    PR --> I[方案 → 规格与任务 → 开发 → 回归与审查 → 交付 → 沉淀归档<br/>每个阶段结束等你确认]

    classDef p2 fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d
    classDef p2strong fill:#16a34a,stroke:#14532d,stroke-width:2px,color:#ffffff
    class E1,E2,E3,N,H,PR,I p2
    class DB,S,S1,S2,G p2strong
    style INC fill:#f0fdf4,stroke:#16a34a,stroke-width:2px,stroke-dasharray:6 4,color:#14532d
```

两种来源都一样：“需保留的现有行为”要对照架构文档和代码核实，不照抄需求方的描述。

### 🟨 ③ 规则体系

```mermaid
flowchart TD
    R0[接入时 vr-rule-system 调查仓库<br/>从源码、配置、文档和你的决定提炼约定]
    subgraph LAYERS[三层落位：按违反时由谁发现]
        direction LR
        L1[L1 工具检查<br/>CI、Hook 拦截]
        L2[L2 目录规则<br/>改到对应路径时加载]
        L3[L3 全局与专题<br/>正文常驻，命中场景再读专题]
    end
    R0 --> LAYERS
    LAYERS --> U[前置阶段补齐<br/>架构约束、目录规则、验证命令]
    U --> T[① ② 的任务中使用<br/>设计和修改前加载，验证时运行检查]
    T --> K[沉淀：项目级经验经你审核写回<br/>L3 反复违反的提升到 L2，能机械判定的提升到 L1]
    K --> LAYERS

    classDef p3 fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#78350f
    classDef p3strong fill:#d97706,stroke:#78350f,stroke-width:2px,color:#ffffff
    class R0,U,T,K p3
    class L1,L2,L3 p3strong
    style LAYERS fill:#fffbeb,stroke:#d97706,stroke-width:2px,color:#78350f
```

各层放什么、默认位置和设计原则见 [三层规则体系](#三层规则体系)。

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
  1. 新版是主版本（第一段数字变了）时，先在旧版下把进行中的任务做完或放弃；升级说明里这一版的“进行中的任务”写了别的处理办法时按它来。然后提交项目当前的状态，在项目根重跑接入时的安装命令，把 Skill 换成新版。
  2. 在项目里对 Agent 提出“用 vr-onboard 升级工程体系”。Agent 比对版本后清理已删除和改名的旧 Skill（装在用户级目录里的只列给你，由你卸载）、重新生成流程类文件、登记新版本号，细节见 [升级步骤](skills/vr-onboard/references/upgrade.md)。规则正文不会被重写，只核对结构。升级全程不提交，结束后由你检查改动并提交，不满意就用 Git 丢弃。
- 装进项目的 Skill 不要手改：重装会不提示地覆盖它们。项目特有的调整写到 `.viberigor/` 下的流程和规则里，那里有哈希保护。重装前可以运行 `npx skills check` 查看哪些 Skill 被改过。
- 日常流程不会联网检查新版，升级的时机由你决定。
- 接入或某个任务中途中断，在新会话里让 Agent 继续即可：它会读 `.viberigor/state/workflow-state.md`，核对未完成步骤的实际状态后接着做。

## 三层规则体系

写进提示词的规则，AI 可能忘、可能没读到；能交给工具的就不该只写成文字。VibeRigor 按“违反时由谁发现”给每条规则落位，保障强度 L1 > L2 > L3：

| 层 | 放什么 | 怎么生效 | 默认位置 |
|---|---|---|---|
| L1 工具检查 | 能机械判定的规则：格式、提交信息格式、依赖方向、禁用 API 等 | CI 或 Hook 执行，违反即失败 | 项目已有检查，或 `tools/check-<检查项>.*` |
| L2 目录规则 | 只和特定目录相关、需要上下文判断的约定 | 改到匹配路径前自动加载；Agent 不支持时按目录索引手动匹配 | `.viberigor/rules/scopes/<模块名>.md` |
| L3 全局与专题 | 常驻原则、验证矩阵、目录与专题索引；Git、前端、接口等专题 | 全局正文常驻；专题在命中任务条件时读取 | `.viberigor/rules/project.md`、`.viberigor/rules/topics/` |

几条设计原则：

- **从仓库实况生成**：每条规则都要有源码、配置、现有文档或你的决定作依据，不套通用模板；新约定和修改既有规则都先经你确认。
- **一条规范只有一份正文**：L2 的加载入口只写适用路径和正文位置，manifest 和索引都指向同一份正文；规则提升到 L1 时同步调整原条目。
- **专题不重复通用方法**：通用的工程方法已在随体系安装的 Skill 里，专题只写本项目特有的约定和与 Skill 不同的取舍。
- **规则会演进**：任务中沉淀的项目级经验经你审核写回；反复被违反的 L3 规则评估提升到 L2，L2 中能机械判定的评估提升到 L1。
- **定期回顾**：每季度回顾一次，找出无人违反、已失效、重复或已被工具覆盖的条目，由 AI 给出保留、修订、提升或删除的建议，你确认后执行。

单独调整规则时，对 Agent 提出“用 vr-onboard 仅更新规则”；完整写法见 [vr-rule-system](skills/vr-rule-system/SKILL.md)。

## Skill 一览

| Skill | 用途 |
|---|---|
| [vr-onboard](skills/vr-onboard/SKILL.md) | 入口：为项目接入、更新或升级工程体系，写项目入口 |
| [vr-workflow-setup](skills/vr-workflow-setup/SKILL.md) | 配置工程流程：前置阶段加七阶段任务流程 |
| [vr-rule-system](skills/vr-rule-system/SKILL.md) | 建设 L1 工具检查、L2 目录规则、L3 全局正文与专题 |
| [vr-issue-capture](skills/vr-issue-capture/SKILL.md) | 记下开发中发现的范围外缺陷，交付时经同意提交到问题跟踪系统 |
| 其余 `vr-` 开头的 Skill | 流程各阶段用到的能力，均为原创；编写时参考的开源项目见 [致谢](ACKNOWLEDGEMENTS.md) |

## 工作原理

- **流程**：[新项目前置阶段](skills/vr-workflow-setup/references/greenfield-prelude.md) 或 [历史项目前置阶段](skills/vr-workflow-setup/references/brownfield-prelude.md)，加上共用的 [任务流程](skills/vr-workflow-setup/references/task-workflow.md)。流程文档只写每个阶段需要的能力。
- **Engine**：[能力对照表](skills/vr-onboard/references/engine.md) 把能力映射到具体的 Skill，并规定自动推进、阶段小结和何时停下询问。
- **规格**：需求目录在 `.viberigor/changes/`，正式规格在 `.viberigor/specs/`，由名称以 `vr-spec-` 开头的一组 Skill 直接读写文件。规格变更的写法源自 OpenSpec，但不建 `openspec/` 目录，也不用它的命令行。
- **计划**：`tasks.md` 是唯一的计划和任务状态。每个任务都写明改哪些文件、步骤和验证方式，缺了不能进入开发。
- **开发**：每个任务先写失败的测试，再实现，运行验证并记进 `verification.md`，通过后才打勾。
- **验证**：先查实现与规格是否一致，再做回归并与测试基线对比，分清新增失败和历史遗留。验收条件逐条要有实际运行的证据。
- **经验**：每个任务结束写 `knowledge.md`，做方案时按模块检索已归档的经验。
- **规则**：三层规则按“违反时由谁发现”落位；专题只写项目特有的约定，通用方法引用对应的 Skill。见 [三层规则体系](#三层规则体系)。
- **文件**：流程、规则和执行记录放在 `.viberigor/`，详见 [项目文件协议](skills/vr-onboard/references/project-contract.md)。

对 Agent 的要求只有两条：能加载项目里的 Skill，会读项目入口文件。子 agent、按路径加载规则、浏览器工具这些功能有就用，没有时流程照常进行。

## 项目状态

项目处于早期，真实项目上尚未使用过。

- **已验证**：安装命令（Skills CLI 1.10.0 支持的 79 个 Agent 取值都实测过）；两个演示项目共四次试跑都走到了归档；中断后能接上；1.0.0 的新项目、历史项目和从 0.6.0 升级三项验收试跑都走到了归档。
- **部分验证**：在真实的 Claude Code 会话里 38 个 Skill 都能加载，但入口文件的受管区块没有进入那次会话的上下文，原因还没有定位。
- **尚未验证**：Codex 会话里的实际运行；1.0.0 在真实 Claude Code 会话里的加载。

逐项的实测记录和已知限制见 [项目状态](docs/status.md)。

## 参与贡献

改动后运行自检，它也会在每次 PR 时自动运行：

```sh
node tools/check.mjs
```

自检的检查项、版本号规则和升级收录 Skill 的做法见 [参与贡献](CONTRIBUTING.md)。

## 许可证

本仓库以 [MIT](LICENSE) 许可证发布。所有 Skill 均为原创，编写时参考的开源项目见 [致谢](ACKNOWLEDGEMENTS.md)。
