# Engine：能力对照、自动推进与阶段确认

维护源是 `viberigor/references/engine.md`。Engine 是主执行者照本文履行的职责：按阶段自动选 Skill、推进、在阶段结束时交给人确认。

工程流程文档只写**能力**（如“需求澄清”“实施计划”）。能力对应哪个 Skill、真实名称是什么，只在本文的对照表里维护；上游改名时只改这一处。

配置工作流时，setup 把本文项目化到 `.viberigor/workflow/engine.md`：对照表只保留项目里实际装上的行，并填入项目的真实路径。

## 自动推进

1. 读执行记录，定位当前阶段和步骤。
2. 按工程流程取得本步需要的能力，在对照表里查到 Skill 并调用。调用名在 Claude Code 里是 `/名称`，在 Codex 里是 `$名称`。
3. 把产物写到本需求目录，在步骤表登记所用 Skill、产物和验证证据。
4. 本阶段的固定产物齐全且验证通过后，输出阶段小结并停下等用户确认。
5. 用户确认后进入下一阶段。

阶段进行中遇到以下情况立即停下询问用户：需求或验收有歧义、发现与已确认方案矛盾的事实、要改公共接口或核心架构、验证失败且同一方法已重试无果、需要推送、合并、发布或改线上数据。

## 阶段小结

每个阶段结束时固定输出四项，然后等待用户说“继续”或提出修改：

1. **产物**：本阶段生成或更新的文件及路径。
2. **验证**：实际运行的命令或检查，以及结果。
3. **未解决**：遗留问题、未覆盖的范围、需要用户决定的事项。
4. **下一阶段**：将要做什么、会用到哪些能力。

L0 和 L1 任务整个任务只输出一次小结。

## 能力对照表

核对日期 2026-12-03。名称来自各框架的官方文档和源码，尚未在目标环境实际运行；首次接入时以实际安装结果为准，发现不符就更新本表。

### 需求与产品

| 能力 | Skill | 来源 | 何时用 |
|---|---|---|---|
| 需求澄清 | `grill-with-docs` | Matt Pocock | 需求、范围或验收不清楚 |
| 方案比较 | `brainstorming` | Superpowers | 目标清楚，有多个可选方案 |
| 产品定位 | `office-hours` | GStack | 新产品定位、核心价值和 MVP |
| 产品简报 | `bmad-product-brief` | BMAD | 新项目阶段 1 |
| PRD | `bmad-prd` | BMAD | 新项目阶段 1 |
| UX 设计 | `bmad-ux` | BMAD | 新项目阶段 1 |
| 产品评审 | `plan-ceo-review` | GStack | PRD 完成后的评审点 |

### 理解现有代码

| 能力 | Skill | 来源 | 何时用 |
|---|---|---|---|
| 源码追踪 | `source-driven-development` | Agent Skills | 沿真实代码还原行为和调用链 |
| 假设验证 | `doubt-driven-development` | Agent Skills | 会影响决策的推断需要交叉验证 |
| 上下文整理 | `context-engineering` | Agent Skills | 组织项目资料 |
| 项目上下文 | `bmad-project-context` | BMAD | 需要 BMAD 格式的项目上下文 |

### 架构与规格

| 能力 | Skill | 来源 | 何时用 |
|---|---|---|---|
| 领域建模 | `domain-modeling` | Matt Pocock | 统一术语、实体和关系 |
| 整体架构 | `bmad-architecture` | BMAD | 新项目阶段 2 |
| 模块设计 | `codebase-design` | Matt Pocock | 新建模块的职责与依赖 |
| 存量架构分析 | `improve-codebase-architecture` | Matt Pocock | 分析现有模块的耦合与边界 |
| 接口设计 | `api-and-interface-design` | Agent Skills | 公共契约或跨模块数据格式变化 |
| 决策记录 | `documentation-and-adrs` | Agent Skills | 重要决策需要留档 |
| 工程评审 | `plan-eng-review` | GStack | 跨模块或高风险方案的评审点 |
| 工程原则 | `speckit-constitution` | Spec Kit | 新项目阶段 2，一次 |
| 功能规格 | `speckit-specify` | Spec Kit | 新项目首版的每个功能 |
| 规格澄清 | `speckit-clarify` | Spec Kit | 紧接功能规格 |
| 技术方案 | `speckit-plan` | Spec Kit | 紧接规格澄清 |
| 任务生成 | `speckit-tasks` | Spec Kit | 新项目阶段 3 |
| 一致性检查 | `speckit-analyze` | Spec Kit | 任务生成之后 |
| 增量探索 | `openspec-explore` | OpenSpec | 增量需求的探索 |
| 增量提案 | `openspec-propose` | OpenSpec | 形成提案、设计、规格变更和任务 |
| 增量实施 | `openspec-apply-change` | OpenSpec | 提案确认后 |
| 规格同步 | `openspec-sync-specs` | OpenSpec | 交付后把变更并入正式规格；不在默认配置里，需单独启用 |
| 变更归档 | `openspec-archive-change` | OpenSpec | 交付完成后 |

### 任务与计划

