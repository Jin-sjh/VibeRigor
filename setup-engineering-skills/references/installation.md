# 安装

维护源是 `viberigor/references/installation.md`，由 setup 模块执行。按所选流程把该流程用到的框架全部装上，使 [能力对照表](engine.md) 里的每个能力都有可调用的 Skill。

下面的命令来自各框架官方文档（核对日期 2026-12-03），尚未在目标环境实际运行。每个命令行工具第一次使用前先运行它的 `--help`，以实际输出为准；与本文不符时按实际输出执行，并在执行记录里写明差异。

## 1. 检查环境

只检查并报告，缺什么由用户自己安装。全部满足后再进入第 2 步。

| 需要 | 用于 |
|---|---|
| Git | 全部 |
| Node.js 22.20 或更高、npm | Skills CLI、OpenSpec、BMAD、Task Master |
| Python 3.11 或更高、uv | Spec Kit、BMAD |
| Bun、Git Bash | GStack（仅在用户同意安装 GStack 时） |
| Node.js 24 或更高 | GSD（仅在用户选择 GSD 时） |

## 2. 确定安装范围

**项目级规则**：技能和配置写在目标项目里；命令行工具本身可以装在用户级。唯一的例外是 GStack，见下文。

**目标 Agent**：用用户指定的 Agent。用户没指定时询问一次。

**安装集合**按流程确定：

| 框架 | 新项目（七阶段） | 历史项目（十阶段） |
|---|---|---|
| 基础三包 | 装 | 装 |
| 历史项目专项 Skill | | 装 |
| OpenSpec | 装 | 装 |
| Spec Kit | 装 | |
| BMAD（v6） | 装 | 装 |
| Task Master | 装 | 装 |
| Compound Engineering | 装 | 装 |
| GStack | 征得同意后装 | 征得同意后装 |
| GSD | 用户选择时才装 | 用户选择时才装 |

目标项目里已有同名 Skill 时跳过它并在结果里注明。

## 3. 逐个安装

每装完一个框架，查看 `git status` 和差异，确认只出现了预期的文件，再装下一个。多个框架会修改同一个 `.claude/settings.json`，每次都核对之前的条目仍然保留。

### 基础三包与历史项目专项（Skills CLI）

在目标项目根执行，显式列出技能名和目标 Agent：

```sh
npx --yes skills add <来源>@<提交> --skill <技能名...> --agent <目标Agent...> --copy -y
```

| 来源 | 基础 Skill |
|---|---|
| `addyosmani/agent-skills` | git-workflow-and-versioning、api-and-interface-design、context-engineering、documentation-and-adrs、ci-cd-and-automation、security-and-hardening、performance-optimization |
| `mattpocock/skills` | setup-matt-pocock-skills、grill-with-docs、domain-modeling、codebase-design、ask-matt、writing-for-agents |
| `obra/superpowers` | using-superpowers、brainstorming、writing-plans、executing-plans、test-driven-development、systematic-debugging、verification-before-completion、requesting-code-review、receiving-code-review、subagent-driven-development、dispatching-parallel-agents、finishing-a-development-branch、writing-skills、diagnosing-superpowers |

历史项目另装：

| 来源 | 专项 Skill |
|---|---|
| `addyosmani/agent-skills` | source-driven-development、doubt-driven-development、incremental-implementation、planning-and-task-breakdown、code-review-and-quality、deprecation-and-migration、code-simplification、browser-testing-with-devtools、accessibility-engineering、observability-and-instrumentation、shipping-and-launch |
| `mattpocock/skills` | improve-codebase-architecture |

提交号见 Engine 的“框架版本”。

### OpenSpec

```sh
npm install -g @fission-ai/openspec@latest
openspec init --tools <claude,codex 中的目标> --scope project
```

`--scope project` 必须带上，它让技能写进项目。

### Spec Kit（新项目）

```sh
uv tool install specify-cli
specify init --here --non-interactive --integration claude --script ps
specify integration install codex
```

第二个 Agent 用 `specify integration install` 追加；只有一个目标 Agent 时只执行对应的那一条。非 Windows 环境把 `--script ps` 换成 `--script sh`。

### BMAD（锁定 v6）

```sh
npx bmad-method@6 install
```

按安装器提示选择目标项目目录和目标 Agent。

### Task Master（只作状态库）

```sh
npx -y --package=task-master-ai task-master init --yes
```

`--yes` 会跳过模型配置，这正是需要的。然后把它的 MCP 服务登记到项目级，并只开放不调用模型的工具：

```sh
claude mcp add taskmaster-ai --scope project --env TASK_MASTER_TOOLS=get_tasks,get_task,next_task,set_task_status,add_task,add_subtask,add_dependency,remove_dependency,validate_dependencies,remove_task -- npx -y task-master-ai
```

Codex 的 MCP 登记写在项目的 `.codex/config.toml`，按 Codex 当前文档填写同样的命令和环境变量。

初始化不会创建 `tasks.json`；第一个任务用 MCP 工具 `add_task` 的手工字段写入，文件会随之生成。

### Compound Engineering

Claude Code：

```sh
claude plugin marketplace add EveryInc/compound-engineering-plugin
claude plugin install compound-engineering --scope project
```

Codex：

```sh
codex plugin marketplace add EveryInc/compound-engineering-plugin
codex plugin add compound-engineering@compound-engineering-plugin
```

### GStack（用户级，需同意）

安装前向用户说明并得到明确同意：GStack 只能装到用户目录（如 `~/.claude/skills/gstack`），并会在用户级的 Agent 设置里加入钩子，影响这台机器上的所有项目。

用户同意后：

```sh
git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack
cd ~/.claude/skills/gstack && ./setup
./setup --add-include qa-only
```

目标含 Codex 时再执行 `./setup --host codex`。Windows 上在 Git Bash 里运行。

用户不同意时跳过，Engine 改用“GStack 未安装时的替代”；项目里还没有 `browser-testing-with-devtools` 时从 `addyosmani/agent-skills` 补装它。

### GSD（用户选择时）

```sh
npx @opengsd/gsd-core@latest --claude --local
```

它会向项目的 `.claude/settings.json` 写入多类钩子和权限，安装前向用户说明。

## 4. 核对并登记

逐项核对，全部通过才算安装完成：

- 安装集合里的每个 Skill 都能在目标 Agent 的项目技能目录里找到，名称与能力对照表一致。
- 每个框架的项目目录已生成（如 `openspec/`、`.specify/`、`.taskmaster/`）。
- 能力对照表里所选流程用到的每一行都有可调用的 Skill；对不上的行记为缺口。

把结果写进执行记录的“安装结果”：装上的、跳过的、失败的、用户拒绝的，以及尚未在目标 Agent 会话里实测调用的（记为待验证）。
