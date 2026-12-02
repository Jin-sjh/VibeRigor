# VibeRigor

项目级 AI 工程接入体系：统一主入口协调两个独立模块，先配置工程技能与工作流，再建设三层规则。所有安装默认只作用于指定目标项目。

| Skill | 用途 |
|---|---|
| [viberigor](viberigor/SKILL.md) | 统一选择范围、目标 Agent、文件归属与入口写入，完整接入从这里开始 |
| [setup-engineering-skills](setup-engineering-skills/SKILL.md) | 安装项目技能、配置 Greenfield／Brownfield 工作流，可独立使用 |
| [repo-rule-system](repo-rule-system/SKILL.md) | 建设 L1 工具检查、L2 目录规则、L3 全局与专题规则，可独立使用 |

## 使用

在目标项目安装这三个 Skill，或在本仓库直接指定对应 `SKILL.md`。完整接入需要两个模块可被定位；模块不必由独立 Agent 执行。使用 Skills CLI 时，在目标项目根运行，填入本仓库实际来源和目标 Agent id：

```sh
npx --yes skills add <本仓库来源> --skill viberigor setup-engineering-skills repo-rule-system --agent <目标Agent> --copy -y
```

这只是安装本体系；不会自动给项目执行接入。接着可请求：

> 用 VibeRigor 为这个项目完整接入工程体系，目标支持 Codex 和 Claude Code。

也可请求“仅更新工作流”“仅更新规则”或“仅安装工程技能”。用户已指定目标 Agent 时不重复询问；首次没有目标时询问使用意图，目录与加载差异由体系核实。

## 产物与兼容

自有文档默认集中在目标项目 `.viberigor/`，沿用项目已有等价位置。Agent 原生入口、技能、目录规则、检查脚本、CI 与第三方工具产物保留实际有效位置，由 manifest 和索引统一登记。共同入口使用单一受管区块，保留用户内容；单独调用模块也遵守同一协议。

- [文件布局、共享写入与恢复协议](viberigor/references/project-contract.md)
- [Agent 目录、入口与验证说明](viberigor/references/agent-adapters.md)
- [按需求聚合的第三方产物路径协议](viberigor/references/artifact-paths.md)
- [Engine 的固定候选、主辅交接与阶段验收](viberigor/references/engine.md)
- [安装闭环与阶段能力核对](viberigor/references/installation.md)
- [外部版本核对记录](external-versions.json)

安装时根据选定流程补齐必需能力：先核对真实来源、精确名称与 CLI 参数，再检查落盘、必要资源、Agent 发现及阶段缺口。基础三包安装完成不等于全流程已就绪。当前在现有工作区执行，不接入 worktree；此约束同时传给第三方 Skill，避免其默认指令间接创建工作树。版本文件记录核对基线，不强制永久锁定；项目 manifest／安装报告记录实际装入版本。

Engine 通过指令与已有执行记录实现，不是额外运行程序。它按阶段内的具体问题自动选择既定清单中的一个主 Skill，辅助调用须有明确触发，默认只返回意见；切换须继承已有成果，重要分歧按需求与证据协调，必要门禁缺失就保留阻塞。项目化正文默认放 `.viberigor/workflow/engine.md`，问题、调用、裁决和验收沿用同一执行记录。配置工程体系不自动开始业务研发。

执行中产生的文档默认集中在 `.viberigor/artifacts/`：项目共有资料放 `project/context/`、`project/architecture/`；每个独立需求放 `changes/<需求编号-简短名称>/`，按需包含 `requirement.md`、`design.md`、`plan.md`、`verification.md`、`knowledge.md`。子任务、重试和跨会话共用原需求目录，原生需求目录登记复用，不复制。工程接入时只配置这套约定，不创建空需求目录。调用第三方前传入具体输出路径，之后检查完整差异。

文件落盘与目标 Agent 加载分别验证；本仓库的适配表是文档调研基线，不代表已完成各 Agent 的实际联合运行。

## 维护与发布

两个模块的业务内容各自维护。共同写入协议、产物路径协议、Engine、安装闭环、Agent 适配和 manifest 模板以 `viberigor/` 内文件为唯一维护源；外部版本以根目录 `external-versions.json` 为维护源。独立安装的模块携带生成副本，避免依赖安装后的兄弟目录布局。更新维护源后执行：

```sh
node tools/sync-shared.mjs
node tools/sync-shared.mjs --check
```

发布时三个包保持同一协议版本，分别包含本地可读取的公共资源与许可证。主入口按已发现的技能路径定位模块，不能假定安装器将三个目录放在同一层。不要手改模块中的公共资源副本。
