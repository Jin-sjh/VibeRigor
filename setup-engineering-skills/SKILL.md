---
name: setup-engineering-skills
description: 为新项目或已有项目配置项目级 AI 工程 skills，并接入可执行的开发流程、质量门禁与 skill 调用规则。适用于安装工程技能包、接入存量代码库，或更新项目的 Greenfield／Brownfield 工程工作流。
---

# 安装 AI 工程 Skills 套装

为指定项目安装 skills、接入工程工作流，或只更新现有工作流。以用户请求确定操作范围。先读取项目执行记录并核对恢复位置，再判断项目类型，新项目读取 [从零开发流程](references/greenfield-workflow.md)，历史项目读取 [历史项目迭代流程](references/brownfield-workflow.md)，按所选分支的阶段推进。Skill 的发现和显式调用方式按目标 agent 实际支持的入口验证。

## 执行记录与中断恢复

配置技能和执行项目研发流程都要持久化进度。目标项目确定后，首次执行前查找仓库已约定的工作流记录；默认使用 `<项目>/.agent/workflow-state.md`。已有等价记录时复用并固定路径。每个目标项目维护自己的记录，将实际路径写入项目主入口，要求后续运行先读取它，再选择分支及恢复步骤。目标项目尚未确定时先收集所需信息。

记录格式见 [执行记录模板](assets/workflow-state-template.md)。模板只在记录不存在时初始化。配置阶段将模板和本节规则一并落实到目标项目，两个流程文件的恢复要求也要保留。记录存放在目标项目，路径在项目入口中可发现。

### 记录粒度与更新时机

- 一次安装接入、首次接管、首版建设或独立增量任务各有稳定的执行编号，记录类型、项目分支、范围、关联任务／变更编号和对应流程版本或文件指纹。后续任务追加执行段，保留以前记录。
- 把当前阶段展开为有完成条件的步骤，每步有稳定 ID。覆盖实际采用的流程步骤、工具安装／配置、验证和交付动作。循环开发任务用关联任务 ID 区分，重试沿用原步骤 ID 并追加尝试记录。按需展开后续阶段。
- 每步执行前写为 `进行中`，记录拟执行动作和完成条件；执行后立即更新结果、产物路径、验证证据和下一步，更新成功后才推进。状态使用 `待执行 / 进行中 / 已完成 / 阻塞 / 待确认 / 已跳过`。只有证据满足完成条件才标记完成，跳过须写原因及适用性判断。
- 错误、等待确认、计划调整和主动暂停时立即保存。记录阻塞原因、已经发生的副作用、未完成部分、恢复动作和需要的输入。突然中断可能留下 `进行中`，恢复时核验。后续阶段门禁仍以实际证据和必要确认决定。
- 用当前摘要提供阶段、步骤、阻塞与下一动作，并保留逐步事件历史和时间。时间带时区；证据含相关文件、命令及结果、日志或可追溯外部对象。引用原产物，凭据与令牌放在既有凭据管理中。
- OpenSpec／Task Master 等继续维护业务任务状态，执行记录维护本流程的推进位置并关联它们。同一项目记录由主执行者串行更新，子任务结果由其汇总。写入前重读最新内容，完整生成后用同目录临时文件替换并读回核对，保护既有记录。保存失败时暂停后续副作用，恢复可写后先补记已发生结果。

### 下一次运行怎么恢复

1. 先读项目入口指定的执行记录，确认项目、执行编号、分支、范围、流程版本和关联任务。多个未结束执行段时按当前请求匹配，无法判定时确认目标。
2. 从最新摘要和步骤表定位未完成项，核对工作区、当前版本、已有产物与验证结果。已完成步骤的依赖或输入发生变化时追加重验／重做记录，指出失效范围，保留原历史。
3. 对 `进行中` 或结果不明的步骤先查实。安装核对落盘与锁文件，提交／PR／发布核对现有对象，数据或外部操作核对实际状态。成功就补齐证据，部分完成则从剩余动作恢复。无法核实且重复执行可能产生副作用时标为待确认。
4. 阻塞或待确认事项拿到所需条件后才恢复，保留原授权边界。简单的可安全重试检查可以重跑。选定第一个依赖满足的未完成步骤，简要说明恢复位置，继续相应分支。
5. 每阶段结束检查步骤和门禁。本次范围内工作完成后关闭执行段，记录交付范围及剩余事项。首版已交付时完成本次首版执行段，未来需求另建增量执行段。

