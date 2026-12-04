# 参与贡献

## 自检

改动后运行自检，它也会在每次 PR 时自动运行：

```sh
node tools/check.mjs
```

它检查：Engine 对照表里的 Skill 都存在、目录名与 `name` 一致、[上游映射表](UPSTREAM.md) 与收录的 Skill 一一对应、相对链接可打开、Skill 之间的引用有效、没有某个 Agent 专有的工具说法。

## 版本

自检还对比基线提交（本地是与 `main` 的分叉点，CI 里是第一父提交）检查版本：

- `skills/` 有改动时，[VERSION](skills/vr-onboard/VERSION) 必须变，[升级说明](skills/vr-onboard/references/upgrade-notes.md) 里要有这一版的一节。
- 流程、Engine 或模板的源文件有改动时，至少升次版本号。
- 删掉的 Skill 必须在这一版的升级说明里点名。

版本号三段的含义和升级说明的写法见升级说明的开头。每个版本合并后在 Git 上打 `v主.次.修` 标签，供查阅和对比。

## 升级收录的 Skill

升级某个收录的 Skill 时，对比上游新旧提交之间该目录的差异，手工合并进我们的版本，再更新映射表里的提交号和“改动”一列。第三方内容的来源与许可证都在映射表里。
