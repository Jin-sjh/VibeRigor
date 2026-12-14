# 需求目录格式

需求目录和正式规格都放在项目的 `.viberigor/` 下，全是普通文件，不依赖任何命令行工具。本文规定这些文件的位置、格式和写法。

文件里的英文小节标题和关键字（`## Why`、`### Requirement:`、`- **WHEN**` 等）是固定格式：流程文档、验证记录、规格同步和规格检查都靠它们定位内容，不要翻译或改写。

## 目录

```
.viberigor/
├── specs/                               正式规格：系统现在的行为
│   └── <能力路径>/spec.md
└── changes/
    ├── <变更名>/                         进行中的变更
    │   ├── change.yaml
    │   ├── proposal.md                  阶段 1
    │   ├── design.md                    阶段 2
    │   ├── specs/<能力路径>/spec.md       阶段 3：规格变更
    │   ├── tasks.md                     阶段 3
    │   ├── source/                      需求来自文档时才有
    │   ├── verification.md              阶段 4 起
    │   └── knowledge.md                 阶段 7
    └── archive/YYYY-MM-DD-<变更名>/       归档后的变更
```

- **变更名**：小写英文、数字和短横线，说这次要做的事。
- **能力路径**：就是 `.viberigor/specs/` 下那个规格目录的相对路径，可以有多层。起名前先列出 `.viberigor/specs/` 现有的目录：如果两个进行中的变更都要改同一块行为，它们必须指向同一个能力路径，规格同步时才会合并到同一份正式规格里，而不是各自长出一份互相矛盾的规格。所以名字取自那块行为本身（如 `password-reset`），和是哪次变更引入的无关。
- 目录在第一次有文件写进去时才建，不预先建空目录。

## change.yaml

```yaml
created: YYYY-MM-DD
```

两个可选的键：

| 键 | 什么时候设 |
|---|---|
| `skip_specs: true` | 这次不改变任何需求层面的行为（例如只调整目录结构、升级构建脚本、补注释），因此没有规格变更 |
| `retire_capabilities: true` | 这次删掉了某个能力的最后一条需求，允许规格同步时把整份正式规格删除 |

## source/

只在需求来自文档时出现。

- 原文按原文件名放进来。Agent 不能直接读的格式（Word、PDF）在旁边放一份转换后的 `<原文件名>.md`，提案的 Source 小节写明以哪个为准。
- 需求方后来发来新版本，作为另一个文件放进来，文件名带上版本，旧的保留。
- 这里的文件只是"收到过什么"的记录：不修改，提案确认后也不再把它当作需求。

## proposal.md

骨架见 [templates/proposal.md](../templates/proposal.md)。阶段 1 的门禁是用户确认范围和验收条件，每个小节都为这个决定服务：

| 小节 | 用户读完要能回答 |
|---|---|
| Why | 不做会怎样，值不值得做？ |
| Classification | 任务类型和等级（L2–L4）是什么？等级写出复杂度和风险各几分，以及判断依据 |
| What Changes | 范围包括哪些改动？逐条列，会让现有调用方或数据出问题的条目开头加 **BREAKING** |
| Existing Behavior To Preserve | 哪些现有行为必须原样保留？要对照架构文档和代码核实，不照抄需求方的描述；全新项目写 "None (greenfield)" |
| Acceptance Criteria | 怎样算做完？编号列出，每条都能用测试、命令或看得见的结果判断 |
| Capabilities | 会新增哪些能力、改动哪些已有能力？改动只算需求层面的行为变化；两组都空就在 `change.yaml` 设 `skip_specs: true` |
| Source | 需求从哪份文档来，追问补了什么？只在来自文档时保留 |
| Impact | 除了直接改的地方，还有谁会被牵动（其他团队的调用方、定时任务、外部系统、第三方库版本）？这是阶段 2 影响分析的起点 |

提案要短到用户几分钟能读完。写着写着开始讨论实现方式，说明那部分该放进设计。

## design.md

骨架见 [templates/design.md](../templates/design.md)。阶段 2 的门禁是用户确认方案，涉及公共契约、核心架构和高风险取舍的地方逐项确认：

| 小节 | 用户读完要能回答 |
|---|---|
| Context | 读者要看懂后面的决定，至少得知道哪些事实？以前的变更在这里踩过什么坑（引用归档的 `knowledge.md`），这次怎么避开？ |
| Goals / Non-Goals | 这个方案刻意不处理什么？ |
| Impact Analysis | 直接改哪些文件；哪些调用方和接口会受影响；哪些存量数据、缓存、配置和外部状态会被碰到？ |
| Decisions | 为什么是这个做法？每个决定写出被放弃的选项和放弃的原因 |
| Compatibility | 老的调用方和老数据还能不能用？有版本或迁移窗口时写明 |
| Regression Scope | 除了新功能，还要重新测哪些地方？ |
| Rollback | 出问题怎么退回去？涉及数据库、生产数据或外部系统的，写备份和恢复办法，以及怎么验证过它可行。L4 还要写迁移顺序、兼容窗口和停止条件 |
| Checkpoints | L3 及以上：开发到哪几处要停下来确认？ |
| Risks / Trade-offs | 已知的风险各自怎么应对？每行写成"风险 → 应对" |
| Open Questions | 还有什么现在答不了？每条写明谁来回答、最晚何时要答案、为什么不影响任务清单；说不出最后一点的，现在就去问 |