## 新项目从零开发（Greenfield）的工程主流程

为新项目配置工作流时，先读 [七阶段完整流程](references/greenfield-workflow.md)，按下面的顺序配置每阶段的输入、工具调用、交接产物和门禁。产品到首版的流程进入阶段 4 后，才运行单任务开发闭环。

| 阶段 | 工具调用顺序 | 交接产物与门禁 |
|---|---|---|
| 1. 产品构想、需求与 PRD | `grill-me / grill-with-docs` → GStack `office-hours` → BMAD `product-brief`、`prd`、`ux` → `plan-ceo-review` | 产品简报、PRD、UX 和评审结论。用户确认目标、MVP 与核心需求后进入架构阶段。 |
| 2. 系统架构与功能规格 | `domain-modeling` → BMAD `architecture` → `codebase-design` → `api-and-interface-design` → Spec Kit `constitution → specify → clarify → plan` → `plan-eng-review` | 领域模型、整体架构、接口契约、工程原则、功能规格和技术方案。确认核心边界与关键决策。 |
| 3. 任务拆解与研发排期 | BMAD Epic／Story → Spec Kit `tasks → analyze` → Task Master 导入、复杂度分析、细化和依赖检查 → Sprint／Projects 排期 → `next_task` | 规格一致的任务列表、依赖、验收标准、排期与下一项可执行任务。指定一个权威任务状态来源。 |
| 4. AI Coding 工程开发 | 读取任务关联需求／方案／验收 → Superpowers 实施计划、按需隔离、执行与 TDD → 阶段内评审和验证 | 实现、测试和阶段验证记录。异常用 `systematic-debugging`。跨会话长任务可选择 GSD 为主编排器。 |
| 5. 测试、审查与产品交付 | 完成前验证 → 主代码审查 → 浏览器 QA → Hooks／CI → PRD／Spec 验收 → 发布 → 任务状态更新 | 验收证据、评审、CI 和发布记录。失败返回实现或相关设计阶段。通过相应检查和审批后完成交付。 |
| 6. 首版后的增量需求 | OpenSpec `explore → propose` → 确认变更 → `apply` → 测试审查 → `sync → archive` | 增量变更、更新后的权威规格和归档。明确与首版 Spec Kit 产物的衔接。 |
| 7. 经验沉淀与持续改进 | 已验证经验 → Compound／知识目录 → 按需更新 Rules、Skills、Tests、CI → 下一轮迭代 | 可检索的工程知识与实际启用的质量门禁。各阶段有已验证经验时即可沉淀。 |

表中为所用工具入口的简称，完整名称与具体交接见参考文件，执行前核对已安装版本。

## 历史项目迭代（Brownfield）的工程主流程

配置历史项目工作流时读取 [历史项目十阶段流程](references/brownfield-workflow.md)。首次接管执行阶段 1–3，后续更新相关上下文和基线。每次新任务从阶段 4 进入，按任务类型和风险裁剪，交付后回到阶段 4。

