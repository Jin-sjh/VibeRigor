# Skill 库重构设计：从改编到原创

状态：已确认 · 日期：2026-12-13

## 1. 意图

VibeRigor 是一套工程规范体系。`vr-onboard`、`vr-workflow-setup`、`vr-rule-system` 把流程、三层规则和 Engine 搭进目标项目，日常开发时流程按阶段调用其余 Skill。这些 Skill 是体系的零件，不是独立产品。

现在 39 个 Skill 里有 35 个复制自四个 MIT 上游（当时记在 UPSTREAM.md，重写完成后改为 [ACKNOWLEDGEMENTS.md](../../ACKNOWLEDGEMENTS.md)），只做了改名和接入流程的小改。这带来三个问题：

1. **不是我们的。** 不能声称原创，也不能以原创身份对外分发或售卖（例如 Agensi 明确拒收重新打包的免费 Skill）。
2. **不贴合流程。** 上游是按各自的体系写的。四个上游拼在一起后有重叠（思考类 4 个、审查类 3 个、设计类 3 个），边界只能靠 Engine 表里一句"何时用"来区分。正文里还要不断插入"VibeRigor 说明"来纠正上游的默认做法。
3. **有空缺。** 代码库扫描、测试基线这些 VibeRigor 独有的工作没有 Skill，由主执行者凭流程文档里的几行描述直接做。

本次重构的目标：按流程职责重新切分 Skill，**只参考上游的思路、从零重写**，形成一套完全属于 VibeRigor、和流程一一对应的原创 Skill 库。

## 2. 目标、非目标、反目标

**目标**

- 每个 Skill 对应流程里的一项能力，职责不重叠，Engine 表一行一个能力。
- 所有 Skill 都是原创文本，经过独立对照检查，不是上游的翻译或改写。
- 方法的实质不打折：上游里真正有用的做法（如 TDD 的红绿循环、调试的根因追踪）用我们的话、按我们的流程完整保留。
- 补上代码库扫描和测试基线两个 Skill。
- 全部完成后，UPSTREAM.md 从"上游映射与许可证"变为"致谢"。

**非目标**

- 不改流程本身：前置阶段、七阶段、分级、门禁、三层规则体系都不动。只有流程文档里能力名和 Skill 名的对应关系会变。
- 不追求 Skill 离开 VibeRigor 也能单独使用（已选方案 A，见第 3 节）。
- 不做英文版。
- 不处理 Agensi 上架。上架卖什么、怎么卖，等重构完成后另行决定。

**反目标（出现了就算失败，即使功能上能跑）**

- 重写后的文本实际上是上游的中文翻译或逐段改写。
- 为了"原创"删掉了上游里有价值的方法，导致流程质量下降。
- Skill 之间互相点名，改一个名字要改一串文件。

## 3. 方案

### 3.1 这批 Skill 为谁写

| 方案 | 做法 | 取舍 |
|---|---|---|
| **A. 为 VibeRigor 写（已选）** | 深度绑定流程，开源免费 | 体系最统一；对外售卖要另做通用版 |
| B. 为单独售卖写 | 每个 Skill 通用、可独立使用 | 能卖，但和上游一样通用，贴合流程的收益没了 |
| C. 两层结构 | 通用正文加"在 VibeRigor 中"一节 | 两边都能用，但更长、维护成本翻倍 |

选 A 的理由：VibeRigor 的产品是规范体系，Skill 是零件。零件的好坏取决于它和流程衔接得好不好。

### 3.2 怎么切分

| 方案 | 做法 | 取舍 |
|---|---|---|
| 1:1 重写 | 35 个照旧逐个重写 | 改动最小，但重叠和边界不清原样保留 |
| **按流程职责重组（已选）** | 先列能力清单，再决定 Skill 怎么切，重叠的合并 | 每个 Skill 对应一个能力；要改 Engine、流程文档和升级说明，已接入的项目要清理旧 Skill |
| 大幅精简 | 只留流程直接调用的，专项全删 | 最轻，但安全、性能类任务没有方法可用 |

