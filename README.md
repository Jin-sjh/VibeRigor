# VibeRigor

给 AI 编码助手用的项目级工程接入体系。它把一组现成的 Skill 和框架串成固定的、规格驱动的开发流程：每个阶段有固定的能力和固定的产物，由流程自动选 Skill 逐阶段推进，每个阶段结束交给人确认。

| Skill | 用途 |
|---|---|
| [viberigor](viberigor/SKILL.md) | 协调入口：确定范围，串行调度下面两个模块，写项目入口 |
| [setup-engineering-skills](setup-engineering-skills/SKILL.md) | 安装工程技能与框架，配置新项目七阶段或历史项目十阶段流程，可单独使用 |
| [repo-rule-system](repo-rule-system/SKILL.md) | 建设 L1 工具检查、L2 目录规则、L3 全局正文与专题，可单独使用 |

## 使用

在目标项目根安装这三个 Skill，填入本仓库的来源和目标 Agent：

```sh
npx --yes skills add <本仓库来源> --skill viberigor setup-engineering-skills repo-rule-system --agent <目标Agent> --copy -y
```

这一步只安装本体系。接着向 Agent 提出：

> 用 VibeRigor 为这个项目完整接入工程体系，目标 Agent 是 Claude Code。

也可以只要“仅安装技能”“仅更新工作流”或“仅更新规则”。

## 它怎么工作

- **流程**：新项目走 [七阶段](setup-engineering-skills/references/greenfield-workflow.md)，历史项目走 [十阶段](setup-engineering-skills/references/brownfield-workflow.md)。流程文档只写每个阶段需要的能力。
- **Engine**：[能力对照表](viberigor/references/engine.md) 把能力映射到具体 Skill 的真实名称，并规定自动推进、阶段小结和何时停下询问。上游改名时只改这一张表。
- **任务分级**：L0、L1 的小任务直接做加基础验证；L2 及以上走完整阶段，每阶段的固定产物都要有。
- **人工确认**：每个阶段结束固定输出产物、验证、未解决、下一阶段四项，等用户确认。
- **产物位置**：一个需求的全部文档放在规格工具的原生需求目录里（如 `openspec/changes/<需求名>/`），VibeRigor 在同一目录补实施计划、验证记录和经验沉淀。流程、规则和执行记录放在 `.viberigor/`。详见 [项目文件协议](viberigor/references/project-contract.md)。
- **安装**：按所选流程把用到的框架全部装上，见 [安装](viberigor/references/installation.md)。技能和配置写在项目里；GStack 只能装到用户级，需用户同意；GSD 在用户选择时才装。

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

第三方内容的来源与许可证见 [repo-rule-system/NOTICE.md](repo-rule-system/NOTICE.md)。
