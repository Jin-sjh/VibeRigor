# Greenfield 从 0 到 1 的七阶段流程

## 执行前读取进度

先按技能入口“执行记录与中断恢复”的规则，读取 manifest／项目入口指定的执行记录，新建默认路径为 `.viberigor/state/workflow-state.md`；已有 `.agent/workflow-state.md` 或等价位置时复用登记，不另建。本文件适用新项目的七阶段流程，首版及后续增量按本次执行范围分别建执行段。先核验未完成步骤的实际状态，再恢复本次阶段。

只配置本流程时，完成项目化的流程正文与交接即可，不自动进入产品研发。由 VibeRigor 组合接入时按主入口交接后续规则模块，共享文件的写入遵守本包 project-contract 协议。

开始任何生成文档的阶段前，读取项目已登记的产物路径协议；配置阶段依据本包 [产物路径协议](artifact-paths.md) 生成项目版，并将本段替换为该项目真实引用。项目共有资料复用 project 范围；独立需求使用稳定 ID 的单一目录，调用每个 Skill 时传入具体输入／输出文件路径。原生规格目录登记复用，不复制；阶段产物不是额外创建整套文档的要求。

每阶段开始时将其展开为可核验步骤，执行前登记进行中，每步结束保存结果、产物、验证证据和下一动作。阻塞或待确认时保存恢复条件，阶段通过时记录门禁证据。将本分支配置到项目时，同时写入入口中的恢复规则和实际记录路径。


本流程按用户提供的《AI Coding 工程化实战》组织。配置到项目时，保留阶段顺序、输入输出和工具交接。下列命令是文章使用的入口名称，安装与执行时须核对目标版本。阶段可以采用已确认的等价产物，工具缺失时先标明能力缺口与替代方式。

## 1. 产品构想、需求分析与 PRD

输入为用户的产品构想或已有需求材料。

1. 用 `grill-me` 深度追问目标用户、核心场景、问题与范围。已有文档时选 `grill-with-docs`。本地合并版优先复用。
2. 用 GStack `/office-hours` 分析产品定位、机会、核心价值与 MVP。
3. 用 BMAD `bmad-product-brief` 整理产品简报，`bmad-prd` 形成 PRD，`bmad-ux` 定义交互与用户流程。
4. 用 GStack `/plan-ceo-review` 评审价值、范围、优先级及复杂度，将结论写回产品材料。
5. 用户确认产品目标、MVP 和核心需求后进入阶段 2。评审发现产品问题时返回本阶段修订。

交接产物为产品简报、PRD、UX 与产品评审结论。PRD 包含背景与目标、目标用户和场景、功能及非功能需求、用户故事、MVP、优先级和验收标准。路径沿用 BMAD 原生产物位置，其他文档通过引用关联。

## 2. 系统架构与功能规格

输入为已确认的 PRD 和 UX。

1. 用 `domain-modeling` 统一领域术语、实体、职责与关系。
2. 用 BMAD `bmad-architecture` 完成整体架构、技术选型、模块划分、数据与控制流、部署、安全、性能和扩展性设计，记录关键 ADR。
3. 用 `codebase-design` 定义模块职责、代码结构和依赖，用 `api-and-interface-design` 明确 API、事件和数据契约。
4. 用 Spec Kit `speckit.constitution` 定义工程原则，针对功能依次执行 `speckit.specify`、`speckit.clarify`、`speckit.plan`，形成规格与功能级技术方案。
5. 用 GStack `/plan-eng-review` 评审技术取舍、耦合、风险与可测试性。核心模块边界、接口契约和关键决策明确并经用户确认后进入阶段 3。

交接产物为领域模型、系统架构、模块设计、技术栈、接口契约、ADR、工程原则及各功能的 `spec.md`、`plan.md`。BMAD 的系统架构供 Spec Kit 引用。完整的 `speckit.analyze` 留到阶段 3 生成任务后执行。

## 3. 任务拆解与研发排期

输入为 PRD、系统架构和功能规格、技术方案。

1. 用 BMAD `bmad-create-epics-and-stories` 将业务范围组织成 Epic 和 Story。
2. 用 Spec Kit `speckit.tasks` 为功能生成实施任务，再用 `speckit.analyze` 检查规格、方案与任务是否一致。冲突回到对应文档修订后重新检查。
3. 将已有任务关联并整理到 Task Master，指定其管理执行状态。每项任务可追溯需求、Epic、模块、依赖、优先级及验收标准。采用已有任务系统时明确等价映射。
4. 按需要用 `analyze_project_complexity` 评估复杂度，`expand_task` 细化复杂任务，`validate-dependencies` 检查依赖。已有任务时复用，`parse_prd` 适用于尚缺初始任务的情形。
5. 用 BMAD `bmad-sprint-planning` 做迭代规划，GitHub Projects 承载里程碑、负责人和日历排期。排期考虑产能、评审、测试与缓冲。
6. 用 Task Master `next_task` 取得依赖已满足的任务，连同需求、规格、方案和验收条件交给阶段 4。

