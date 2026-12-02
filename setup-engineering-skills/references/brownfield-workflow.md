# 历史项目迭代的十阶段流程

## 执行前读取进度

先按技能入口“执行记录与中断恢复”的规则，读取 manifest／项目入口指定的执行记录，新建默认路径为 `.viberigor/state/workflow-state.md`；已有 `.agent/workflow-state.md` 或等价位置时复用登记，不另建。本文件适用历史项目的十阶段流程，首次接管与每次增量任务分别建执行段。先核验未完成步骤的实际状态，再恢复本次阶段。

只配置本流程时，完成项目化的流程正文与交接即可，不自动启动业务研发。由 VibeRigor 组合接入时，阶段 2 的规则建设交给后续 repo-rule-system 实际实施；本文保留研发阶段语义，不在 setup 配置阶段重复实施规则体系。共享文件写入遵守本包 project-contract 协议。

生成任何工程文档前读取项目已登记的产物路径协议。配置时根据本包 [产物路径协议](artifact-paths.md) 生成项目版，并将本段替换为真实项目引用。首次接管的共有资料归 project 范围，后续独立需求按稳定 ID 聚合；调用第三方 Skill 明确交接具体输出路径，跨会话复用已有需求。原生变更目录直接登记，不复制第二套。

每阶段开始时将其展开为可核验步骤，执行前登记进行中，每步结束保存结果、产物、验证证据和下一动作。阻塞或待确认时保存恢复条件，阶段通过时记录门禁证据。将本分支配置到项目时，同时写入入口中的恢复规则和实际记录路径。


## A. 首次接管

### 1. 代码库扫描与项目理解

输入为已有仓库、文档、配置、运行脚本与 Git 历史。

- 有 BMAD 时使用 `bmad-project-context` 整理项目环境。用 `source-driven-development` 沿真实代码追踪核心流程，识别产品定位、技术栈、目录职责、启动入口、业务链路、数据流、外部服务、构建测试部署方式及已知问题。
- 用 `context-engineering` 组织上下文，结合 Git log、blame、diff 还原演进。用 `doubt-driven-development` 验证会影响后续决策的关键推断，用 `grill-with-docs` 澄清历史业务和特殊约束。
- 本阶段进行分析，接管期间发现的业务问题先记录到后续任务。

产物为项目概况、代码地图、技术栈、开发环境与未验证事项，复用已登记的 onboarding 文档；没有既有位置时归入 `.viberigor/artifacts/project/context/`，按实际内容建文件。门禁为能定位核心功能、解释主链路、指出构建测试方式，并区分已验证信息与未知事项。

### 2. 架构还原与工程上下文

输入为阶段 1 的代码地图、已有架构材料和关键未知事项。

- 用 `improve-codebase-architecture` 分析现有模块职责、依赖、业务与基础设施耦合、公共边界和可测试性，将技术债务留作治理候选。
- 用 `api-and-interface-design` 还原现有契约，用 `documentation-and-adrs` 记录已确认的架构决策、选型原因、业务限制和兼容要求。缺少依据的历史原因标明待确认。
- 建立三层工程约束，项目入口负责全局规则与路由，目录规则负责模块约束，Tests、Lint、Hooks、CI 负责确定性检查。记录每项门禁实际启用状态。

产物为架构概况、模块与数据流、领域模型、接口契约、ADR 和必要的项目／模块规则。门禁为后续修改能找到对应契约和工程约束。复用现有位置，按实际需要补文档。

### 3. 测试基线与质量门禁

输入为现有运行环境、工程命令和阶段 2 的关键契约。

- 执行相关构建、类型、Lint、单元、集成、端到端、接口、性能与安全检查，记录版本、命令、环境、结果及未运行原因。按项目风险选择基线范围。
- 按需要使用 `ci-cd-and-automation`、`performance-optimization`、`security-and-hardening`、`git-workflow-and-versioning` 与浏览器只读 QA 能力。已有失败记录具体用例、错误位置、日志与环境。
- 缺少保护的关键模块可补特征测试。收集代表输入与当前输出，确认在原代码通过后再修改。当前行为是否属于待修复缺陷，须在变更需求中明确。
- 非退化检查对比具体失败身份、位置与环境。性能采用可比较的工作负载和测量条件，定义可接受阈值。

产物为测试基线、已知失败、必要的性能基线、质量门禁及关键特征测试。门禁为可以判断后续结果是否新增退化，受阻检查有明确的覆盖缺口。至此结束首次接管。

## B. 每次任务的增量研发

### 4. 需求理解与任务分级

输入为新需求、Bug、重构或其他工程任务，以及相关项目上下文。

