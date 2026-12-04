# VibeRigor

给 AI 编码助手用的项目级工程接入体系。它把一组 Skill 串成固定的、规格驱动的开发流程：每个阶段有固定的能力和固定的产物，由流程自动选 Skill 逐阶段推进，每个阶段结束交给人确认。

体系用到的 Skill 全部在本仓库的 `skills/` 下，一条命令装进项目，不需要再安装其他框架。

| Skill | 用途 |
|---|---|
| [vr-onboard](skills/vr-onboard/SKILL.md) | 入口：为项目接入、更新或升级工程体系，写项目入口 |
| [vr-workflow-setup](skills/vr-workflow-setup/SKILL.md) | 配置工程流程：前置阶段加七阶段任务流程 |
| [vr-rule-system](skills/vr-rule-system/SKILL.md) | 建设 L1 工具检查、L2 目录规则、L3 全局正文与专题 |
| 其余 `vr-` 开头的 Skill | 流程各阶段用到的能力，来自上游开源项目并做了适配，见 [上游映射表](UPSTREAM.md) |

## 使用

VibeRigor 是一组 Agent Skill。接入时调用一次入口；接入之后日常开发不需要手动调用它们，由项目入口文件里的受管区块驱动流程。

### 前置条件

Git，以及能运行 Skills CLI 的 Node.js（22 或更高）。

### 1. 接入（每个项目一次）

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

接着在目标项目里打开 Agent，提出：

> 用 vr-onboard 为这个项目完整接入工程体系。

Agent 会问清项目类型（新项目或历史项目），核对 Skill 是否装全，生成流程与规则，并把受管区块写进项目入口文件（`CLAUDE.md` 或 `AGENTS.md`）。接入完成后 Agent 停下，不会开始业务开发。

接入后先做一次性的前置阶段：

| | 新项目 | 历史项目 |
|---|---|---|
| 1 | 产品定义 → `prd.md` | 代码库扫描 → `overview.md` |
| 2 | 架构 → `architecture.md`、领域模型、ADR | 架构还原 → `architecture.md` |
| 3 | 首版拆分 → `roadmap.md` | 测试基线 → `baseline.md` |

向 Agent 提出“开始前置阶段”即可。新项目随后按 `roadmap.md` 的顺序，把每个变更各走一遍任务流程。

### 2. 日常开发（每个任务）

像平时一样向 Agent 提需求、报 Bug 或要求重构。受管区块让 Agent 按 `.viberigor/workflow/engineering.md` 推进：

1. **定级**：Agent 澄清需求，按复杂度和风险定为 L0–L4。L0、L1（改文案、小 Bug）直接改并做基础验证，结束时汇报一次。
2. **逐阶段推进**：L2 及以上在 `openspec/changes/<需求名>/` 建需求目录，依次走七个阶段。每个阶段结束输出“产物、验证、未解决、下一阶段”四项小结，等你确认。
3. **你需要做的**：在阶段小结后确认或提出修改。需求有歧义、方案与事实矛盾、要改公共接口、验证反复失败时，Agent 会中途停下问你。
4. **交付**：推送、开 PR、合并、发布每一步都要你当次明确同意。

| 阶段 | 产物 |
|---|---|
| 1 需求与分级 | `proposal.md` |
| 2 方案 | `design.md` |
| 3 规格与任务 | 规格变更、`tasks.md` |
| 4 开发 | 代码与测试、`verification.md` |
| 5 回归与审查 | `verification.md` 补全 |
| 6 交付 | 正式规格已同步 |
| 7 沉淀与归档 | `knowledge.md`，需求目录归档 |

### 3. 更新、升级与恢复

- 只调整某一部分时，提出“用 vr-onboard 仅更新规则”或“仅更新工作流”。更新前 Agent 会核对文件哈希，你手工改过的文件会先问你怎么合并。
- 本仓库出了新版时分两步升级。当前版本号在 [VERSION](skills/vr-onboard/VERSION)，各版的变化在 [升级说明](skills/vr-onboard/references/upgrade-notes.md)。
  1. 先提交项目当前的状态，再在项目根重跑接入时的安装命令，把 Skill 换成新版。
  2. 在项目里对 Agent 提出“用 vr-onboard 升级工程体系”。Agent 比对版本后清理已删除的 Skill、重新生成流程类文件、登记新版本号，细节见 [升级步骤](skills/vr-onboard/references/upgrade.md)。规则正文不会被重写，只核对结构。升级全程不提交，结束后由你检查改动并提交，不满意就用 Git 丢弃。
- 装进项目的 Skill 不要手改：重装会不提示地覆盖它们。项目特有的调整写到 `.viberigor/` 下的流程和规则里，那里有哈希保护。重装前可以运行 `npx skills check` 查看哪些 Skill 被改过。
- 日常流程不会联网检查新版，升级的时机由你决定。
- 接入或某个任务中途中断，在新会话里让 Agent 继续即可：它会读 `.viberigor/state/workflow-state.md`，核对未完成步骤的实际状态后接着做。

## 它怎么工作