## 4. 重组后的 Skill 清单

共 35 个：流程能力 24 个、专项 8 个、搭建体系的 3 个。"来源"一列是重写时**参考思路**的上游，不是复制来源。

### 4.1 需求与方案

| Skill | 能力 | 参考思路 | 职责 |
|---|---|---|---|
| `vr-explore` | 构想探索 | idea-refine、openspec-explore | 想法或问题本身还没想清楚：先发散、再收敛，讨论和调查，不写任何文件 |
| `vr-clarify` | 需求澄清 | grilling | 一次一个问题，追问到范围、验收条件、需保留的现有行为都清楚；已有需求文档时只追问缺口和冲突 |
| `vr-design-options` | 方案比较 | brainstorming | 列出两三个真实方案和取舍，推荐一个，由用户选定；产出 `design.md`，前置阶段写进 `architecture.md` |
| `vr-critique` | 评审 | doubt-driven-development，加 Engine 现有的工程评审清单 | 两种用法：对单个关键推断做反方检查；对 `architecture.md` / `design.md` 按清单做工程评审，按"必须解决、建议解决、可以不管"分级 |

### 4.2 架构与设计

| Skill | 能力 | 参考思路 | 职责 |
|---|---|---|---|
| `vr-domain-model` | 领域建模 | domain-modeling | 整理术语，写 `domain-model.md` |
| `vr-module-design` | 模块设计 | codebase-design、improve-codebase-architecture | 两种用法：新模块的职责、接口和依赖；重构类任务里找出值得加深的存量模块 |
| `vr-interface-design` | 接口设计 | api-and-interface-design | 公共契约和跨模块数据格式；命令行类产品的契约是命令、参数、输入输出、退出码 |
| `vr-decision-record` | 决策记录 | documentation-and-adrs | ADR 的格式和保留规则；检查文档是否已过期 |
| `vr-official-docs` | 依据官方文档 | source-driven-development | 用到框架或库时，做法以官方文档为准并注明出处 |

`context-engineering` 不再单独保留。它讲的"组织规则文件和项目资料"并入 `vr-rule-system` 的正文。

### 4.3 前置阶段（新增）

| Skill | 能力 | 参考思路 | 职责 |
|---|---|---|---|
| `vr-codebase-scan` | 代码库扫描 | 无，原创 | 历史项目前置阶段 1：沿真实代码还原主链路和调用关系，已验证和推断分开标注，写 `overview.md` |
| `vr-test-baseline` | 测试基线 | 无，原创 | 历史项目前置阶段 3、新项目首版交付后：运行构建、类型检查、Lint、全部测试，记录结果和没跑成的原因，补特征测试，写 `baseline.md`；之后每次交付更新 |

### 4.4 规格与任务

| Skill | 能力 | 参考思路 | 职责 |
|---|---|---|---|
| `vr-spec-propose` | 变更提案 | openspec-propose | 建需求目录，按当前阶段生成 `proposal.md`、`design.md`、规格变更、`tasks.md` |
| `vr-task-breakdown` | 任务拆解 | planning-and-task-breakdown | 检查 `tasks.md` 的粒度和依赖；首版拆分时产出 `roadmap.md` |
| `vr-spec-verify` | 规格一致性检查 | openspec-verify-change | 阶段 5 第一步，对照任务、规格变更、设计和代码，按 CRITICAL / WARNING / SUGGESTION 分级 |
| `vr-spec-sync` | 规格同步 | openspec-sync-specs | 阶段 6 把规格变更合并进正式规格 |
| `vr-spec-archive` | 变更归档 | openspec-archive-change | 阶段 7 检查后把需求目录移进归档 |