- 澄清范围、期望行为、需保留的行为和验收条件。Bug 优先 `systematic-debugging`，已有业务需求用 `grill-with-docs`，方案比较用 `brainstorming`。重大产品变动按需进入产品评审或 PRD 工作流。
- 复杂度 C0–C4 从微小、局部、独立模块、跨模块到系统级。风险 R0–R4 从低风险、局部可恢复、公共契约或核心业务、权限数据或生产稳定性到高影响且难恢复。约束等级取较高值 `L = max(C, R)`，这是本工作流的分级规则。
- L0 做基础验证，L1 做专项处理与局部回归，L2 明确规格、计划和评审，L3 补影响评审与分阶段验证，L4 需要迁移、恢复和项目级依赖计划。具体约束见本阶段下表。

产物为任务类型、复杂度与风险依据、验收条件、所选路径。轻量任务在后续阶段保留必要检查，可将结果直接写入任务记录。

| 等级 | 需要落实的流程 |
|---|---|
| L0 | 确认目标，直接修改，做相关基础检查。 |
| L1 | 定义验收，定位局部影响，做相关测试。Bug 修复补足可复发场景的回归证据。 |
| L2 | 明确功能规格和已有行为边界，写实施计划，执行相关回归与审查。有正式 OpenSpec 变更时在其内维护规格、方案和任务。 |
| L3 | 审查影响、兼容策略和阶段计划，确认公共契约或核心行为变更，定义各阶段验证与恢复点。 |
| L4 | 确认目标、迁移顺序、兼容窗口、上线验证、停止条件及回退路径。不可逆步骤前单独核对授权和恢复条件。 |

### 5. 变更影响分析与方案设计

输入为明确的任务、相关代码、现有契约及基线。

- 按相关性检查直接修改、上下游调用、API／事件／数据格式、存量数据、缓存／会话／执行状态、性能、安全、测试及失败后的恢复。
- OpenSpec `explore` 可承载探索。模块边界用 `improve-codebase-architecture`，接口用 `api-and-interface-design`，迁移用 `deprecation-and-migration`，安全与性能用相应专项 skill，关键推断用 `doubt-driven-development` 验证。
- 跨模块或高风险方案按需用 GStack `plan-eng-review` 评审，并明确兼容策略、回归范围、恢复点与停止条件。公共契约、核心架构及高风险取舍需要确认后实施。

产物为影响、技术方案、回归与回退计划，可合入同一份 OpenSpec `design.md`。门禁为范围、契约影响、主要风险和验证方式明确。

### 6. 增量规格与实施计划

输入为已明确的需求、影响分析和技术方案。

- 正式功能变更可用 OpenSpec `explore → propose`。`proposal.md` 解释原因，`design.md` 记录方案与影响，`tasks.md` 列任务，变更中的 `spec.md` 定义行为增删改。方案经相应确认后实施。
- 用 `writing-plans` 按需要配合 `planning-and-task-breakdown`，将变更拆成独立可验证步骤，每项说明范围、依赖、验收条件、测试方法及检查点。调用时指定本需求已登记的 plan 路径；已有 OpenSpec 等原生任务／方案时分工引用，不重复生成同义计划，也不沿 Skill 默认值另建文档目录。
- 普通功能复用 OpenSpec 任务列表。大量并行、跨变更依赖或多 Agent 调度需要时才接入 Task Master，关联现有任务，指定执行状态的权威来源。

产物为增量规格和可执行计划。门禁为下一任务的依赖已满足，修改与验证边界明确。

### 7. 隔离开发与阶段验证

输入为任务及其关联规格、方案、验收条件和基线。

1. 读取相关上下文与工程经验，复查当前实现、工作区改动和基线。
2. 需要隔离时用 `using-git-worktrees`，按项目约定和授权建立恢复点。
3. 用 `executing-plans` 或授权的 `subagent-driven-development` 执行计划。用 `incremental-implementation` 小步修改，按需要通过 `test-driven-development` 补测试并实现。
4. 跑新增行为测试、相关回归和规则检查，用 `verification-before-completion` 核对结果。异常先 `systematic-debugging` 定位，失败留在本阶段修复并复验。
5. 阶段通过后记录验证证据与检查点，按授权保存提交，再进入下一任务。影响扩大时返回阶段 5，规格变化时更新阶段 6。

长周期跨会话任务可选 GSD 的 Discuss、Plan、Execute、Verify、Ship 阶段流程。单任务确定一个主编排器，OpenSpec 管理规格和变更记录。

恢复至检查点时保护用户已有修改。代码检查点用于代码恢复，数据库、生产数据和外部系统状态需要单独的备份与恢复方案。产物为各阶段实现、测试、验证证据与可识别的恢复点。

#### 阶段内遇到具体问题时的 Skill 选择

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

## C. 交付与持续演进

### 8. 回归测试与质量审查

输入为全部阶段实现、当前差异、验收条件及原有基线。

