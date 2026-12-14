# 提交信息检查

提交信息的首行格式能机械判定，属于 L1。每个是 Git 仓库的项目都接入这一条；不是 Git 仓库时在 L1 结果里记“待接入”。

## 1. 定格式

按顺序取第一个有结果的：

1. **现成约定**：commitlint 等工具的配置、贡献文档或现有规则里写明的格式。
2. **提交历史的主流写法**：读最近 50 条非合并提交，过半数符合同一种写法时取它。
3. **默认格式**：`vr-git` 的 `<type>: <描述>` 和它的六个 type。

把格式、依据和下面要写的文件列进 `SKILL.md` 第 2 节的方案，用户确认后实施。第 2、3 种是新约定，方案里写明“项目原先没有成文的提交格式”。

## 2. 放检查脚本

项目已有提交信息检查（如 commitlint）时沿用它，跳到第 4 节，只核对它在本地和 CI 都会执行。

否则把 [检查脚本](../assets/check-commit-msg.sh) 复制到 `tools/check-commit-msg.sh`。它只检查首行：

- 首行是 `<type>[(scope)][!]: <描述>`，type 在允许列表内，描述非空。
- `Merge `、`Revert "`、`fixup! `、`squash! `、`amend! ` 开头的首行放行，它们由 Git 生成。
- 长度、大小写、语言和正文不检查。正文有没有写清原因由代码审查判断。

定下的格式与默认不同时，改脚本开头的 `TYPES` 或 `PATTERN`。脚本是格式的唯一权威正文：规则和专题里写“格式见 `tools/check-commit-msg.sh`”，不再抄一份 type 列表。项目的 type 与 Skill 的不同时，按 `SKILL.md` 第 5 节生成 Git 工作流专题，说明每个 type 的含义。

在 `.gitattributes` 里给脚本和 hook 目录加 `text eol=lf`。检出成 CRLF 的脚本在 Windows 上无法执行。

## 3. 接本地 hook

| 项目现状 | 做法 |
|---|---|
| 用 husky、lefthook、pre-commit 等 hook 管理工具 | 在它的配置里加 `commit-msg` 一项，执行 `sh tools/check-commit-msg.sh <提交信息文件>` |
| `core.hooksPath` 已指向项目自己的目录 | 在那个目录里加 `commit-msg`；已有 `commit-msg` 时在它里面加一行调用 |
| 都没有 | 新建 `tools/git-hooks/commit-msg`，再执行 `git config core.hooksPath tools/git-hooks` |

`commit-msg` 的内容：

```sh
#!/bin/sh
exec sh "$(git rev-parse --show-toplevel)/tools/check-commit-msg.sh" "$1"
```

用 `git add --chmod=+x` 加入它，macOS 和 Linux 只执行有可执行位的 hook。

**原有的本地 hook。** 设置 `core.hooksPath` 之后 Git 不再读 `.git/hooks/`。设置前列出 `.git/hooks/` 里不带 `.sample` 后缀的文件：有就停下，把文件名列给用户，由用户决定迁进 `tools/git-hooks/` 还是放弃本地 hook 只接 CI。

**启用命令。** `core.hooksPath` 和各 hook 管理工具的安装都是每个克隆做一次的本地配置。把启用命令（如 `git config core.hooksPath tools/git-hooks`）写进全局规则正文“验证”一节，任务流程在任务开始前按它核对。

## 4. 接 CI

本地 hook 可以用 `--no-verify` 跳过，CI 是跳不过的入口。

- 项目有 CI：在现有配置里加一步，取完整历史后运行 `sh tools/check-commit-msg.sh --range <合并基点>..<PR 的头提交>`。CI 配置只允许已有流水线调整时，把这一步列进方案等用户确认。
- 项目没有 CI：不新建流水线，L1 结果记“部分覆盖：本地 hook 已接入，CI 待接入”。

这一步要在代码托管平台的分支保护里设为必过才会阻断合并。这项配置不了，在结果里写明，请用户设置。

## 5. 写进规则并验收

全局规则正文“验证”一节加一行：改了“任何提交”，跑 `sh tools/check-commit-msg.sh --range <任务起点>..HEAD`，检查状态按实际填；同一节写启用命令。

验收时实际运行：

1. 一条不合格的首行和一条合格的首行各写进临时文件，交给脚本，退出码分别是 1 和 0。
2. 接了本地 hook 时，`git commit --allow-empty -m "<不合格的首行>"` 被拒绝，没有产生提交。
3. `--range HEAD~20..HEAD` 跑最近 20 条提交，结果写进汇报。仓库不到 21 条提交时 `HEAD~20` 不存在，命令会以退出码 2 报错，改用 `--range HEAD` 检查全部提交。历史提交不合格不算失败，也不改写它们；检查从接入之后的提交起生效。

## 升级时补装

由 `vr-onboard` 的升级调用时，项目已有提交信息检查就跳过；没有就执行第 1 至 5 节，与全新接入有三处不同：

- 第 1 节定出的格式直接采用，不等用户确认。
- 不提交。新增和修改的文件留在工作区。
- 第 3 节“原有的本地 hook”照旧停下询问。

把这些交给 `vr-onboard` 写进升级汇报：采用的格式和依据、写了哪些文件、改格式的位置（脚本开头的 `TYPES` 和 `PATTERN`）、撤销 `core.hooksPath` 的命令 `git config --unset core.hooksPath`。Git 丢弃工作区改动不会撤销这条配置。