交接产物为 Epic／Story、功能任务、依赖关系、任务状态与排期，以及下一项可执行任务。任务状态由选定任务系统维护，Spec Kit 任务和 Projects 记录关联同一任务。Agent 并行规划另行考虑依赖与文件冲突。

## 4. AI Coding 工程开发

输入为阶段 3 选出的任务及其关联需求、技术方案和验收标准。

常规任务以 Superpowers 为主执行流程。先读取关联材料，用 `writing-plans` 将任务细化到文件修改、实现步骤和验证方式，显式指定当前需求已登记的 plan 产物路径（无原生权威文件时为需求目录下 `plan.md`），不沿第三方默认位置重复创建。需要隔离时用 `using-git-worktrees`。按授权和依赖选择 `executing-plans` 或 `subagent-driven-development`。用 `test-driven-development` 实现需要覆盖的业务行为，异常和失败交给 `systematic-debugging`。阶段内进行 `requesting-code-review` 与 `verification-before-completion`，评审与验证记录写入本需求已登记产物，按授权保存提交或 PR。

跨会话、长周期复杂任务可选 GSD Core 为主编排器，导入已有需求和方案，按 Discuss、Plan、Execute、Fresh Context、Verify、Ship 推进。入口包括 `gsd-plan-phase`、`gsd-execute-phase`、`gsd-verify-work`。单项任务确定一个主编排器，并引用既有任务与规格。

Git、接口、领域、上下文等专项 skills 只在对应问题出现时加载。实现偏离既定规格时回到阶段 2 或 3 调整，阶段验证失败时留在本阶段修复并复验。

交接产物为实现、相关测试、阶段内评审与验证记录，供阶段 5 做完整交付检查。

### 阶段 4 内的任务分级与执行规则

项目级的产品、架构和任务规划完成后，对当前实施任务按复杂度和风险取较高等级。复杂度 C0–C4 对应微小、局部、独立模块、跨模块、系统级改造，风险 R0–R4 对应低风险、局部可恢复、公共契约或核心行为、权限数据或生产稳定性、高影响且难恢复。

L0 做相关基础检查，L1 明确局部验收并运行相关测试，L2 按功能规格与实施计划做回归和审查，L3 审查跨模块影响并分阶段验证，L4 明确兼容、迁移、停止和恢复方式。首版任务引用阶段 2 的功能规格与阶段 3 的任务，首版后的正式增量按阶段 6 管理。

每项任务开始前确认验收、依赖、现有实现与相关验证基线。每个独立步骤完成后运行相关检查，记录结果与恢复点，再推进后续步骤。工作树用于需要隔离并行改动、工作区冲突或独立环境的情形。新增失败留在当前步骤修复并复验，规格与架构变化返回阶段 2，依赖或任务边界变化返回阶段 3。保护已有工作区修改，数据和外部状态恢复须另行设计。

### 阶段内遇到具体问题时的 Skill 选择

先按阶段确定要解决的问题，选已安装且匹配的一个主 skill，出现下一类问题时再切换。工具缺失时用仓库现有流程完成对应阶段。L0 可以直接完成。

| 情况 | 首选与后续选择 |
|---|---|
| 需求模糊、有业务约束待确认 | 已有需求文档或术语用 `grill-with-docs`。只有初步构想且本地有 `grill-me` 时用它追问。需求明确、实现方案仍需比较时用 `brainstorming`。 |
| 理解存量代码、核实关键假设 | 根据源码追踪行为用 `source-driven-development`。对关键推断做交叉验证用 `doubt-driven-development`。需要把工程命令、索引、惯例或限制整理成可复用上下文时用 `context-engineering`。 |
| 设计领域、模块和契约 | 术语与实体关系用 `domain-modeling`，新模块职责与边界用 `codebase-design`，存量耦合诊断用 `improve-codebase-architecture`，公共接口用 `api-and-interface-design`，重要决策记录用 `documentation-and-adrs`。 |
| 方案已定、需要规划 | 拆成有验证步骤的实施计划用 `writing-plans`。偏重跨模块依赖与任务边界时可用 `planning-and-task-breakdown`，产物合入同一份计划。 |
| 开始执行 | 已有实施计划用 `executing-plans`；需要划分可独立验证的存量修改，用 `incremental-implementation`。需隔离工作区时用 `using-git-worktrees`。并行或子 Agent 执行须符合当前授权与任务依赖。 |
| Bug、失败或异常 | 用 `systematic-debugging` 诊断，确定预期行为后用 `test-driven-development` 补能观察到失败的回归场景。 |
| 重构或专项工作 | 局部可读性用 `code-simplification`。接口下线和数据迁移用 `deprecation-and-migration`。性能基线与瓶颈用 `performance-optimization`，权限与安全检查用 `security-and-hardening`，流水线门禁用 `ci-cd-and-automation`，日志和指标用 `observability-and-instrumentation`，无障碍用 `accessibility-engineering`，真实浏览器路径用 `browser-testing-with-devtools`。 |
| 准备交付 | 用 `verification-before-completion` 核对实际验证。需要发起评审用 `requesting-code-review`，需要系统化检查存量回归与范围用 `code-review-and-quality`，收到意见后用 `receiving-code-review`。 |

