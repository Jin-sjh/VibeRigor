# 致谢

VibeRigor 的 Skill 全部为本仓库原创。下表所列的 Skill 在编写时参考了这些开源项目的思路，没有沿用其文本；未列出的 Skill 没有参考来源。

| 我们的 Skill | 参考思路的上游 | 上游路径 |
|---|---|---|
| `vr-spec-propose` | Fission-AI/OpenSpec | `skills/openspec-propose`、`schemas/spec-driven` |
| `vr-task-breakdown` | addyosmani/agent-skills | `skills/planning-and-task-breakdown` |
| `vr-implement` | obra/superpowers、addyosmani/agent-skills | `skills/test-driven-development`、`skills/incremental-implementation` |
| `vr-debug` | obra/superpowers | `skills/systematic-debugging` |
| `vr-verify-done` | obra/superpowers | `skills/verification-before-completion` |
| `vr-spec-verify` | Fission-AI/OpenSpec | `skills/openspec-verify-change` |
| `vr-spec-sync` | Fission-AI/OpenSpec | `skills/openspec-sync-specs` |
| `vr-spec-archive` | Fission-AI/OpenSpec | `skills/openspec-archive-change` |
| `vr-explore` | addyosmani/agent-skills、Fission-AI/OpenSpec | `skills/idea-refine`、`skills/openspec-explore` |
| `vr-clarify` | mattpocock/skills | `skills/productivity/grilling` |
| `vr-design-options` | obra/superpowers | `skills/brainstorming` |
| `vr-critique` | addyosmani/agent-skills | `skills/doubt-driven-development` |
| `vr-domain-model` | mattpocock/skills | `skills/engineering/domain-modeling` |
| `vr-module-design` | mattpocock/skills | `skills/engineering/codebase-design`、`skills/engineering/improve-codebase-architecture` |
| `vr-interface-design` | addyosmani/agent-skills | `skills/api-and-interface-design` |
| `vr-decision-record` | addyosmani/agent-skills、mattpocock/skills | `skills/documentation-and-adrs`、`skills/engineering/domain-modeling`（ADR 格式） |
| `vr-official-docs` | addyosmani/agent-skills | `skills/source-driven-development` |
| `vr-rule-system`（规则冲突、常驻与按需的分界） | addyosmani/agent-skills | `skills/context-engineering` |
| `vr-code-review` | obra/superpowers | `skills/requesting-code-review`、`skills/receiving-code-review` |
| `vr-code-review` | addyosmani/agent-skills | `skills/code-review-and-quality` |
| `vr-browser-qa` | addyosmani/agent-skills | `skills/browser-testing-with-devtools` |
| `vr-git` | addyosmani/agent-skills | `skills/git-workflow-and-versioning` |
| `vr-launch` | addyosmani/agent-skills | `skills/shipping-and-launch` |
| `vr-frontend` | addyosmani/agent-skills | `skills/frontend-ui-engineering` |
| `vr-simplify` | addyosmani/agent-skills | `skills/code-simplification` |
| `vr-migration` | addyosmani/agent-skills | `skills/deprecation-and-migration` |
| `vr-performance` | addyosmani/agent-skills | `skills/performance-optimization` |
| `vr-security` | addyosmani/agent-skills | `skills/security-and-hardening` |
| `vr-ci-cd` | addyosmani/agent-skills | `skills/ci-cd-and-automation` |
| `vr-observability` | addyosmani/agent-skills | `skills/observability-and-instrumentation` |
| `vr-accessibility` | addyosmani/agent-skills | `skills/accessibility-engineering` |

## 参考的项目

- [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills)，提交 `e997ac5`
- [obra/superpowers](https://github.com/obra/superpowers)，提交 `22f0b46`
- [mattpocock/skills](https://github.com/mattpocock/skills)，提交 `fe3b143`
- [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec)，提交 `7413e41`（版本 2.3.0）

这四个项目都以 MIT 许可证发布。感谢它们的作者把这些方法公开出来。