**生成进项目的文件格式不变。** `vr-spec-propose` 的 `templates/`（proposal、design、spec、tasks）和 `references/change-format.md` 规定了项目里需求目录的格式：小节标题、`tasks.md` 的 `Files` / `Steps` / `Verify` 细节行、`change.yaml` 的字段、规格变更的增改删改名四种小节。这些是流程文档、验证记录模板和已有项目共同依赖的接口，标题和字段原样保留，已接入的项目不需要迁移产物。模板里的说明文字、示例和占位提示要重写。

### 4.5 实施

| Skill | 能力 | 参考思路 | 职责 |
|---|---|---|---|
| `vr-implement` | 任务执行 | test-driven-development、incremental-implementation | 阶段 4 的循环：先写会失败的测试 → 最小实现 → 运行 Verify → 记进 `verification.md` → 打勾提交；含任务流程里写测试的几种特殊情况 |
| `vr-debug` | 调试 | systematic-debugging | 复现 → 根因 → 失败的测试 → 最小修复；同一方法无果就停下 |
| `vr-verify-done` | 完成前验证 | verification-before-completion | 声称"完成"或"通过"之前，必须有本次实际运行的证据 |
| `vr-issue-capture` | 范围外问题 | 已是原创 | 职责不变，正文改成统一模板 |

### 4.6 验证与交付

| Skill | 能力 | 参考思路 | 职责 |
|---|---|---|---|
| `vr-code-review` | 代码审查 | requesting-code-review、receiving-code-review、code-review-and-quality | 三种用法：发起审查（任务起点到 `HEAD`，只读）、逐条核实并处理审查意见、历史项目的系统性审查 |
| `vr-browser-qa` | 浏览器测试 | browser-testing-with-devtools | Web 产品真实路径 QA；没有浏览器工具时的退路 |
| `vr-git` | Git 与版本 | git-workflow-and-versioning | 提交信息、分支、PR、版本号 |
| `vr-launch` | 上线准备 | shipping-and-launch | 上线检查、灰度、回退条件 |

### 4.7 专项

| Skill | 参考思路 |
|---|---|
| `vr-frontend` | frontend-ui-engineering |
| `vr-simplify` | code-simplification |
| `vr-migration` | deprecation-and-migration |
| `vr-performance` | performance-optimization |
| `vr-security` | security-and-hardening |
| `vr-ci-cd` | ci-cd-and-automation |
| `vr-observability` | observability-and-instrumentation |
| `vr-accessibility` | accessibility-engineering |

### 4.8 搭建体系

`vr-onboard`、`vr-workflow-setup`、`vr-rule-system`：已是原创，名称不变。`vr-rule-system` 吸收 context-engineering 的有用部分；三者里列 Skill 名单、能力表的地方随新清单更新。

### 4.9 旧名到新名

| 旧 | 新 | 旧 | 新 |
|---|---|---|---|
| vr-idea-refine | vr-explore（合并） | vr-test-driven-development | vr-implement（合并） |
| vr-spec-explore | vr-explore（合并） | vr-incremental-implementation | vr-implement（合并） |
| vr-grilling | vr-clarify | vr-systematic-debugging | vr-debug |
| vr-brainstorming | vr-design-options | vr-verification-before-completion | vr-verify-done |
| vr-doubt-driven-development | vr-critique | vr-requesting-code-review | vr-code-review（合并） |
| vr-domain-modeling | vr-domain-model | vr-receiving-code-review | vr-code-review（合并） |
| vr-codebase-design | vr-module-design（合并） | vr-code-review-and-quality | vr-code-review（合并） |
| vr-improve-codebase-architecture | vr-module-design（合并） | vr-browser-testing-with-devtools | vr-browser-qa |
| vr-api-and-interface-design | vr-interface-design | vr-git-workflow-and-versioning | vr-git |
| vr-documentation-and-adrs | vr-decision-record | vr-shipping-and-launch | vr-launch |
| vr-source-driven-development | vr-official-docs | vr-frontend-ui-engineering | vr-frontend |
| vr-context-engineering | 删除，并入 vr-rule-system | vr-code-simplification | vr-simplify |
| vr-planning-and-task-breakdown | vr-task-breakdown | vr-deprecation-and-migration | vr-migration |
| vr-spec-propose / sync / verify / archive | 名称不变 | vr-performance-optimization | vr-performance |
| vr-issue-capture | 不变 | vr-security-and-hardening | vr-security |
| （无） | vr-codebase-scan（新增） | vr-ci-cd-and-automation | vr-ci-cd |
| （无） | vr-test-baseline（新增） | vr-observability-and-instrumentation | vr-observability |
| | | vr-accessibility-engineering | vr-accessibility |

