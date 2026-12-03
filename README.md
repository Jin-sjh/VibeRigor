# VibeRigor

给 AI 编码助手用的项目级工程接入体系。它把一组现成的 Skill 和框架串成固定的、规格驱动的开发流程：每个阶段有固定的能力和固定的产物，由流程自动选 Skill 逐阶段推进，每个阶段结束交给人确认。

| Skill | 用途 |
|---|---|
| [viberigor](skills/viberigor/SKILL.md) | 协调入口：确定范围，串行调度下面两个模块，写项目入口 |
| [setup-engineering-skills](skills/setup-engineering-skills/SKILL.md) | 安装工程技能与框架，配置新项目七阶段或历史项目十阶段流程，可单独使用 |
| [repo-rule-system](skills/repo-rule-system/SKILL.md) | 建设 L1 工具检查、L2 目录规则、L3 全局正文与专题，可单独使用 |

## 使用

VibeRigor 是三个 Agent Skill。接入时调用一次；接入之后日常开发不再调用它们，而是由项目入口文件里的受管区块驱动流程。

### 前置条件

Node.js 22.20 或更高（含 npm）、Python 3.11 或更高与 uv、git。完整清单见 [安装](skills/viberigor/references/installation.md) 的“检查环境”。

### 1. 接入（每个项目一次）

在目标项目根安装本仓库 `skills/` 下的全部 Skill：我们的三个，加上收录的 31 个 `vr-` Skill。`--agent` 填 `claude-code`、`codex` 中的一个或两个：

```sh
npx --yes skills add Jin-sjh/VibeRigor --skill '*' --agent claude-code --copy -y
```

这一步只安装本体系。接着在目标项目里打开 Agent，提出（或在 Claude Code 里输入 `/viberigor`）：

> 用 VibeRigor 为这个项目完整接入工程体系，目标 Agent 是 Claude Code。

Agent 会问清项目类型（新项目或历史项目），然后安装所需框架、生成流程与规则，并把受管区块写进 `CLAUDE.md` 或 `AGENTS.md`。接入完成后 Agent 停下，不会开始业务开发。

接入后先做一次性的前置阶段：历史项目是代码库扫描、架构还原和测试基线（十阶段的 1–3）；新项目是 PRD、系统架构与功能规格、任务拆解（七阶段的 1–3）。向 Agent 提出“开始首次接管”或“开始写 PRD”即可。

### 2. 日常开发（每个需求）

像平时一样向 Agent 提需求、报 Bug 或要求重构，不需要调用任何 Skill。受管区块让 Agent 按 `.viberigor/workflow/engineering.md` 的流程推进：

1. **定级**：Agent 先澄清需求，按复杂度和风险定为 L0–L4。L0、L1（改文案、小 Bug）直接改并做基础验证，结束时汇报一次。
2. **逐阶段推进**：L2 及以上在需求目录里工作（历史项目和新项目首版交付后是 `openspec/changes/<需求名>/`，新项目首版开发期间是 Spec Kit 的功能目录），依次产出提案、方案、规格与计划、实现与验证记录。每个阶段结束输出“产物、验证、未解决、下一阶段”四项小结。
3. **你需要做的**：在每个阶段小结后确认或提出修改；需求有歧义、方案与事实矛盾、要改公共接口、验证反复失败时，Agent 会中途停下问你。
4. **交付**：推送、开 PR、合并、发布每一步都要你当次明确同意。
5. **沉淀**：需求结束时 Agent 写经验记录并归档需求目录；值得成为项目规则的经验会提给你审核。

需要的第三方 Skill 由 Agent 按 [能力对照表](skills/viberigor/references/engine.md) 自动选择，你不必记它们的名字。

### 3. 更新与恢复

- 只调整某一部分时，提出“用 VibeRigor 仅更新规则”（或“仅更新工作流”“仅安装技能”）。
- 接入或某个需求中途中断，在新会话里让 Agent 继续即可：它会读 `.viberigor/state/workflow-state.md`，核对未完成步骤的实际状态后接着做。

## 它怎么工作

- **流程**：新项目走 [七阶段](skills/setup-engineering-skills/references/greenfield-workflow.md)，历史项目走 [十阶段](skills/setup-engineering-skills/references/brownfield-workflow.md)。流程文档只写每个阶段需要的能力。
- **Engine**：[能力对照表](skills/viberigor/references/engine.md) 把能力映射到具体 Skill 的真实名称，并规定自动推进、阶段小结和何时停下询问。上游改名时只改这一张表。
- **任务分级**：L0、L1 的小任务直接做加基础验证；L2 及以上走完整阶段，每阶段的固定产物都要有。
- **人工确认**：每个阶段结束固定输出产物、验证、未解决、下一阶段四项，等用户确认。
- **产物位置**：一个需求的全部文档放在规格工具的原生需求目录里（如 `openspec/changes/<需求名>/`），VibeRigor 在同一目录补实施计划、验证记录和经验沉淀。流程、规则和执行记录放在 `.viberigor/`。详见 [项目文件协议](skills/viberigor/references/project-contract.md)。
- **安装**：按所选流程把用到的框架全部装上，见 [安装](skills/viberigor/references/installation.md)。技能和配置写在项目里；GStack 只能装到用户级，需用户同意；GSD 在用户选择时才装。

## 当前状态

- 能力对照表里的 Skill 名称和安装命令来自各框架官方文档（核对日期 2026-12-03），尚未在真实项目上完整运行过。
- 多个框架会修改同一个 `.claude/settings.json` 并各自安装钩子，它们之间的相互影响尚未实测。
- BMAD 锁定在 v6；v7 改了技能和产物形态，待单独迁移。

## 维护

共享协议以 `viberigor/` 里的文件为唯一维护源，模块里的同名文件是为单独安装生成的副本。改完维护源后执行：

```sh
node tools/sync-shared.mjs
node tools/sync-shared.mjs --check
```

第三方内容的来源与许可证见 [上游映射表](UPSTREAM.md) 和 [repo-rule-system/NOTICE.md](skills/repo-rule-system/NOTICE.md)。
