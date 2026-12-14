# 安装核对

工程体系用到的 Skill 都在 VibeRigor 仓库的 `skills/` 下，用一条命令装进目标项目，不需要再安装其他框架。本文由 `vr-onboard` 在接入时执行：检查环境、核对安装结果、登记。

## 1. 检查环境

只检查并报告，缺什么由用户自己安装。

| 需要 | 用于 |
|---|---|
| Git | 全部 |
| Node.js 22 或更高、npm | 运行 Skills CLI 和 `vr-onboard` 的 manifest 脚本 |

## 2. 安装命令

用户通常已经执行过这一步。缺 Skill 时让用户在目标项目根执行，`--agent` 填目标 Agent（如 `claude-code`、`codex`，可以填多个）：

```sh
npx --yes skills add Jin-sjh/VibeRigor --skill "*" --agent <目标Agent> --copy -y
```

Skills CLI 第一次使用前先运行 `npx --yes skills add --help`，以实际输出为准；与本文不符时按实际输出执行，并在执行记录里写明差异。

安装会把每个 Skill 的完整目录复制到目标 Agent 的项目技能目录（Claude Code 是 `.claude/skills/`，Codex 是 `.agents/skills/`），并在项目根生成 `skills-lock.json`。这个文件由 Skills CLI 维护，建议提交进版本库。

## 3. 核对

逐项核对，全部通过才算安装完成：

1. [能力对照表](engine.md) 里的每个 Skill，都能在目标 Agent 的项目技能目录里找到，目录名与 `SKILL.md` 的 `name` 一致。
2. 带子目录的 Skill 完整：例如 `vr-spec-propose` 有 `templates/` 和 `references/`，`vr-workflow-setup` 有 `references/` 和 `assets/`。
3. 用户级技能目录里没有会和项目里的 Skill 冲突的 `vr-*` Skill。用户级目录在项目之外，例如 Claude Code 的 `~/.claude/skills/`；只列出目录名，不读内容也不修改。Agent 的技能列表里能看到用户级 Skill 时以列表为准。要找的有两类：
   - **与本体系同名的**，如 `vr-onboard`、`vr-spec-propose`，通常是以前装到用户级的旧版。有的 Agent 遇到同名 Skill 时用户级优先于项目级（Claude Code 的个人级 Skill 就优先于项目级），项目里装的新版会被它遮住。
   - **本体系已删除或改名的旧名**，即 [升级说明](upgrade-notes.md) 各节“删除的 Skill”和“改名的 Skill”里的旧目录名，例如 1.0.0 改名前需求澄清、调试、代码审查各自的旧目录名；以及去掉 `vr-` 前缀后与本体系同名的。它们遮不住项目里的 Skill，但内容相近，会出现在同一个技能列表里，让 Agent 选错。

   有就列给用户，建议两类都卸载或停用。用户级目录由用户自己处理：用 Skills CLI 装的可以用 `npx --yes skills remove <目录名>... -g -y` 卸载（先运行 `npx --yes skills remove --help`，以实际输出为准），手工放进去的手工删。是否处理由用户决定，这一项不影响安装是否完成；用户不处理的，在执行记录“安装结果”表的下方逐个写明目录名，记为风险。
4. 目标 Agent 没有浏览器工具时，在结果里注明浏览器测试会退化为端到端测试。

对不上的 Skill 记为缺口，并告诉用户重新执行第 2 步的命令。

VibeRigor 出了新版时也是重新执行第 2 步的命令：它会覆盖同名 Skill 并补装新增的，但不会移除已被删除或改名的旧 Skill，这部分由 [升级](upgrade.md) 清理。新版是主版本时，重装之前先把进行中的任务做完或放弃，原因和做法见升级的第 2 步。重装会不提示地覆盖技能目录里手工改过的文件，所以装进项目的 Skill 不要手改，项目特有的调整写到 `.viberigor/` 下的流程和规则里。

## 4. 登记

把结果写进执行记录的“安装结果”：每个 Skill 是已安装还是缺失，以及是否已在目标 Agent 会话里实测调用。没有实测的记为待验证。“实测”指 Agent 在会话里按名称加载了这个 Skill 并照它执行；按文件路径读它不算。之后在流程里第一次实际用到某个 Skill 时，把它改为已实测。
