# 升级说明

本文按版本记录升级时要处理的事项，新版本写在最前面。`vr-onboard` 的“升级”范围按本文执行，步骤见 [升级](upgrade.md)。

当前版本号在 `vr-onboard` 目录下的 `VERSION` 文件里，写成 `主.次.修`：

| 变化的一段 | 含义 | 升级时做什么 |
|---|---|---|
| 修订号 | 只改了 Skill 正文的措辞或修了缺口 | 登记新版本号，受管文件不动 |
| 次版本号 | 流程、Engine 或模板的内容变了 | 重新生成流程类受管文件 |
| 主版本号 | Skill 有删除或改名，受管文件的路径或入口区块的格式变了 | 先执行迁移事项，再重新生成 |

## 每个版本怎么写

每个版本一节，标题是版本号，固定写下面五项，没有的写“无”：

- **变化**：这一版改了什么，一两句。
- **删除的 Skill**：逐个写目录名。
- **改名的 Skill**：逐个写“旧目录名 → 新目录名”。
- **迁移事项**：受管文件的路径变动、manifest 字段变动、入口区块格式变动等，写成可以逐条执行的步骤。
- **进行中的任务**：升级时有未结束的任务该怎么处理。主版本必须写；写“无”表示只能先把任务做完或放弃再升级，做法见 [升级](upgrade.md) 第 2 步。

删除和改名只在主版本里做。

## 1.0.0

- **变化**：Skill 库全部重写为原创，按流程职责重新划分并改用短名，共 35 个。几个能力合并成一个 Skill：构想打磨和需求探索合成构想探索，三个代码审查 Skill 合成代码审查，测试驱动和增量实施合成任务执行，模块设计吸收了存量架构分析。新增代码库扫描（`vr-codebase-scan`）和测试基线（`vr-test-baseline`），这两项工作以前由主执行者直接做。Engine 对照表、流程正文和项目规则模板随之更新：阶段 2 写明前端、代码简化、可观测性、上线准备的入口，阶段 5 写明 CI 的等价命令在本地跑、CI 结果在阶段 6 推送后读取，项目规则模板的“规则维护”增加一条规则与代码冲突时停下请人裁定。需求目录和正式规格的文件格式不变，已有产物不用迁移。
- **删除的 Skill**：
  - `vr-context-engineering`（内容并入 `vr-rule-system`）
- **改名的 Skill**：
  - `vr-idea-refine` → `vr-explore`
  - `vr-spec-explore` → `vr-explore`
  - `vr-grilling` → `vr-clarify`
  - `vr-brainstorming` → `vr-design-options`
  - `vr-doubt-driven-development` → `vr-critique`
  - `vr-domain-modeling` → `vr-domain-model`
  - `vr-codebase-design` → `vr-module-design`
  - `vr-improve-codebase-architecture` → `vr-module-design`
  - `vr-api-and-interface-design` → `vr-interface-design`
  - `vr-documentation-and-adrs` → `vr-decision-record`
  - `vr-source-driven-development` → `vr-official-docs`
  - `vr-planning-and-task-breakdown` → `vr-task-breakdown`
  - `vr-test-driven-development` → `vr-implement`
  - `vr-incremental-implementation` → `vr-implement`
  - `vr-systematic-debugging` → `vr-debug`
  - `vr-verification-before-completion` → `vr-verify-done`
  - `vr-requesting-code-review` → `vr-code-review`
  - `vr-receiving-code-review` → `vr-code-review`
  - `vr-code-review-and-quality` → `vr-code-review`
  - `vr-browser-testing-with-devtools` → `vr-browser-qa`
  - `vr-git-workflow-and-versioning` → `vr-git`
  - `vr-shipping-and-launch` → `vr-launch`
  - `vr-frontend-ui-engineering` → `vr-frontend`
  - `vr-code-simplification` → `vr-simplify`
  - `vr-deprecation-and-migration` → `vr-migration`
  - `vr-performance-optimization` → `vr-performance`
  - `vr-security-and-hardening` → `vr-security`
  - `vr-ci-cd-and-automation` → `vr-ci-cd`
  - `vr-observability-and-instrumentation` → `vr-observability`
  - `vr-accessibility-engineering` → `vr-accessibility`