## 5. 统一写法

### 5.1 Skill 模板

每个 Skill 的 `SKILL.md` 按同一结构写，不沿用上游的标题和章节顺序：

```markdown
---
name: vr-<名称>
description: <做什么>。<何时用>。<不用于什么（指明该用哪个能力）>。
---

# <能力名>

<一两句：这个 Skill 负责什么，产出什么。>

## 在流程中的位置

- 阶段：<前置阶段 n / 任务流程阶段 n，或"任何阶段">
- 输入：<读哪些文件或信息>
- 产出：<写哪些文件，路径>
- 结束后：<把什么交回当前阶段；下一步由工程流程决定>

## 做法

<编号步骤。只写方法本身；格式细节放进 references/。>

## 停下询问用户

<什么情况下必须停下，和 Engine 的停下条件一致或更严。>

## 常见错误

| 想法 | 实际 |
|---|---|

## 完成标准

- [ ] <可检查的条目>
```

- 正文用中文，和项目现有文档一致。
- `SKILL.md` 不超过 200 行。超出的格式说明、模板、清单放进 `references/` 或 `assets/`。
- 写给 Agent 看：一个意思只说一遍，不写背景故事和动员性的话。

### 5.2 Skill 之间的引用

Skill 正文**只写能力名，不写其他 Skill 的名字**，例如"失败时用调试能力"，而不是"用 vr-debug"。能力到 Skill 的映射只在 Engine 对照表里维护，以后改名只改一处。

例外：搭建体系的三个 Skill（`vr-onboard`、`vr-workflow-setup`、`vr-rule-system`）。它们负责列出 Skill 做安装核对、生成 Engine 和流程文档、在规则专题里指向对应的 Skill，点名是它们的职责。它们也不套用 5.1 的模板。

### 5.3 流程文档与 Engine

流程文档本来就只写能力名，本次主要更新 Engine 对照表。能力名有变的（如"测试驱动"和"增量实现"合并为"任务执行"）同步改流程文档里的说法。

Engine 现在列了六项"没有专门的 Skill，由主执行者直接做"的工作，重构后这样处理：

| 工作 | 重构后 |
|---|---|
| 代码库扫描 | 交给 `vr-codebase-scan` |
| 测试基线 | 交给 `vr-test-baseline` |
| 任务执行循环 | 交给 `vr-implement` |
| 工程评审 | 清单和做法交给 `vr-critique`，包括"交给全新上下文的子 agent，只给评审对象、需求文档和清单；没有子 agent 时主执行者逐条自查"。Engine 里只留一行"何时做工程评审"（新项目的 `architecture.md`、L3 及以上的 `design.md`） |
| 架构还原 | 仍由主执行者直接做，按历史项目前置阶段 2 的描述，配合领域建模和接口设计能力 |
| 经验记录 | 仍由主执行者直接做，按经验记录模板 |

## 6. 重写方法（每个 Skill 都照做）

