# Agent 项目级适配

核对日期：2026-12-02。此表是调研基线，不是永久兼容承诺；执行时依据目标使用端、实际版本、官方文档和所用安装工具核实。维护源为本仓库同路径文件，模块副本由 `tools/sync-shared.mjs` 发布。

## 目标判定

按本次用户指定 → 已登记的项目目标选择，首次不明确才询问一次，允许多选。目录残留、机器装有某工具、当前执行 Agent 都只是线索，不自动代表用户意图。记录 IDE／CLI／桌面／云端等具体使用端；本地文件能被发现不证明云端能获取。

## 已核实路径与入口

所有目录均相对目标项目根。技能安装位置、规则作用域目录、项目启动入口是三个不同概念。

| 目标 | Skills CLI id | CLI 项目安装目录 | 原生发现与规则入口依据 |
|---|---|---|---|
| Codex | `codex` | `.agents/skills/` | 官方项目技能位置为 `.agents/skills/`；入口 `AGENTS.md`，嵌套指令与 override 的发现规则需核对 |
| Claude Code | `claude-code` | `.claude/skills/` | 项目技能 `.claude/skills/`；`CLAUDE.md` 支持 `@path` 导入；直接读取 `AGENTS.md` 受版本和设置影响；原生目录规则为 `.claude/rules/` |
| Qoder IDE／Qoder CN | `qoder`／`qoder-cn` | `.qoder/skills/` | Qoder IDE 官方支持 `.qoder/skills/`、项目 `AGENTS.md` 和 `.qoder/rules/`；CN 与 CLI 的实际加载机制分别核实 |
| Gemini CLI | `gemini-cli` | `.agents/skills/` | 原生支持 `.gemini/skills/` 与 `.agents/skills/`，同层级后者优先；默认入口 `GEMINI.md`，支持 `@file.md` 导入 |
| GitHub Copilot | `github-copilot` | `.agents/skills/` | 官方列出 `.github/skills/`、`.claude/skills/`、`.agents/skills/`；按具体使用端核对规则入口和支持范围 |
| Cursor | `cursor` | `.agents/skills/` | 此行为已核实 CLI 映射；项目已有 `.cursor/skills/` 时先核对当前使用端与版本的发现能力，不自动迁移；原生入口和规则能力执行前再核实 |

Claude Code 的一个兼容选择是由需要的 `CLAUDE.md` 使用 `@AGENTS.md` 导入共享正文；仅在关系有效、无环、保留现有内容且符合用户目标时采用。不能为只有 Codex 的项目额外创建 Claude 入口，也不能把 `@path` 当作所有 Agent 的通用导入语法。Codex 入口引用外部正文时写明确的先读要求，不声称 Markdown 链接或 `@path` 已自动展开。

多个 Agent 共同支持一个技能目录时，可复用一份副本；没有验证共享发现能力时保留必要的原生安装。检查同名冲突覆盖所有目标实际发现目录，包括兼容目录和可能遮蔽项目技能的用户级技能；只读检查用户级，不替用户安装或覆盖。跳过已有同名技能后，分别说明磁盘存在与实际解析的版本；不要为了消除遮蔽而删全局文件。

## 安装与验证

1. 确定目标、安装器版本和每个工具自身的 Agent id。记录来源版本；安装器映射变化时更新实际结果，不能默默切成全局或给所有已探测 Agent 安装。
2. 在已解析的目标项目根执行 setup 的安装命令，显式传目标 Agent；不使用 `-g`。保持已有 `--copy` 策略，避免 Windows 链接权限造成不必要依赖。安装器自身的锁文件留在实际生成位置。
3. 安装前检查所有计划落点和同名技能，剔除已有项。安装后检查实际差异、退出码、目录、锁文件和技能名称；失败时先确认部分成功范围再重试。同一个目录共享多个 Agent 时不重复覆盖同名副本。
4. 记录每个目标的技能发现结果及入口／规则加载结果。需要重载或新会话时依官方机制执行；不能操作目标 Agent 时标为待验证。原生目录自动匹配不可用时，用共享协议的路径索引和先读要求降级，明确降级状态。

不支持或无法核实的 Agent：先完成已授权且与 Agent 无关的正文整理，保留待接入状态。先找其官方项目级发现、入口和作用域机制，再查安装器支持；没有证据就不猜目录、不使用 `--agent all`、不套用最近似 Agent。只向用户询问无法自动确定的使用意图或具体冲突。

## 调研来源

- [Codex 技能发现](https://learn.chatgpt.com/docs/build-skills)、[AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [Claude Code 技能](https://code.claude.com/docs/en/skills)、[入口与目录规则](https://code.claude.com/docs/en/memory)
- [Qoder IDE 技能](https://docs.qoder.com/extensions/skills)、[规则](https://docs.qoder.com/user-guide/rules)
- [Gemini CLI 技能](https://geminicli.com/docs/cli/skills/)、[GEMINI.md](https://geminicli.com/docs/cli/gemini-md/)
- [Copilot 技能与使用端差异](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)
- [Skills CLI 支持的 Agent 与安装路径](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)

官方发现能力和 CLI 路径须交叉核对；以上表格未验证所有目标的联合运行，也未替目标项目执行安装。