- **迁移事项**：
  1. 在 L3 规则索引和各专题文件里，把上面“改名的 Skill”里出现的旧名换成新名，“删除的 Skill”里的 `vr-context-engineering` 换成 `vr-rule-system`。改前按“更新前对比”核对哈希，`CHANGED` 的停下问用户；只换名字，其余内容不动。写入后登记。
  2. 全局规则正文的“规则维护”一节，在“一条规范只保留一份权威正文”那一条之后加一条：“工作中发现规则与代码不符或规则之间矛盾时，不自行选一边，停下列出双方和出处请人裁定，裁定后修正规则或把代码偏离记为待修。”已经有同义条目的不加。改前核对哈希，写入后登记。
  3. 执行记录、归档的需求目录和 `knowledge.md` 里出现的旧名不改，它们是历史记录。
  4. 本版改名的 Skill 多。用户以前把 VibeRigor 装到用户级技能目录时，那里会同时有旧名和与本版同名的 `vr-*` 目录；按 [安装核对](installation.md) 第 3 节第 3 项列给用户，由用户卸载。升级不动用户级目录。
- **进行中的任务**：无。先在旧版下把进行中的任务走到归档或放弃，再重装 1.0.0、再升级。已经重装的，按 [升级](upgrade.md) 第 2 步用项目现有的流程正文把任务做完：流程正文点名的旧 Skill 在清理前仍装着；与本版同名的 `vr-spec-propose`、`vr-spec-verify`、`vr-spec-sync`、`vr-spec-archive`、`vr-issue-capture` 已是新版内容，需求目录和正式规格的格式没变，照常使用。

## 0.6.0

- **变化**：提交信息格式成为每个项目都接入的 L1 检查：`vr-rule-system` 新增检查脚本和“提交信息检查”一文，接本地 `commit-msg` hook 和 CI。任务流程的提交约定写明格式的出处和检查被拒时的做法，任务开始前核对检查已启用，阶段 5 增加一步核对本任务的提交信息。验证记录模板的“回归验证”增加“提交信息”一行。
- **删除的 Skill**：无
- **改名的 Skill**：无
- **迁移事项**：项目是 Git 仓库且还没有提交信息检查时，读 `vr-rule-system` 的 [提交信息检查](../../vr-rule-system/references/commit-message-check.md)，按其中“升级时补装”一节执行，不询问用户；只有 `.git/hooks/` 里已有在用的 hook 时停下询问。改动全局规则正文前照常核对哈希，写入后登记。
- **进行中的任务**：升级后从下一阶段起按新版流程继续；补装检查之前的提交不改写，已经建立的 `verification.md` 不用补新增的那一行。

## 0.5.0

- **变化**：新增 PR 描述模板，任务流程阶段 6 规定开 PR 时按模板写 PR 描述，并在征求开 PR 的同意时把描述一起给用户看。项目自己有 PR 模板时用项目的，不复制本模板。“项目命令与文档位置”增加 PR 模板的路径。
- **删除的 Skill**：无
- **改名的 Skill**：无
- **迁移事项**：重新生成流程类受管文件时，先查项目有没有自己的 PR 模板（如 `.github/pull_request_template.md`、`.github/PULL_REQUEST_TEMPLATE/`、`.gitlab/merge_request_templates/`）：有就在“项目命令与文档位置”里登记它；没有就把 PR 描述模板复制到 `.viberigor/workflow/templates/pr-template.md`，登记这个路径，并在 manifest 里登记它的哈希。
- **进行中的任务**：升级后从下一阶段起按新版流程继续；还没开 PR 的任务开 PR 时用新模板。

## 0.4.0

