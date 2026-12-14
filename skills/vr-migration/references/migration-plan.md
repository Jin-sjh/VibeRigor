# 迁移步骤表

迁移不新增文件，也不给 `design.md` 加新标题。步骤表和四项结论交给变更提案，分散写进已有小节；上线准备随后在同几个小节里补上放量和生产信号。下面先给对应关系，再给步骤表的写法和一个完整的例子。

## 写在哪里

| 内容 | 位置 |
|---|---|
| 旧形式、使用者、存量数据三张清单 | `design.md` 的 Impact Analysis：使用者写进 **Upstream / downstream and interfaces**，存量数据写进 **Existing data and state** |
| 是否迁移、迁移方式、被放弃的方式 | `design.md` 的 Decisions |
| 兼容窗口的起止步骤、结束条件、删除旧形式的后续变更名 | `design.md` 的 Compatibility |
| 步骤表（迁移顺序） | `design.md` 的 Rollback，用加粗的“迁移顺序”起头；上线准备的“放量”紧随其后，按步骤编号对应 |
| 数据类停止条件 | `design.md` 的 Rollback，并入上线准备的“回退条件”，标明“数据” |
| 每步的反向操作、不可回头点 | `design.md` 的 Rollback，并入“回退路径” |
| 步骤边界作为检查点 | `design.md` 的 Checkpoints（L3 及以上） |
| 脏数据、长时间锁表、清单外使用者等风险 | `design.md` 的 Risks / Trade-offs，每行“风险 → 应对” |
| 正向、反向运行记录 | `verification.md` 的“任务验证”，每个碰数据的任务一行 |
| 数据验证 | `verification.md` 的“回归验证”表：数量、约束、抽样对比记在“集成”一行，旧版本可用记在“兼容性回归”一行，细节写在表下 |
| 窗口还没结束、旧形式尚未删除 | `verification.md` 的“交付”一节，以及小结的“未解决” |

L0、L1 没有需求目录：判断结论和回退办法各写一行进执行记录。

## 步骤表的列

| 列 | 写法 |
|---|---|
| 步 | 编号，与 `tasks.md` 的任务组、Checkpoints 对应 |
| 做什么 | 一句话，结构改动和代码改动分开写 |
| 做完后的状态 | 谁读旧、谁读新，谁写哪边 |
| 撤回 | 反向操作；撤回后会丢什么。做不到就写“不可回头” |
| 进入下一步的证据 | 可以检查的结果：校验命令、计数、使用量，或“已在生产观察满上线准备规定的时间” |

## 例子：客户电话拆成国家码和号码

变更：`customers.phone` 是自由文本（“138 0013 8000”“+86-13800138000”“(021)6234 5678 转 8”混在一起），新的短信服务要求国家码和 E.164 号码分开存。对外接口 `GET /customers/{id}` 的 `phone` 字段有一个仓库外使用者：客服系统。等级 L4（改存量数据，影响仓库外使用者）。

盘点结果（写进 Impact Analysis）：

```markdown
- **Upstream / downstream and interfaces**: `customers.phone` 的写方是 `src/customers/service.ts` 的 create、update；读方是 `src/sms/sender.ts`、`src/api/customers.ts`、`scripts/export-crm.sh`。`GET /customers/{id}` 的 `phone` 有仓库外使用者客服系统，按原样展示、不解析；`architecture.md` 标为已被外部依赖。
- **Existing data and state**: 约 210 万行。只读脚本 `scripts/audit-phone.ts` 统计：能解析为 E.164 的 96.8%；带“转”分机号 1.9%；无法解析 1.3%（约 2.7 万行）。
```

`design.md` 的 Compatibility：