| 执行时机 | 阶段与主要能力 | 交接产物与门禁 |
|---|---|---|
| 首次接管 | 1. 代码库扫描与理解。`bmad-project-context`、源码追踪、上下文整理、假设验证及历史业务澄清。 | 代码地图、工程环境、主链路和未知事项，能定位核心功能与测试入口。 |
| 首次接管 | 2. 架构还原与工程上下文。`improve-codebase-architecture`、接口契约、ADR 与分层规则。 | 已确认的模块边界、兼容约束、历史决策和实际启用的门禁。 |
| 首次接管 | 3. 测试基线与质量门禁。构建、类型、Lint、测试及相关专项基线，按需补特征测试。 | 版本、环境、具体失败与覆盖缺口可追溯，能识别新增退化。 |
| 每次任务 | 4. 需求理解与任务分级。识别 Bug、功能、重构、性能或迁移，取复杂度和风险的较高等级。 | 任务类型、范围、验收条件、风险依据及专项路径。 |
| 每次任务 | 5. 影响分析与方案设计。检查上下游、接口、数据、状态、性能、安全、测试与回退。 | 技术方案、兼容策略、回归范围和恢复方式明确，必要取舍已经确认。 |
| 每次任务 | 6. 增量规格与实施计划。OpenSpec 提案、设计、规格和任务，Superpowers 细化可验证步骤。 | 每项任务的范围、依赖、验收和检查点清楚。复杂依赖按需接入 Task Master。 |
| 每次任务 | 7. 隔离开发与分阶段验证。按计划、TDD 和增量实现，每步完成相关回归与规则检查。 | 通过验证再保存检查点并继续。失败停在当前阶段修复，影响扩大返回阶段 5。 |
| 交付阶段 | 8. 回归测试与质量审查。按风险组合六类验证、代码审查、真实路径 QA 与 CI。 | 新增行为和旧行为均有验证证据，满足项目合并条件。 |
| 交付阶段 | 9. 版本交付与规格归档。验收、规格、说明、PR、审批、合并、发布验证、归档和状态更新。 | 实际交付范围、规格和任务状态一致，发布后指标与回退条件明确。 |
| 交付后及按需 | 10. 工程经验沉淀与体系更新。知识、Rules、Skills、Workflow、Tests、CI、ADR。 | 已验证经验可检索复用，下一轮任务读取相关经验。 |

普通 Bug、增量功能、架构重构、性能优化和系统迁移的具体调用路径见十阶段参考。分级、单任务执行与专项 skill 选择已包含在十阶段流程中。代码检查点、数据备份和外部状态恢复分别设计与验证。

## 安装与接入

### 判断项目类型

安装前先确认目标项目属于哪类（问用户，或查看目录是否有代码与 Git 提交历史）：

- **Greenfield（新项目）** 先选择所需能力组合。原有三包提供专项与执行能力；完整七阶段流程还需配置产品、规格和任务管理工具或等价方式。
- **Brownfield（历史项目）** 安装基础三包和存量专项 skills。按历史项目十阶段流程接管并执行后续任务。
- **仅更新工作流** 复用已有工具和项目结构，直接进入项目入口合入步骤。

## 基础三包（两类项目都装）

| 包 | 来源 | Skills |
|---|---|---|
| Agent Skills | `addyosmani/agent-skills` | git-workflow-and-versioning, api-and-interface-design, context-engineering, documentation-and-adrs, ci-cd-and-automation, security-and-hardening, performance-optimization |
| Matt Pocock | `mattpocock/skills` | setup-matt-pocock-skills, grill-with-docs, domain-modeling, codebase-design, ask-matt, writing-for-agents |
| Superpowers | `obra/superpowers` | using-superpowers, brainstorming, writing-plans, executing-plans, test-driven-development, systematic-debugging, verification-before-completion, requesting-code-review, receiving-code-review, subagent-driven-development, dispatching-parallel-agents, using-git-worktrees, finishing-a-development-branch, writing-skills, diagnosing-superpowers |

Matt Pocock 包中排除 `grill-me` 和 `grilling`（上游版本会覆盖本地合并版 grill-me）。

## Brownfield 历史项目分支

1. **基础三包照装**（同上）。
2. **额外安装历史项目专项 skills**：
   - `addyosmani/agent-skills`：source-driven-development, doubt-driven-development, incremental-implementation, planning-and-task-breakdown, code-review-and-quality, deprecation-and-migration, code-simplification
   - `mattpocock/skills`：improve-codebase-architecture
   - 按需加选（用户提出再做）：browser-testing-with-devtools, accessibility-engineering, observability-and-instrumentation, shipping-and-launch
