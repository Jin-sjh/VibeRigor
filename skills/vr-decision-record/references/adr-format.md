# ADR 格式

已接入的项目和其他能力都按这里的文件名、标题和状态值读写 ADR。下面的英文标题和状态值是接口，不翻译、不增删；中文只用在正文里。

## 位置与文件名

- 目录：`.viberigor/artifacts/project/architecture/decisions/`，随第一份 ADR 创建。
- 文件名：`ADR-<NNNN>-<slug>.md`。`NNNN` 是四位数字，从 `0001` 起，取目录里现有最大号加一，被取代或废止的编号不复用；`slug` 用小写英文和短横线，概括决定本身，如 `ADR-0004-amounts-in-cents.md`。

## 结构

```markdown
# ADR-<NNNN>: <决定的一句话标题>

## Status
<Proposed | Accepted | Superseded by ADR-<NNNN> | Deprecated>

## Date
<YYYY-MM-DD>

## Context
<要解决的问题和当时的约束>

## Decision
<决定了什么>

## Alternatives Considered
<比较过的其他方案，各自为什么没选>

## Consequences
<这个决定给以后的变更带来的约束和代价>
```

各节写什么：

| 小节 | 写法 |
|---|---|
| 标题 | 写决定，不写问题：“金额统一以整数分存储”，而不是“金额怎么存” |
| Status | 只取四个值之一。`Deprecated` 后面可以接一句原因和变更名 |
| Date | 状态最后一次改变的日期；补记历史决策时写补记的日期 |
| Context | 读者不看 `design.md` 也能明白为什么要做决定：问题、约束、相关的模块。来自某个变更时写变更名（归档后在 `.viberigor/changes/archive/` 下按名找到）；补记历史决策时写出处（提交号、文件、文档或“用户确认于某日”） |
| Decision | 一两句话，写成以后的变更能拿来对照的规则 |
| Alternatives Considered | 当时真实比较过的方案，每个一两句：是什么、为什么没选。替代旧 ADR 时，旧做法和放弃原因写在这里。没有比较过就写 None，不补写 |
| Consequences | 以后的变更必须遵守什么、因此放弃了什么、什么情况出现时值得重新考虑。只写不显然的影响 |

篇幅以说清为准，多数 ADR 每节一两句就够。

## 示例

```markdown
# ADR-0004: 金额统一以整数分存储

## Status
Accepted

## Date
2026-03-02

## Context
来自变更 add-refund。退款要按比例拆分到多个订单行，浮点数累加后与支付渠道的对账金额出现过一分钱的差额。涉及订单、退款、对账三个模块。

## Decision
数据库、模块之间和对外接口里的金额一律用整数，单位为分；只在界面显示时换算成元。

## Alternatives Considered
- 数据库用 DECIMAL，代码里用十进制库：要求每个模块都引入同一个库，对外接口仍要约定格式，没有解决跨模块的问题。

## Consequences
新增的金额字段必须是整数分，字段名以 `_cents` 结尾。将来支持没有“分”的币种时需要重新评估。
```

## 替代与废止

一份新 ADR 替代旧的：

- 新 ADR 的 Context 写明它替代 `ADR-<旧编号>`，Alternatives Considered 里写旧做法和这次放弃的原因。
- 旧 ADR 只改两处：Status 改为 `Superseded by ADR-<新编号>`，Date 改为当天。

废止：Status 改为 `Deprecated`，后面接一句原因和变更名，如 `Deprecated（导出功能已在 remove-export 中下线）`；Date 改为当天。

`Accepted` 之后，除状态和日期以外只允许修错字和失效的链接。