- **流程**：[新项目前置阶段](skills/vr-workflow-setup/references/greenfield-prelude.md) 或 [历史项目前置阶段](skills/vr-workflow-setup/references/brownfield-prelude.md)，加上共用的 [任务流程](skills/vr-workflow-setup/references/task-workflow.md)。流程文档只写每个阶段需要的能力。
- **Engine**：[能力对照表](skills/vr-onboard/references/engine.md) 把能力映射到具体的 Skill，并规定自动推进、阶段小结和何时停下询问。
- **规格**：需求目录和规格文件沿用 OpenSpec 的目录结构与格式，由名称以 `vr-spec-` 开头的一组 Skill 直接读写文件，不依赖 OpenSpec 命令行。
- **计划**：`tasks.md` 是唯一的计划和任务状态。每个任务都写明改哪些文件、步骤和验证方式，缺了不能进入开发。
- **开发**：每个任务先写失败的测试，再实现，运行验证并记进 `verification.md`，通过后才打勾。
- **验证**：先查实现与规格是否一致，再做回归并与测试基线对比，分清新增失败和历史遗留。验收条件逐条要有实际运行的证据。
- **经验**：每个任务结束写 `knowledge.md`，做方案时按模块检索已归档的经验。
- **规则**：三层规则按“违反时由谁发现”落位；专题只写项目特有的约定，通用方法引用对应的 Skill。
- **文件**：流程、规则和执行记录放在 `.viberigor/`，详见 [项目文件协议](skills/vr-onboard/references/project-contract.md)。

对 Agent 的要求只有两条：能加载项目里的 Skill，会读项目入口文件。子 agent、按路径加载规则、浏览器工具这些功能有就用，没有时流程照常进行。

## 当前状态

- 安装命令已实测：以 Claude Code 和 Codex 为目标各装一次，全部 Skill 连同子目录完整复制，内容与本仓库一致。
- 已用两个演示项目各试跑一次（历史项目：接入、前置阶段、一个 L2 任务；新项目：接入、前置阶段、首版的第一个变更），由全新上下文的子 agent 只凭装进项目的 Skill 文档执行。两轮共四次试跑都走到了归档。第一轮每次约 30 处文档缺口（各 1 处阻断），修复后的第二轮没有阻断问题，较重问题从每次 12 处降到 4–5 处，也已修复。第二轮还验证了：只凭入口区块和执行记录能在中断后准确接上；在换行符不同的克隆副本上哈希核对一致。
- 在一个真实的 Claude Code 会话里做过一次加载检查（演示项目，只读）。通过的：38 个 Skill 全部进入可用列表且描述完整，按名称调用 `vr-spec-verify` 成功。没通过的：`CLAUDE.md` 的受管区块和 `.claude/rules/` 下按路径加载的规则都没有进入那次会话的上下文。两个文件的内容和格式核对无误，原因还没有定位；那次会话是从另一个会话启动的，项目放在系统临时目录下，需要在正常打开的项目里复测。
- Codex 只验证了安装，没有在 Codex 会话里试过。
- Skills CLI 1.10.0 支持的 79 个 Agent 取值都实测过安装，结果见 [各 Agent 的安装指令](docs/install-commands.md)。除 Claude Code 外都没有在会话里试过。
- 升级路径没有试跑过。实测过的只有：`manifest.mjs` 的版本比对和登记；自检的三项版本检查；`skills remove` 会同时删掉目录和锁文件条目（Skills CLI 1.10.0）。有任务做到一半时升级、带删除或改名的主版本升级都没有验证。
- 用户级已装有同名能力时（例如 `grilling` 与 `vr-grilling`），两者的描述相同，Agent 只能靠名称区分。
- 真实项目上尚未使用过。
- 规格合并后的格式校验是自检清单。机器上装了 `openspec` 命令行时可以额外用它校验。
- 浏览器 QA 需要 Agent 有浏览器工具，没有时退化为端到端测试。

## 维护

改动后运行自检，它也会在每次 PR 时自动运行：

```sh
node tools/check.mjs
```

它检查：Engine 对照表里的 Skill 都存在、目录名与 `name` 一致、[上游映射表](UPSTREAM.md) 与收录的 Skill 一一对应、相对链接可打开、Skill 之间的引用有效、没有某个 Agent 专有的工具说法。

它还对比基线提交（本地是与 `main` 的分叉点，CI 里是第一父提交）检查版本：

- `skills/` 有改动时，[VERSION](skills/vr-onboard/VERSION) 必须变，[升级说明](skills/vr-onboard/references/upgrade-notes.md) 里要有这一版的一节。
- 流程、Engine 或模板的源文件有改动时，至少升次版本号。
- 删掉的 Skill 必须在这一版的升级说明里点名。

版本号三段的含义和升级说明的写法见升级说明的开头。每个版本合并后在 Git 上打 `v主.次.修` 标签，供查阅和对比。

升级某个收录的 Skill 时，对比上游新旧提交之间该目录的差异，手工合并进我们的版本，再更新映射表里的提交号和“改动”一列。第三方内容的来源与许可证都在映射表里。