```markdown
## Compatibility

迁移方式：先扩后收。新增 `phone_country`、`phone_e164`、`phone_ext` 三列，`phone` 保留。
兼容窗口：从第 1 步到第 6 步。期间 `phone` 照常写入原文，接口的 `phone` 字段不变，另加可选字段 `phoneE164`。
结束条件：仓库内没有读 `phone` 的代码；客服系统切到 `phoneE164`，接口访问日志里连续 14 天没有只取 `phone` 的调用方。时长由用户定为不早于 3 月底。
第 6 步作为后续变更 `drop-customer-phone-text`。
```

`design.md` 的 Rollback 中迁移的部分：

```markdown
**迁移顺序**

| 步 | 做什么 | 做完后的状态 | 撤回 | 进入下一步的证据 |
|---|---|---|---|---|
| 1 | 加三列，允许为空 | 代码不读不写新列 | 删三列，不丢数据 | 上一版代码在新结构上通过集成测试 |
| 2 | 写入时同时写新列（解析失败则新列留空，原文照写） | 新数据两边都有，读仍走 `phone` | 回到上一版代码；新列里多出的值无害 | 双写抽查 200 条一致 |
| 3 | 回填存量数据，每批 5000 行，可续跑 | 存量能解析的行新列有值，无法解析的留空并记入 `phone_migration_issues` | 清空新列 | 数量与约束校验通过；问题表行数与审计一致（±0.1%） |
| 4 | 短信服务和导出脚本改读新列；新列为空时回退读 `phone` | 内部读方全部走新列 | 回到上一版代码 | 生产观察满上线准备规定的时间 |
| 5 | 接口加 `phoneE164`；通知客服系统切换 | 仓库外使用者开始迁移 | 去掉新字段（客服系统未用前） | 结束条件满足 |
| 6 | 停写 `phone`，删除列和接口的 `phone` 字段 | 只剩新形式 | 不可回头 | — |

**回退条件**（数据）
- 回填任一批次失败行数超过该批 2%：暂停回填，查原因。
- 抽样对比发现解析出的号码与原文数字不一致：停止，回到第 2 步修正解析规则。

**回退路径**
- 第 1–5 步：按表中“撤回”一列执行，`phone` 始终保有原文，任何一步撤回都不丢数据。
- 第 6 步：不可回头，执行前已备份 `customers.phone` 到归档表，需用户单独确认。
```

`design.md` 的 Risks / Trade-offs：

```markdown
- 2.7 万行无法解析 → 不猜测，留空并记入问题表；短信服务对这些客户继续读原文，由运营人工核对，清单随交付给用户。
- 回填锁表影响下单 → 按主键分批、每批之间暂停 200 毫秒，避开每天 10:00–14:00。
```

对应的 `tasks.md` 片段：

```markdown
- [ ] 1.1 加 phone_country、phone_e164、phone_ext 三列
  - Files: db/migrations/20261210_add_phone_parts.sql
  - Steps: 写正向和反向迁移；三列允许为空
  - Verify: 本地库执行正向、反向、正向；`npm run test:integration -- customers` 在新结构上通过
- [ ] 3.1 回填存量电话
  - Files: scripts/backfill-phone.ts, tests/scripts/backfill-phone.test.ts
  - Steps: 按主键分批、记录进度、可续跑；无法解析的写入问题表
  - Verify: `npm test -- backfill-phone`；在数据副本上跑两遍，第二遍更新 0 行
  - Depends on: 2.1
```

`verification.md` 里“回归验证”表下的数据验证：

```markdown
数据验证（12-12 生产只读副本）：
- 数量：customers 2,104,388 行；phone_e164 非空 2,037,050，问题表 27,402，其余为分机号已拆出。与审计脚本相差 0.04%。
- 约束：phone_e164 全部匹配 `^\+[1-9]\d{6,14}$`；phone_country 与 phone_e164 前缀一致。
- 抽样对比：随机 500 行，旧读法（原文去掉非数字）与新读法（国家码 + 号码）一致 500/500。
- 旧版本可用：上一版代码（v3.8.2）对迁移后的结构跑集成测试全部通过。
```