## 5. 测试、审查与产品交付

输入为实现、测试、验证记录，以及 PRD／Spec 验收条件。

1. 用 `verification-before-completion` 执行与验收条件对应的验证。
2. 选 `requesting-code-review` 或 GStack `/review` 为本次主审查流程，检查逻辑、兼容性、边界与安全。阶段 4 已有评审时复用并覆盖后续变更。
3. Web 产品用 GStack `/qa` 或已配置浏览器能力走真实用户路径，覆盖核心流程与异常场景。
4. 运行项目 Hooks／CI 的格式、Lint、类型、测试、依赖、安全和构建检查，依据任务范围与项目配置执行。
5. 对照 PRD／Spec 验收。未满足时回到阶段 4；需求或设计存在问题时回到对应阶段。
6. 检查通过且获得相应授权后，使用 GStack `/gstack-ship` 或项目发布流程完成 PR、合并、部署与发布验证。
7. 验收、测试及必要审批满足后，用 Task Master `set_task_status` 更新状态。区分实现完成、发布完成及发布阻塞。

交接产物为验收与 QA 结果、CI 状态、评审结论、发布记录和准确的任务状态，形成首版交付基线。

## 6. 首版交付后的增量需求

输入为已交付版本、新需求及现有权威规格。此时进入增量变更流程。

采用 OpenSpec 时按需执行 `/opsx:explore` 探索，`/opsx:propose` 形成提案、设计、规格与任务，确认变更后 `/opsx:apply` 实施。执行期间引用阶段 4 的专项能力，再完成测试、审查与验收，按版本支持的工作流 `/opsx:sync` 同步规格、`/opsx:archive` 归档，关联更新任务状态。

首版采用 Spec Kit、后续采用 OpenSpec 时，先明确规格的权威位置与衔接方式。交接产物为已验证的变更、同步后的正式规格及变更档案。

## 7. 工程经验沉淀与下一轮改进

输入为开发和交付中已验证的故障根因、有效方案及工程决策。

用 Compound Engineering `/ce-compound` 或项目现有知识流程记录现象、原因、失败尝试、有效方案、验证及预防方法。经验默认保存在本需求 `knowledge.md`；已有权威经验位置时登记复用，不另建 `docs/solutions/`。将实际输出路径传给工具，遇到工具硬性位置约束先核实并登记，不能事后复制一份充当统一。开发下一轮任务前检索并引用相关经验。按需更新入口规则、skills、测试及 CI，并记录自动门禁实际启用情况。

经验可在各阶段产生，经过验证即可沉淀。随后按阶段 6 进入下一轮增量迭代。

## 安装能力与流程配置对齐

文章的核心建设组合为 BMAD、Spec Kit、Task Master、Superpowers，增强组合为 Matt Pocock、Agent Skills、GStack，长周期与持续迭代组合为 GSD、OpenSpec、Compound。配置时逐项报告可用、缺失或采用何种替代。

原有三包安装配置覆盖专项工程 skills 和执行能力。选择文章完整流程时应补充产品、规格、任务管理等阶段的工具接入或明确替代，按授权及对应项目安装说明执行。安装状态、跨工具兼容性与实际验证结果分别记录。

## 本分支的工程产物归属与交付记录

产品与整体架构沿用 BMAD 的权威产物，初始功能规格和方案沿用 Spec Kit，任务执行状态由选定任务系统管理，Projects 管排期并关联原任务。Superpowers 或 GSD 引用同一任务与方案，评审意见写回被评审产物。后续 OpenSpec 变更与原规格明确衔接，经验归入项目知识目录。

交付记录说明实际修改、验证命令和结果、已知失败及覆盖缺口。按影响更新规格、工程文档、任务状态及发布记录。生产发布明确上线检查、指标和回退触发条件，提交、合并、发布按授权及项目规则执行。可确定性验证的规则落实到 Tests、Lint、Hooks 或 CI，并记录实际启用状态。项目级规则进入口，模块特有限制放就近规则。
