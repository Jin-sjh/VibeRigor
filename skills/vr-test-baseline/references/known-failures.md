# 已知失败的写法

"已知失败"表是给以后的比对用的。调试和完成前验证拿到一次运行的失败时，按"用例或检查"找同名的一行，再看"现象"是否一致：两样都对上才算历史遗留，任何一样对不上都按新增处理。所以每一行都要让一个没见过这次运行的人，仅凭表格就能做出这个判断。

## 两列各写什么

| 列 | 写什么 | 不要写 |
|---|---|---|
| 用例或检查 | 运行器输出里的完整标识，原样照抄 | 自己起的简称、中文意译、只写文件名 |
| 现象 | 能区分"同一个失败"和"换了一种失败"的那句输出，变动部分换成 `<…>`；有出现条件的写条件；不稳定的写比例 | "报错""失败""超时"这类不带内容的词 |

"原因"写查证过的；没查写"未查明"；推断标"推断"。"处理计划"写用户在门禁上定的结论：后续任务、问题跟踪系统的编号、问题清单条目编号，或"不修"加理由。

## 各类检查的写法

### 单元测试和集成测试

用例标识带上文件和套件，运行器怎么打印就怎么写：

- pytest：`tests/billing/test_invoice.py::TestRounding::test_half_up_on_negative`
- Jest / Vitest：`src/cart/total.test.ts > 优惠叠加 > 满减后再打折`
- Go：`TestParseDuration/empty_string`（包路径写在备注或前缀里：`internal/config`）

现象取断言那一句的期望和实际，或者异常类型加消息首行：

| 写法 | 能否比对 |
|---|---|
| `断言失败` | 不能：同一个用例换一个断言失败也对得上 |
| `AssertionError: assert -1.0 == -2.0` | 能 |
| `KeyError: 'currency'`（发生在 `invoice.py` 的 `format_total`） | 能 |

### 端到端测试与不稳定的失败

写出比例和条件，比例以单独重跑的结果为准：

> `e2e/checkout.spec.ts › 支付超时后自动重试` | 等待 `#order-status` 出现"已支付"超时（`<…>` ms），10 次中失败 3 次；只在 CI 的 Linux 容器里出现 | 推断：重试间隔固定 2 秒，CI 机器较慢时赶不上 | 后续任务：重试改为轮询订单状态

以后同一个用例失败比例明显高于这里写的，按新增查。

### 类型检查

写错误码和文件，不写行号（行号随无关的改动就会变），同一文件同一错误码有多处时写数量：

> `tsc` TS2345，`src/legacy/importer.ts`，4 处 | `Argument of type 'string \| undefined' is not assignable to parameter of type 'string'` | 未查明 | 不修：该文件计划在迁移任务中整体替换

以后同一文件同一错误码的数量变多，多出的就是新增。

### Lint

写规则编号、目录或文件、数量：

> `eslint` `no-explicit-any`，`src/legacy/` 下 17 处 | 规则报错，退出码 1 | 历史代码，开启规则前就存在 | 不修，规则正文里对 `src/legacy/` 降为警告的提议待用户决定

### 构建和没能运行的检查

构建失败也是一条已知失败，现象写失败的那一步和首条错误。没能运行的检查不写进"已知失败"，写在"检查结果"的"结果"和"备注"里。

## 写错的样子

| 写法 | 问题 |
|---|---|
| `订单模块的几个测试` | 没有标识，任何订单相关的失败都能对上 |
| `test_refund` | 有多个同名用例时分不清；缺文件和套件 |
| `超时` | 不知道等的是什么、多久、多常见 |
| `src/legacy/importer.ts:212 TS2345` | 带行号，无关改动后就对不上 |
| 一行写"其余 31 个用例同上" | 31 个用例的标识缺失，比对时只能靠猜 |

## 填好的片段

```markdown
## 已知失败

以后的运行里再出现这些失败，属于历史遗留，不算新增。

| 用例或检查 | 现象 | 原因（已知的话） | 处理计划 |
|---|---|---|---|
| `tests/billing/test_invoice.py::TestRounding::test_half_up_on_negative` | `AssertionError: assert -1.0 == -2.0` | 推断：负数取整用了 `round()`，银行家舍入 | 后续任务：确认负数发票的取整规则 |
| `tests/sync/test_webhook.py::test_retry_on_502` | `ConnectionError: <…>`；只在断网时出现，联网时通过 | 用例实际请求了外部沙箱地址 | 后续任务：改用本地桩 |
| `tsc` TS2345，`src/legacy/importer.ts`，4 处 | `Argument of type 'string \| undefined' is not assignable to parameter of type 'string'` | 未查明 | 不修：迁移任务中整体替换 |
```