3. **可选 OpenSpec 接入**：经用户确认后执行 `npx --yes @fission-ai/openspec init --tools <agent>`（qoder-cn 用 `--tools qoder-cn`），建立项目级 `openspec/` 增量变更目录。openspec-* 的 skills 若用户级已有则不重复装。

## 将工作流合入项目入口

当请求包括接入或更新工程工作流时，先读取所选项目分支的流程文件和现有仓库规则。为 Greenfield 读取并合入七阶段完整流程，明确每阶段输入、工具、产物、门禁和下一阶段。为 Brownfield 读取并合入十阶段流程，区分首次接管和每次任务，包含各阶段产物、门禁与专项路径。单任务闭环用于工程执行阶段，分级和专项路由按任务应用。将项目实际的构建与验证命令、文档位置、任务系统和已启用门禁补进规则。模板引用应在目标仓库内可用。较长的项目工作流可放入现有工程文档目录，由主体入口指向。只配置安装时按用户授权处理入口写入。

- 检查项目根目录的 `AGENTS.md` 和 `CLAUDE.md`。主体优先级为用户指定、现有权威正文、`AGENTS.md`。先解析已有索引、导入或软链接。Qoder 默认入口使用大写 `AGENTS.md`，遇到已有大小写变体时先确认实际文件名和加载配置。
- 预览主体、合入位置和另一入口的指向。按已有授权执行，原有 Brownfield 首次接入在预览后确认写入。已有同类规则原地更新，保留项目独有规则。两份均有正文时，先检查独有规则和冲突，无法判断的冲突交由用户决定。
- 另一份入口指向主体。主体为 `AGENTS.md` 时，`CLAUDE.md` 使用 `@AGENTS.md` 导入；主体为 `CLAUDE.md` 时，`AGENTS.md` 写明先读取 `CLAUDE.md`。复用已验证的指向，并避免通过软链接意外覆盖源文件。
- 写入后检查唯一正文、相对路径、引用目标和循环引用，以及执行记录路径与恢复要求。区分 Claude Code 导入与 Qoder 主动读取，实测后才报告加载已验证。
- BMAD、Spec Kit、GStack、Task Master、GSD、Compound 等为可选能力。基础安装沿用清单。只有用户授权对目标项目接入对应工具时才安装，并在执行前核对所用版本支持的入口。

## 安装命令

```bash
npx --yes skills add <来源仓库> --skill <技能名...> --agent <agent> --copy -y
```

三个来源各跑一条命令（一个包内的技能合并进同一条）。不要追加任何未在本文件出现的 flag。

## 安装步骤

1. **确认目标项目**：解析用户提供的项目目录，缺失时询问。确定后按“执行记录与中断恢复”读取或初始化记录，登记本次安装接入执行段。
2. **确定 agent 与项目类型**：agent 默认 `qoder-cn`；项目类型按上文分流判断。
3. **检查同名冲突**：目标目录中已存在的同名 skill 必须从安装清单剔除，绝不覆盖；结果中注明跳过了哪些。
4. **执行安装**（项目级）。如任务包含接入工作流，继续执行项目入口合入步骤。
5. **汇报结果**。报告各包实际装入数、跳过项和锁文件位置。写入工作流时报告适用分支、主体、另一入口的指向和验证状态。某包失败时报告退出码，并检查部分改动再决定是否重试。

## 目录对照

| agent | 项目级 | 全局 |
|---|---|---|
| qoder-cn | `<项目>/.qoder/skills/` | `~/.qoder-cn/skills/` |
| claude-code | `<项目>/.claude/skills/` | `~/.claude/skills/` |

其他 agent 的落盘目录由 Skills CLI 自行决定。

## 硬性规则

- **只装项目级**：除非用户明确要求，禁止使用 `-g` 装到用户级目录（用户规则 2026-12-02）。
- **保留已有内容**：目标目录已有同名 skill 一律跳过，除非用户点名要求更新。双入口的现有规则和用户修改按确认后的方案保留或合入主体。
- **真实汇报**：只报告实际执行过的命令和结果，不虚构安装成功；未安装的工具（BMAD、GStack、GSD、Compound、Task Master）不得声称已执行。