| 能力 | Skill | 来源 | 何时用 |
|---|---|---|---|
| Epic 与 Story | `bmad-create-epics-and-stories` | BMAD | 新项目阶段 3 |
| 迭代规划 | `bmad-sprint-planning` | BMAD | 新项目阶段 3 |
| 任务状态库 | `add_task`、`add_subtask`、`add_dependency`、`validate_dependencies`、`next_task`、`set_task_status` | Task Master（MCP 工具） | 任务多、依赖复杂时登记任务、排依赖、取下一个任务 |
| 实施计划 | `writing-plans` | Superpowers | 把任务细化为可验证步骤 |
| 任务拆解 | `planning-and-task-breakdown` | Agent Skills | 主要困难是跨模块任务依赖 |

Task Master 只作状态库使用：任务由主执行者自己拆解，再用 `add_task` 的手工字段（`title`、`description`、`details`、`dependencies`、`priority`）写入。它需要调用模型的功能（`parse_prd`、`expand_task`、`analyze_project_complexity`）不使用，因此不配置模型提供方。

### 实施

| 能力 | Skill | 来源 | 何时用 |
|---|---|---|---|
| 计划执行 | `executing-plans` | Superpowers | 默认 |
| 增量实现 | `incremental-implementation` | Agent Skills | 修改存量行为，需要小步切分 |
| 子 Agent 执行 | `subagent-driven-development` | Superpowers | 用户已授权且任务可独立验证 |
| 测试驱动 | `test-driven-development` | Superpowers | 需要测试覆盖的行为 |
| 调试 | `systematic-debugging` | Superpowers | 缺陷或验证失败 |
| 长周期编排 | `gsd-plan-phase`、`gsd-execute-phase`、`gsd-verify-work` | GSD | 仅在用户选择 GSD 作主编排器并已安装时 |

### 专项

| 能力 | Skill | 来源 |
|---|---|---|
| 代码简化 | `code-simplification` | Agent Skills |
| 迁移 | `deprecation-and-migration` | Agent Skills |
| 性能优化 | `performance-optimization` | Agent Skills |
| 安全加固 | `security-and-hardening` | Agent Skills |
| 流水线 | `ci-cd-and-automation` | Agent Skills |
| 可观测性 | `observability-and-instrumentation` | Agent Skills |
| 无障碍 | `accessibility-engineering` | Agent Skills |

### 验证与交付

| 能力 | Skill | 来源 | 何时用 |
|---|---|---|---|
| 完成前验证 | `verification-before-completion` | Superpowers | 每个阶段门禁和声称完成之前 |
| 代码审查 | `requesting-code-review` | Superpowers | 默认 |
| 存量审查 | `code-review-and-quality` | Agent Skills | 历史项目的系统性回归与范围审查 |
| 处理审查意见 | `receiving-code-review` | Superpowers | 收到审查意见后 |
| 真实路径 QA | `qa` | GStack | Web 产品，允许边测边改 |
| 只读 QA | `qa-only` | GStack | Web 产品，只报告不修改；需额外启用 |
| 浏览器测试 | `browser-testing-with-devtools` | Agent Skills | GStack 未安装时的真实路径 QA |
| Git 与版本 | `git-workflow-and-versioning` | Agent Skills | 提交、分支、PR、版本 |
| 交付发布 | `gstack-ship` | GStack | PR、合并、部署 |
| 上线准备 | `shipping-and-launch` | Agent Skills | 需要上线检查和回退条件 |
| 经验沉淀 | `ce-compound` | Compound Engineering | 把已验证的经验写入本需求的 `knowledge.md` |

### GStack 未安装时的替代

GStack 只能装到用户级，用户不同意安装时按下表替代，并在执行记录里写明。

| 能力 | 替代 |
|---|---|
| 产品定位、产品评审 | `brainstorming` |
| 工程评审 | `requesting-code-review` |
| 真实路径 QA、只读 QA | `browser-testing-with-devtools` |
| 交付发布 | `git-workflow-and-versioning` 加项目自己的发布流程 |

## 框架版本

| 框架 | 核对版本 | 说明 |
|---|---|---|
| Agent Skills | `addyosmani/agent-skills@e997ac5` | Skills CLI 安装 |
| Matt Pocock | `mattpocock/skills@fe3b143` | Skills CLI 安装 |
| Superpowers | `obra/superpowers@22f0b46` | Skills CLI 安装 |
| OpenSpec | 2.3.0 | 跟最新版 |
| Spec Kit | 1.4.7 | 跟最新版 |
| BMAD | 6.12.x | 锁定 v6；v7 改了技能和产物形态，待单独迁移 |
| GStack | 1.106.x | 用户级安装，需用户同意 |
| Task Master | 0.43.x | 只作状态库 |
| Compound Engineering | 3.40.x | 插件形式 |
| GSD | `@opengsd/gsd-core` 1.24.x | 默认不装 |

## 选择规则

- 一个问题用一个主 Skill，由它统一修订产物。辅助 Skill 只给意见，由主 Skill 落到产物上。
- 换主 Skill 的条件只有三种：Skill 不可用、任务性质变了、证据表明当前方法推进不下去。换之前把已有成果和原因写进事件历史，接任的 Skill 在原产物上继续。
- 多个 Skill 的意见冲突时，按需求、代码现状、接口契约和测试结果裁决；证据不足或涉及重要取舍时询问用户。
- 表里的 Skill 调用失败时，先核对安装和名称；确实不可用且表里有替代就用替代，否则停下询问用户。