1. **读上游，写要点笔记。** 用自己的话记下：这个方法解决什么问题、核心步骤、要防的坑、哪些和我们的流程冲突。不摘抄原句，不记例子。笔记放在仓库外，不提交。
2. **关掉原文，按模板写。** 先写"在流程中的位置"，再写做法。例子、表格、清单都自己构造，结合 VibeRigor 的文件和阶段。
3. **独立对照检查。** 交给一个全新上下文的子 agent，只给它上游原文和重写稿，请它找出：成段翻译或改写的句子、照搬的例子、沿用的章节顺序和标题、照搬的表格和清单。第一轮由全新的检查者做全量检查；发现的问题重写后，交回**同一个检查者**，只复查改过的地方和新增的内容，直到它报告"无"。不每轮换人：试点时每轮换一个新检查者，判断尺度会变（同一段第三轮判为边界、第四轮判为必须重写），难以收敛，成本也高。检查结论记进这个 Skill 的 PR 描述。
4. **方法完整性检查。** 对照第 1 步的要点笔记，确认每条有价值的做法都在新稿里，或有意删掉并写明理由。
5. **登记。** 在 UPSTREAM.md 把这个 Skill 从"映射"表移到"致谢"一节，写明参考了哪个上游的思路。

**什么时候算原创：** 一个 Skill 目录里的**所有文件**都按上面的步骤重写过，才能移出映射表。只重写了 `SKILL.md`、`references/`、`assets/` 或 `templates/` 里还留着改编文件的，继续留在映射表里，并在"改动"一列写明哪些文件还没重写。

上游是英文、我们写中文，所以字面重复几乎为零。第 3 步查的是**翻译式的对应**，不是字面重复：中文翻译仍然是衍生作品。

## 7. 工具与文件的改动

- **`tools/check.mjs`**
  - 去掉写死的 `OWN` 名单，改为：不在 UPSTREAM.md 映射表里的 Skill 就是原创。
  - 新增三项检查，**只对已重写的 Skill 生效**，即不在映射表里、也不是搭建体系的三个 Skill：
    - 正文和附属文件里不得出现其他 Skill 的名字（`` `vr-…` `` 只能是自己）；
    - `SKILL.md` 不超过 200 行；
    - `SKILL.md` 含模板要求的四个小节"在流程中的位置""做法""停下询问用户""完成标准"。
  - 还在映射表里的改编 Skill 只受现有检查约束：引用的 Skill 名必须存在。
  - 版本检查只在合进 `main` 时执行。CI 把 PR 的目标分支传给脚本，目标不是 `main` 时跳过第 9 项（版本号和升级说明），其余检查照常。这样 `feat/skill-rewrite` 上的各批 PR 不用各自升版本号。
- **UPSTREAM.md**：重构期间分两节，"映射"表列尚未重写的，"致谢"列已重写的及其参考来源。四份 MIT 许可证原文保留到最后一个改编 Skill 重写完成，之后删除，整个文件改名为 `ACKNOWLEDGEMENTS.md`。
- **Engine 对照表、三份流程文档、README 的 Skill 一览、CONTRIBUTING 的"升级收录的 Skill"一节**：随清单更新。CONTRIBUTING 新增"写一个 Skill"一节，内容是第 5、6 节。

## 8. 分批与版本

改名和删除按现有版本规则是主版本变化。为了让已接入的项目只做一次迁移，**所有改名和合并在同一个版本里发布**，内容重写可以分批。