- **变化**：任务流程阶段 1 增加“需求来源”一节，分别规定只有口述需求和已有需求文档时怎么得到提案；已有文档时原文存进需求目录的 `source/`，只追问缺口和冲突。新项目增加两条规则：首版建设期间来了 `roadmap.md` 以外的需求要停下请用户决定纳入首版还是排到之后；首版交付之后的需求在阶段 6 把产品层需求回写进 `prd.md`，阶段 6 的门禁相应加上 `prd.md`。PRD 模板的核心需求表增加“来源”列。`vr-spec-propose` 的提案模板增加可选的 `## Source` 一节，格式说明增加 `source/`。
- **删除的 Skill**：无
- **改名的 Skill**：无
- **迁移事项**：新项目已有的 `.viberigor/artifacts/project/product/prd.md` 里，核心需求表补一列“来源”，已有的需求都填“首版”。历史项目无。
- **进行中的任务**：升级后从下一阶段起按新版流程继续；已经写好的 `proposal.md` 不用补 `## Source`。

## 0.3.0

- **变化**：新增 `vr-issue-capture`。开发中发现的、不属于当前任务范围的缺陷记进 `.viberigor/issues.md`，阶段 6 经用户同意后提交到项目的问题跟踪系统。任务流程增加“范围外的问题”一节，Engine 对照表增加“范围外问题”一行，验证记录模板的“交付”一节增加一行。
- **删除的 Skill**：无
- **改名的 Skill**：无
- **迁移事项**：无。`.viberigor/issues.md` 在第一次记录时创建。
- **进行中的任务**：升级后从下一阶段起按新版流程继续；已经建立的 `verification.md` 不用补新增的那一行。

## 0.2.0

- **变化**：需求目录和正式规格从项目根的 `openspec/` 移进 `.viberigor/`，项目里不再有独立的 `openspec/` 目录。变更的元信息文件 `.openspec.yaml` 改名为 `change.yaml`，不再写 `schema`。规格变更的格式不变。
- **删除的 Skill**：无
- **改名的 Skill**：无
- **迁移事项**：项目里没有 `openspec/` 目录时跳过第 1 至 3 条。
  1. 确认 `.viberigor/changes/` 和 `.viberigor/specs/` 都不存在；任何一个已存在就停下问用户怎么合并。
  2. 把 `openspec/changes/` 移到 `.viberigor/changes/`，`openspec/specs/` 移到 `.viberigor/specs/`。项目是 Git 仓库时用 `git mv`，保留历史。
  3. 把 `.viberigor/changes/` 下每个需求目录（包括 `archive/` 里的）的 `.openspec.yaml` 改名为 `change.yaml`，内容不用改。
  4. `openspec/` 里还剩别的文件时（例如 OpenSpec 命令行生成的 `project.md`、`AGENTS.md`），列给用户，由用户决定去留；已经空了就删掉这个目录。
  5. 把 manifest 的 `paths.changes` 改成 `.viberigor/changes`，`paths.specs` 改成 `.viberigor/specs`。项目当初登记的是自己的其他位置时保持不动，并告诉用户。
  6. 在 `.viberigor/` 和各入口文件里搜索 `openspec/` 和 `.openspec.yaml`。受管文件里的由第 4 步重新生成时更新；执行记录、项目资料、规则正文和各需求文档里的逐处改成新路径。
- **进行中的任务**：迁移只移动文件，阶段划分和产物没有变。未结束的任务随 `changes/` 一起移动，升级后在执行记录里把它的产物路径改成新位置，从下一阶段起按新版流程继续。

## 0.1.1

- **变化**：修正 README 与安装文档的示例命令，`--skill '*'` 改为 `--skill "*"`：cmd.exe 不剥离单引号，Skills CLI 会收到带引号的参数而报 `SKILLS_NO_MATCHING_SKILLS`；双引号在 POSIX shell、cmd 与 PowerShell 下都会被剥离，行为一致。
- **删除的 Skill**：无
- **改名的 Skill**：无
- **迁移事项**：无
- **进行中的任务**：无

## 0.1.0

- **变化**：第一个带版本号的版本。新增“升级”范围，manifest 新增 `version` 字段。
- **删除的 Skill**：无
- **改名的 Skill**：无
- **迁移事项**：无。manifest 里没有 `version` 的旧接入按 [升级](upgrade.md) 的“旧接入”处理。
- **进行中的任务**：流程的阶段划分和产物没有变。停在阶段边界的任务升级后从下一阶段起按新版流程继续。