- 按风险覆盖六类验证，静态检查、单元、集成、兼容性回归、端到端、性能／安全／稳定性。对比具体历史失败与新增失败。
- 选 `requesting-code-review`、GStack `review` 或 `code-review-and-quality` 承载审查。检查需求、改动范围、架构边界、行为和接口兼容、数据安全、异常覆盖和可维护性。
- Web 产品按需用 GStack `qa-only / qa` 或 `browser-testing-with-devtools` 走核心及新增用户路径；专项验收使用性能、安全、无障碍能力。
- 执行项目实际配置的 Hooks、CI 和必需检查。新增失败返回阶段 7，需求与设计问题返回阶段 4–6。记录受阻检查及其覆盖缺口。

产物为验收、回归、审查、QA 和 CI 证据。门禁为约定检查满足且新增退化已处理，达到项目要求后才进入合并发布。

### 9. 版本交付与规格归档

输入为通过验收的变更、评审结论和交付授权。

按项目约定执行，功能验收与回归 → 更新权威规格 → 变更说明 → PR → CI 与审批 → 合并 → 发布及部署后验证 → 变更归档 → 更新任务状态。不同步骤的实际进度分别记录。

按已接入能力调用 GStack `gstack-ship`、`git-workflow-and-versioning`、`shipping-and-launch`、`ci-cd-and-automation`。使用 OpenSpec 的正式变更按版本支持同步并归档；接入 Task Master 时关联更新状态。生产发布关注错误率、业务成功率、延迟和回退条件，可用 `observability-and-instrumentation`。

产物为发布记录、规格、变更说明、归档和准确任务状态。必要审批或发布步骤受阻时说明当前交付范围。

### 10. 经验沉淀与体系更新

输入为本次任务已验证的根因、方案与决策。

用 Compound `ce-compound` 或现有知识流程记录现象、根因、解法、验证证据和预防机制。按内容分别更新知识文档、目录规则、项目入口、可复用 skills、Workflow、测试、Lint／Hooks／CI 或 ADR。`documentation-and-adrs`、`context-engineering`、`writing-skills` 和 `bmad-project-context` 按更新对象选用。

产物优先复用已登记的既有位置；无既有位置时经验归本需求 `knowledge.md`，跨需求共享的架构／上下文归 artifacts/project。第三方调用遵守产物协议，不自行另建按工具命名的平行知识目录。后续任务检索并引用原文。下一轮回到阶段 4，系统上下文或基线有变化时更新阶段 1–3 的相关部分。

## 按任务类型选择执行路径

| 任务 | 路径与验收重点 |
|---|---|
| 常规 Bug | `systematic-debugging` → 复现与根因 → 失败测试 → 最小修复 → 完成前验证与相关回归 → 按授权提交。范围内修复对应阶段 4–9。 |
| 增量功能 | `grill-with-docs` → OpenSpec 探索 → 影响分析 → 提案 → 实施计划 → 按需隔离 → TDD 与增量实现 → 审查、回归、CI → 交付与归档。 |
| 架构重构 | 架构与耦合分析 → 特征测试 → 接口影响分析 → 方案评审 → 分阶段重构与检查点 → 完整回归 → ADR。按确定的行为契约验收。 |
| 性能优化 | `performance-optimization` → 可比较的 Benchmark 基线 → Profiling → 瓶颈与方案 → 小步实施 → 同条件复测 → 功能回归 → 沉淀结果。 |
| 系统迁移 | `deprecation-and-migration` → 技术与兼容方案 → OpenSpec 变更 → 必要时 Task Master 依赖管理与 GSD 阶段执行 → 数据验证与回归 → 按方案灰度 → 部署验证与恢复准备。 |

## 工具接入顺序

文章建议先用 Agent Skills、OpenSpec、Superpowers跑通核心增量闭环，再按需要补 Matt Pocock、GStack、Compound 的治理与交付能力。复杂产品或长周期任务再评估 BMAD、Spec Kit、Task Master、GSD。

配置时记录可用、缺失及替代能力，沿用仓库布局和框架原生目录。入口规则承担流程指引，实际检查与拦截能力由已启用的程序门禁提供。工具安装和跨框架联合运行分别验证与汇报。

## 本分支的工程产物归属与交付记录

项目理解、架构、基线和历史失败沿用现有工程文档位置。OpenSpec 的正式变更集中维护提案、方案、增量规格和任务，影响分析与回退说明可并入设计文档。任务简单时由变更任务列表管理，复杂依赖接入 Task Master 时明确状态权威来源并关联原任务。选定执行流程引用同一份任务和规格，评审意见写回对应产物，经验归入已有知识目录。

交付说明实际修改、验证命令和结果、历史失败、新增问题和未覆盖范围。按影响更新规格、文档、状态与发布记录。可确定性验证的规则落实到 Tests、Lint、Hooks 或 CI，记录实际启用情况。提交、合并、发布按授权及项目规则执行，生产和外部状态恢复采用独立验证过的方案。
