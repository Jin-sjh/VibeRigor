# 安装核对

本技能包通过 Agensi 交付，不需要把 Skill 装进项目。本文由 `vr-onboard` 在接入时执行：检查环境、核对能否加载、登记。

## 1. 检查环境

只检查并报告，缺什么由用户自己安装。

| 需要 | 用于 |
|---|---|
| Git | 全部 |
| Node.js 22 或更高 | 运行 `vr-onboard` 的 manifest 脚本 |
| Agent 已连接 Agensi | 加载本技能包的 Skill；之后每个新会话都需要 |

## 2. 核对

逐项核对，全部通过才算安装完成：

1. 不带 `path` 调用一次 `get_skill`，返回的技能包内容里列出了 [能力对照表](engine.md) 里的每个 Skill。
2. 加载 `vr-workflow-setup` 和 `vr-rule-system`，确认能取到它们 `references/` 和 `assets/` 下的文件。
3. 项目技能目录（Claude Code 是 `.claude/skills/`，Codex 是 `.agents/skills/`）和用户级技能目录（例如 `~/.claude/skills/`）里没有本地安装的 `vr-*` Skill。只列出目录名，不读内容也不修改。本地还装着旧版时，Agent 可能用本地的旧版而不是技能包里的新版。有就列给用户，建议卸载或停用：用 Skills CLI 装的可以用 `npx --yes skills remove <目录名>... -y` 卸载（用户级加 `-g`；先运行 `npx --yes skills remove --help`，以实际输出为准），手工放进去的手工删。是否处理由用户决定，这一项不影响安装是否完成；用户不处理的，在执行记录“安装结果”表的下方逐个写明目录名，记为风险。
4. 目标 Agent 没有浏览器工具时，在结果里注明浏览器测试会退化为端到端测试。

加载不到的 Skill 记为缺口，并请用户检查 Agent 与 Agensi 的连接。

技能包更新后不需要重装：Agensi 每次交付最新版本。项目跟进新版按 [升级](upgrade.md) 执行。

## 3. 登记

把结果写进执行记录的“安装结果”：每个 Skill 是可加载还是缺失，以及是否已在目标 Agent 会话里实测调用。没有实测的记为待验证。“实测”指 Agent 在会话里通过 Agensi 加载了这个 Skill 并照它执行。之后在流程里第一次实际用到某个 Skill 时，把它改为已实测。
