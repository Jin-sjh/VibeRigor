# 上游映射表

VibeRigor 正在把改编自上游的 Skill 逐个重写为原创，做法见 [Skill 库重构设计](docs/design/skill-library-rewrite.md)。本文分两部分：

- **映射**：仍含改编文本的 Skill。首次收录时原样复制，只把 `SKILL.md` 的 `name` 改成带 `vr-` 前缀的名称；之后的修改记在“改动”一列。一个 Skill 目录里的所有文件都重写完成后，才从这张表移到“致谢”。
- **致谢**：已重写为原创的 Skill，以及重写时参考了思路的上游。

`skills/` 里不在“映射”表中的 Skill 都是本仓库原创。

升级映射表里的某个 Skill 时，对比上游新旧提交之间该目录的差异，手工合并进我们的版本，再更新本表的提交号。

## 映射

| 我们的 Skill | 上游仓库 | 上游路径 | 提交 | 改动 |
|---|---|---|---|---|
| `vr-brainstorming` | obra/superpowers | `skills/brainstorming` | `22f0b46` | 改名；设计确认后交回工作流，不再调用 writing-plans；设计文档写入 `.viberigor/changes/<需求名>/design.md`；删除可视化服务（`scripts/`、`visual-companion.md`）及相关段落；前置阶段没有需求目录时写进 architecture.md |
| `vr-test-driven-development` | obra/superpowers | `skills/test-driven-development` | `22f0b46` | 改名；删除对未收录的 writing-skills 的引用 |
| `vr-systematic-debugging` | obra/superpowers | `skills/systematic-debugging` | `22f0b46` | 改名；Skill 引用改为 vr- 名称 |
| `vr-verification-before-completion` | obra/superpowers | `skills/verification-before-completion` | `22f0b46` | 仅改名 |
| `vr-requesting-code-review` | obra/superpowers | `skills/requesting-code-review` | `22f0b46` | 改名；示例里的计划路径改为 OpenSpec 的 `tasks.md`；开头加 VibeRigor 说明：审查范围是任务起点到 HEAD，不建 worktree，不用于评审文档；审查模板里去掉建 worktree 的做法 |
| `vr-receiving-code-review` | obra/superpowers | `skills/receiving-code-review` | `22f0b46` | 仅改名 |
| `vr-domain-modeling` | mattpocock/skills | `skills/engineering/domain-modeling` | `fe3b143` | 改名；开头加 VibeRigor 路径说明（术语表、ADR）；Skill 引用改为 vr- 名称；ADR 的格式和保留规则以 vr-documentation-and-adrs 为准 |
| `vr-codebase-design` | mattpocock/skills | `skills/engineering/codebase-design` | `fe3b143` | 改名；开头加 VibeRigor 路径说明（术语表、ADR）；Skill 引用改为 vr- 名称 |
| `vr-improve-codebase-architecture` | mattpocock/skills | `skills/engineering/improve-codebase-architecture` | `fe3b143` | 改名；去掉 `disable-model-invocation`；开头加 VibeRigor 路径说明（术语表、ADR）；Skill 引用改为 vr- 名称；“Call the Skill tool”改为中性说法；修正两处引用的 Skill 名 |
| `vr-grilling` | mattpocock/skills | `skills/productivity/grilling` | `fe3b143` | 仅改名 |
| `vr-source-driven-development` | addyosmani/agent-skills | `skills/source-driven-development` | `e997ac5` | 改名；Skill 引用改为 vr- 名称 |
| `vr-doubt-driven-development` | addyosmani/agent-skills | `skills/doubt-driven-development` | `e997ac5` | 改名；Skill 引用改为 vr- 名称；未收录的 debugging-and-error-recovery 改指 vr-systematic-debugging；对上游 agents/ 目录的引用改为通用的子 agent 说法；开头加 VibeRigor 说明：默认跳过跨模型复核提问，未收录的命令和角色改用收录的 Skill |
| `vr-context-engineering` | addyosmani/agent-skills | `skills/context-engineering` | `e997ac5` | 仅改名 |
| `vr-api-and-interface-design` | addyosmani/agent-skills | `skills/api-and-interface-design` | `e997ac5` | 改名；Skill 引用改为 vr- 名称 |
| `vr-documentation-and-adrs` | addyosmani/agent-skills | `skills/documentation-and-adrs` | `e997ac5` | 改名；开头加 VibeRigor 路径说明（术语表、ADR）；Skill 引用改为 vr- 名称；注明它是 ADR 格式的权威 |
| `vr-incremental-implementation` | addyosmani/agent-skills | `skills/incremental-implementation` | `e997ac5` | 改名；Skill 引用改为 vr- 名称；删除指向 TDD Skill 里不存在章节的引用；Scope Discipline 一节加 VibeRigor 说明：范围外的缺陷用 vr-issue-capture 记下 |
| `vr-planning-and-task-breakdown` | addyosmani/agent-skills | `skills/planning-and-task-breakdown` | `e997ac5` | 改名；Skill 引用改为 vr- 名称；开头加 VibeRigor 说明：只提供拆解方法，输出写进 tasks.md 或 roadmap.md |
| `vr-code-simplification` | addyosmani/agent-skills | `skills/code-simplification` | `e997ac5` | 仅改名 |
| `vr-deprecation-and-migration` | addyosmani/agent-skills | `skills/deprecation-and-migration` | `e997ac5` | 改名；Skill 引用改为 vr- 名称 |
| `vr-performance-optimization` | addyosmani/agent-skills | `skills/performance-optimization` | `e997ac5` | 改名；Skill 引用改为 vr- 名称 |
| `vr-security-and-hardening` | addyosmani/agent-skills | `skills/security-and-hardening` | `e997ac5` | 改名；Skill 引用改为 vr- 名称；未收录的 debugging-and-error-recovery 改指 vr-systematic-debugging |
| `vr-ci-cd-and-automation` | addyosmani/agent-skills | `skills/ci-cd-and-automation` | `e997ac5` | 改名；Skill 引用改为 vr- 名称；未收录的 debugging-and-error-recovery 改指 vr-systematic-debugging |
| `vr-observability-and-instrumentation` | addyosmani/agent-skills | `skills/observability-and-instrumentation` | `e997ac5` | 改名；Skill 引用改为 vr- 名称；未收录的 debugging-and-error-recovery 改指 vr-systematic-debugging |
| `vr-accessibility-engineering` | addyosmani/agent-skills | `skills/accessibility-engineering` | `e997ac5` | 改名；Skill 引用改为 vr- 名称；删除指向未收录的 agents/ 目录的引用 |
| `vr-code-review-and-quality` | addyosmani/agent-skills | `skills/code-review-and-quality` | `e997ac5` | 改名；Skill 引用改为 vr- 名称；删除对未收录的 constraint-driven-development 的引用 |
| `vr-browser-testing-with-devtools` | addyosmani/agent-skills | `skills/browser-testing-with-devtools` | `e997ac5` | 仅改名 |
| `vr-git-workflow-and-versioning` | addyosmani/agent-skills | `skills/git-workflow-and-versioning` | `e997ac5` | 改名；Skill 引用改为 vr- 名称 |
| `vr-shipping-and-launch` | addyosmani/agent-skills | `skills/shipping-and-launch` | `e997ac5` | 改名；Skill 引用改为 vr- 名称 |
| `vr-frontend-ui-engineering` | addyosmani/agent-skills | `skills/frontend-ui-engineering` | `e997ac5` | 改名；Skill 引用改为 vr- 名称 |
| `vr-idea-refine` | addyosmani/agent-skills | `skills/idea-refine` | `e997ac5` | 改名；AskUserQuestion 工具改为直接询问用户 |
| `vr-spec-explore` | Fission-AI/OpenSpec | `skills/openspec-explore` | `7413e41` | 改名；删除命令行、多仓库存储和生命周期动作相关段落，改为直接读取 `.viberigor/` 下的需求目录和规格；创建变更改由 vr-spec-propose 完成；示例里的调用名去掉 openspec- 前缀 |
| `vr-spec-propose` | Fission-AI/OpenSpec | `skills/openspec-propose` | `7413e41` | 改名；按纯文件操作重写：产物模板和规则来自上游 `schemas/spec-driven`，放进 `templates/` 和 `references/change-format.md`；提案增加分级、需保留行为、验收条件；设计增加影响分析、兼容、回归范围、回退；任务必须带 Files、Steps、Verify 细节行；可只生成当前阶段要求的产物；目录从 `openspec/` 移到 `.viberigor/`，元信息文件 `.openspec.yaml` 改名为 `change.yaml` 并去掉 `schema` |
| `vr-spec-sync` | Fission-AI/OpenSpec | `skills/openspec-sync-specs` | `7413e41` | 改名；按纯文件操作重写，保留上游的合并规则；命令行校验改为自检清单 |
| `vr-spec-verify` | Fission-AI/OpenSpec | `skills/openspec-verify-change` | `7413e41` | 改名；按纯文件操作重写，保留三个检查维度和分级；报告写入 `verification.md`；写入的小节名与验证记录模板一致 |
| `vr-spec-archive` | Fission-AI/OpenSpec | `skills/openspec-archive-change` | `7413e41` | 改名；按纯文件操作重写，保留上游的检查和同步评估；同步调用 vr-spec-sync |

完整提交号：

- `addyosmani/agent-skills`：`e997ac5b9a74eab332d5e9793bb38a38c8cfdd74`
- `obra/superpowers`：`22f0b463e7a5e579904dd6211a520321035526f7`
- `mattpocock/skills`：`fe3b143d813e0d9f0b22531e4e4c5f239745d643`
- `Fission-AI/OpenSpec`：`7413e4142d8e1639f03dd718f654b771cc2b874d`（版本 2.3.0）

## 致谢

以下 Skill 已重写为原创，重写时参考了所列上游的思路，没有沿用其文本。

| 我们的 Skill | 参考思路的上游 | 上游路径 |
|---|---|---|

## 许可证

四个上游都使用 MIT 许可证，原文如下。

### addyosmani/agent-skills

```text
MIT License

Copyright (c) 2025 Addy Osmani

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### obra/superpowers

```text
MIT License

Copyright (c) 2025 Jesse Vincent

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### mattpocock/skills

```text
MIT License

Copyright (c) 2026 Matt Pocock

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### Fission-AI/OpenSpec

```text
MIT License

Copyright (c) 2025 FISSION AI INC

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

```