- **工作分支**：`feat/skill-rewrite`。每批开一个 PR 合进这个分支，最后整体合进 `main`。
- **每批自己完成改名。** 一批里重写的 Skill，在这一批里建新目录、删旧目录，并同步更新 Engine、流程文档、README 和其他 Skill 里对旧名的引用。每批合进工作分支时 `check.mjs` 都能通过，分支始终是一致的。`VERSION` 和升级说明只在最后合进 `main` 的那个 PR 里改成 1.0.0。
- **批 0：基础。** 模板、CONTRIBUTING 的写法说明、`check.mjs` 和 CI 的改动。用 `vr-spec-propose` 做试点，按第 6 节完整走一遍，检验模板和对照检查的做法，有问题先改模板。
- **批 1：规格与实施。** 其余 4 个 spec Skill、`vr-task-breakdown`、`vr-implement`、`vr-debug`、`vr-verify-done`。这是流程最常走的路径。
- **批 2：需求与方案。** `vr-explore`、`vr-clarify`、`vr-design-options`、`vr-critique`。
- **批 3：架构与设计。** `vr-domain-model`、`vr-module-design`、`vr-interface-design`、`vr-decision-record`、`vr-official-docs`，以及 context-engineering 并入 `vr-rule-system`。
- **批 4：验证交付与新增。** `vr-code-review`、`vr-browser-qa`、`vr-git`、`vr-launch`、`vr-codebase-scan`、`vr-test-baseline`。
- **批 5：专项。** 8 个专项改用短名并逐个重写，做法同前几批。全部完成后 UPSTREAM.md 改为 `ACKNOWLEDGEMENTS.md`。（原计划是 1.0.0 只给专项改名、发布后再重写；2026-12 用户改为批 5 先做，让 1.0.0 发布时整个库已是原创，可直接上架。）
- **发布 1.0.0。** Engine、流程文档、升级说明（写全删除、改名和迁移事项）一起更新，`VERSION` 改为 1.0.0。
- **1.0.0 的验收试跑，三项都通过才合进 `main`：**
  1. 新项目演示从接入跑到归档；
  2. 历史项目演示从接入跑到归档；
  3. **升级试跑**：用 0.6.0 接入一个演示项目并完成一个任务，再按升级说明升到 1.0.0，确认旧 Skill 被清理、Engine 和流程文档重新生成、下一个任务能正常走完。这是第一次删除和改名 Skill 的升级，此前从未实测过。
- **进行中的任务：先做完再升级。** 1.0.0 的升级说明要求升级前把进行中的任务走到归档；`vr-onboard` 升级时如果在执行记录里发现未关闭的执行段，停下提示用户先完成它。这样不用处理执行记录里的旧 Skill 名。

## 9. 完成标准

- `skills/` 下 35 个 Skill，Engine 对照表一行一个能力，没有职责重叠。
- 每个 Skill 都有对照检查结论为"无"的记录。
- `node tools/check.mjs` 通过，包括第 7 节的新检查。
- 两个演示项目的重新试跑走到归档，从 0.6.0 升到 1.0.0 的升级试跑通过，都没有阻塞问题。
- 仓库里不再有改编自上游的文本，UPSTREAM.md 已变为致谢。

## 10. 替用户做的决定（请重点看）

讨论中没有逐项确认、由我按项目现状定下的：

1. 新增 `vr-codebase-scan` 和 `vr-test-baseline` 两个原创 Skill；架构还原和经验记录仍由主执行者直接做（5.3 节）。
2. 工程评审的清单和子 agent 做法从 Engine 移进 `vr-critique`。
3. context-engineering 并入 `vr-rule-system`，不单独保留。
4. 所有 Skill 统一改用短名（第 4.9 节），包括只改名的专项。
5. 正文用中文；`SKILL.md` 不超过 200 行。
6. Skill 之间只写能力名、不互相点名，由 `check.mjs` 对已重写的 Skill 强制；搭建体系的三个 Skill 例外。
7. 所有改名集中在 1.0.0 一次发布；专项也在 1.0.0 之前重写完（用户 2026-12 调整）。
8. 对照检查由全新上下文的子 agent 做，结论写进 PR 描述，不另建记录文件。
9. 需求目录的文件格式（小节标题、`tasks.md` 细节行、`change.yaml`）保持不变，只重写模板里的说明文字，已接入项目不用迁移产物。
10. 一个 Skill 的所有文件都重写过才算原创。
11. 工作分支上的 PR 跳过版本检查，1.0.0 只在合进 `main` 时设定。
12. 1.0.0 的验收加一次从 0.6.0 升级的试跑；进行中的任务要求先做完再升级。

## 11. 留给实施者

- 每个 Skill 的具体步骤、常见错误表、完成标准条目。
- `references/` 和 `assets/` 怎么拆。
- `check.mjs` 新检查的实现方式和报错文字。
- 升级说明里迁移事项的具体措辞。