没有内容的小节写 "None"，不要删；L2 删掉 Checkpoints，没有未决问题时删掉 Open Questions。提案里已经写过的动机和范围不再重复。

## 规格变更

每个能力一份，放在 `specs/<能力路径>/spec.md`。骨架见 [templates/spec.md](../templates/spec.md)。

```markdown
# Spec Delta

## Purpose

这个能力用来做什么，一两句，至少 50 个字符。只有新能力才写这一节。

## ADDED Requirements

### Requirement: Reset link expires
The system SHALL reject a password reset link that is more than 30 minutes old.

#### Scenario: Expired link
- **GIVEN** a reset link issued 31 minutes ago
- **WHEN** the user opens it
- **THEN** the system shows "link expired" and offers to send a new one

## MODIFIED Requirements

### Requirement: Reset email is sent
（从正式规格整块复制过来的需求，标题一字不改，改成新的行为；保留下来的场景全部带上）

## REMOVED Requirements

### Requirement: Security question reset
**Reason**: 调研显示九成用户忘了自己设置的答案，客服重置量居高不下
**Migration**: 登录页的"忘记密码"统一走邮件；已存的安全问题答案在下个版本清除

## RENAMED Requirements

- FROM: `### Requirement: Send reset mail`
- TO: `### Requirement: Reset email is sent`
```

### 什么能写进规格

一个简单的标准：**测试人员不看代码，能不能验证它？** 能验证的写进规格，例如用户看到什么、接口返回什么、在什么情况下拒绝请求。验证不了的内容，是实现层面的选择，写进设计或任务。

### 需求和场景

- 每条需求对应一个能单独判定通过或失败的行为，用 SHALL 或 MUST 陈述，说明控制在 500 字符以内。说明里装不下的，用场景补充。
- 场景标题用四个井号 `#### Scenario:`，至少有一行触发（`- **WHEN**` 或 `- **GIVEN**`）和一行结果（`- **THEN**`）。每条需求至少一个场景。阶段 4 写测试时会照着场景写，所以场景里的条件和结果要具体到可以直接断言。

### 四种变更

- **新增**：新的行为；或者原有行为不变，只是多了一项要求。
- **修改**：规格同步时，正式规格里同名的需求块会被整块替换。所以要从正式规格复制整条需求连同全部场景，标题不动，在上面改成新的行为。写之前先到 `.viberigor/specs/` 下找到这个能力的目录；找不到，说明路径写错了，或者它其实是新能力。
- **删除**：写 **Reason**（为什么不要了）和 **Migration**（依赖它的用户或调用方怎么办）。
- **改名**：行为不变、只改需求标题时，用 FROM / TO。

`## Purpose` 只出现在新能力的规格变更里；规格同步会把它带进新建的正式规格。已有能力的 Purpose 要改，直接改正式规格。

已经写好的规格变更视为用户看过的内容，要重写先问用户。

## 正式规格

由规格同步和变更归档写入，本能力不改它，但要按这个格式读。

```markdown
# <能力> Specification

## Purpose
这个能力做什么、为什么存在。

## Requirements

### Requirement: Reset link expires
The system SHALL reject a password reset link that is more than 30 minutes old.

#### Scenario: Expired link
- **GIVEN** a reset link issued 31 minutes ago
- **WHEN** the user opens it
- **THEN** the system shows "link expired" and offers to send a new one
```

正式规格里不出现 `## ADDED Requirements` 这类变更标题。

## tasks.md

骨架见 [templates/tasks.md](../templates/tasks.md)。`tasks.md` 是这个变更唯一的计划和进度记录，阶段 4 逐个执行它的任务，每个任务都是"先写会失败的测试 → 实现 → 运行 Verify → 记录 → 打勾 → 提交"的一轮。

- 任务分组放在带编号的 `##` 标题下，每个任务一行 `- [ ] X.Y <交付什么>`。进度只认 `[x]`。
- 任务下用不带勾选框的 `-` 列表写细节：

  | 细节行 | 写什么 |
  |---|---|
  | `Files` | 要建或要改的文件 |
  | `Steps` | 这一轮的具体步骤，包括要写的测试 |
  | `Verify` | 证明完成的具体命令、测试名或看得见的结果 |
  | `Depends on` | 有前置任务时写编号 |
  | `No test needed: <原因>` | 只有不改变行为的任务才写；它的 `Verify` 是构建和规则检查 |

检查一个任务写得够不够，只问一句：**执行者只读这一项，能不能在一轮循环里做完，并用 `Verify` 证明做完了？** 做不到就拆开，或者把缺的信息补进细节行。由此可以推出几点：

- 这一轮要写的测试、要改的说明文档，都列进同一个任务的 `Files` 和 `Steps`。
- 要等别的任务先完成的，写进 `Depends on`，并且排在那个任务后面；不能出现循环依赖。
- 需要几个任务都完成后才能做的端到端检查，单独放在清单最后一组。整个项目的回归不写进清单，那是阶段 5 的事。这一组的任务不写 `No test needed`，它的 `Verify` 是端到端的命令或测试；阶段 5 追加的任务排在这一组之前。
