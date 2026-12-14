# 通过 Agensi 使用本技能包

这个技能包的 Skill 由 Agensi 在线交付：Agent 通过 Agensi 的 MCP 用 `get_skill` 加载它们，Skill 不装进项目，也不存进任何技能目录。各 Skill 正文是按“装进项目”写的，通过 Agensi 使用时按下面的对应关系理解。本文件随每个 Skill 一起送达，与正文冲突时以本文件为准。

## 加载 Skill 和文件

- 正文说“读某个 Skill 的 `SKILL.md`”“按 Engine 选用某个 Skill”时，用 `get_skill({ slug: <本技能包的 slug>, path: "skills/<Skill 名>" })` 加载它。slug 就是加载本技能包时用的那个。
- 正文链接到另一个 Skill 的文件（如 `../vr-onboard/references/engine.md`）时，用 `get_skill({ slug, file: "skills/vr-onboard/references/engine.md" })` 取这个文件。
- 每次需要时重新加载，不复用旧副本，也不把 Skill 的文件存进项目或技能目录。
- 正文里的模板（`assets/`、`templates/` 下的文件）是写进项目的产物格式：照模板生成项目文件属于产出，可以写进项目。`vr-rule-system` 的 `assets/check-commit-msg.sh` 也是这样：它是写进用户项目的提交信息检查脚本，按正文的说明原样写入。

## 运行脚本

- `vr-onboard` 的 `scripts/manifest.mjs` 按 Agensi 的方式运行：原样写到项目外的临时文件，在**项目根**执行，执行后删除。正文里的 `node <vr-onboard 的目录>/scripts/manifest.mjs <命令>`，换成在项目根执行这个临时文件加同样的参数。临时文件用固定的文件名，例如系统临时目录下的 `viberigor-manifest.mjs`，删除时直接删这个文件，不用命令替换拼出路径。
- 脚本里已写入本技能包的版本号，不读 `VERSION` 文件；两者的版本号相同。

## 安装、重装和清理

- 不需要安装命令。正文里的“安装核对”按本技能包里 `vr-onboard` 的 [安装核对](../skills/vr-onboard/references/installation.md) 执行，它已经改写为 Agensi 版本。
- 正文里的“已安装”“装着的 Skill”，指能通过 Agensi 加载的 Skill。“技能目录”“项目技能目录”指本技能包。
- 正文里的“重装”“重跑安装命令”不需要做：Agensi 每次都交付最新版本。技能包更新后，`manifest.mjs version` 会显示新版本，按升级流程跟进项目即可。
- 升级第 3 步的“清理升级说明点名的 Skill”只在项目或用户级技能目录里还留有本地安装的旧版 `vr-*` Skill 时适用：列给用户，由用户决定是否移除；技能包本身不需要清理。`skills-lock.json` 只与本地安装有关，没有这个文件就跳过与它有关的检查。
- 执行记录“安装结果”表的“结果”一列，填“可加载”或“缺失”。

## 写进项目的说法

以后的新会话只读项目文件，没有加载过本技能包，所以 slug 必须写进项目：

- 项目版 Engine 能力对照表开头那句里的 `<本技能包的 slug>`，换成本次加载本技能包实际用的 slug。
- 入口受管区块按协议写，并加一句：“本项目的 VibeRigor Skill 通过 Agensi 加载：`get_skill({ slug: "<实际的 slug>", path: "skills/<Skill 名>" })`。新会话需要连接 Agensi。本地装着同名的 `vr-*` Skill 时不用本地的，一律通过 get_skill 加载。”
- 执行记录、汇报和模板里的“已安装”按“可加载”理解，“按名称加载”按“通过 get_skill 加载”理解。
