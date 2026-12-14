# 概况示例

虚构项目 `shelfkeeper`：一个给连锁便利店生成补货单的 Node.js 服务。下面是按模板写出的 `overview.md`，用来示范依据和推断怎么分开，内容不代表真实项目。

```markdown
# 项目概况

每条信息标明来源；没有验证过的放进最后一节，不混在前面。

## 项目是什么

按门店库存和销量生成补货单，提交给供应商。使用者是区域运营人员（后台页面）和夜间定时任务。依据：`src/routes/` 的路由、`jobs/nightly.ts`；使用者一项经用户确认。

## 技术栈

| 类别 | 使用的技术与版本 | 依据（文件或命令） |
|---|---|---|
| 运行时 | Node.js 20.11 | `.nvmrc`、`.github/workflows/ci.yml` |
| 语言 | TypeScript 5.4.5 | `package-lock.json` |
| Web 框架 | Express 4.19.2 | `package-lock.json` |
| 数据库 | PostgreSQL 15，访问层 knex 3.1.0 | `docker-compose.yml`、`package-lock.json` |
| 测试 | Vitest 1.6.0 | `package-lock.json`、`vitest.config.ts` |

## 目录与代码地图

| 路径 | 职责 | 入口或关键文件 |
|---|---|---|
| `src/routes/` | HTTP 路由，参数校验后调用服务层 | `src/routes/index.ts` |
| `src/services/` | 补货计算和补货单生成 | `src/services/plan-service.ts` |
| `src/repos/` | 数据库读写 | `src/repos/stock-repo.ts`、`src/repos/plan-repo.ts` |
| `src/suppliers/` | 供应商报价客户端，按配置选实现 | `src/suppliers/registry.ts` |
| `jobs/` | 定时任务入口 | `jobs/nightly.ts` |
| `legacy/` | 未确定（未发现引用） | 见 U4 |

## 运行、构建与测试

| 目的 | 命令 | 实际运行结果 |
|---|---|---|
| 安装依赖 | `npm ci` | 成功 |
| 启动依赖服务 | `docker compose up -d db` | 成功 |
| 构建 | `npm run build` | 成功 |
| 单元测试 | `npm test` | 失败：`plan-service.test.ts` 1 个用例超时，其余 46 个通过；失败留给测试基线归类 |
| Lint | `npm run lint` | 成功 |
| 数据库迁移 | `npm run migrate` | 未运行：会改动数据库结构，只在本地库上可运行，需用户同意 |

## 核心业务链路

**手工生成补货单**（运行验证：本地 `POST /replenish/plan` 返回 201，`plans` 表新增一行）

1. `src/routes/replenish.ts:createPlan`：校验 `storeId`
2. `src/services/plan-service.ts:build`：取低库存商品，按销量算补货量
3. `src/repos/stock-repo.ts:lowStock`：查 `stock` 与 `sales_7d` 视图
4. `src/suppliers/registry.ts:pick` → 具体的报价客户端（推断，见 U1）
5. `src/repos/plan-repo.ts:save`：写 `plans`、`plan_items`
6. `src/services/plan-service.ts:build` 末尾发出 `PlanCreated` 事件（推断，见 U2）

**夜间批量补货**（代码确认）

1. `jobs/nightly.ts:run`：遍历 `stores` 表里状态为 `active` 的门店
2. 对每个门店调用 `src/services/plan-service.ts:build`，之后同上
3. `src/services/plan-service.ts:build` 第 41 行：周日直接返回、不生成补货单（原因见 U3）

## 外部依赖

- PostgreSQL：`DATABASE_URL ← src/config.ts:load`
- 供应商报价接口：`SUPPLIER_A_URL`、`SUPPLIER_B_URL ← src/suppliers/registry.ts`
- `SUPPLIER_STRATEGY ← src/suppliers/registry.ts:pick`

## 未验证事项

- U1：`registry.ts:pick` 按 `SUPPLIER_STRATEGY` 选报价客户端，仓库里只有 `.env.example` 写了 `cheapest`，生产取值未知。去向：评审（反方检查），架构还原的模块依赖以它为前提。
- U2：`PlanCreated` 事件的订阅方未找到，可能由外部采购系统消费。去向：评审（反方检查），决定补货单格式能否被视为内部接口。
- U3：周日不生成补货单的规则，代码和提交信息都没有说明原因。去向：需求澄清。
- U4：`legacy/` 目录没有被任何文件引用，可能已废弃。去向：暂不处理。
```

注意几处写法：

- 第一条链路整体跑过，但第 4、6 跳仍单独标了推断：请求成功只能说明链路能走通，不能说明走的是哪个实现、事件有没有人接收。
- `npm test` 的失败只记现象，不分析原因。
- 周日规则写进链路是因为代码里确实有，它为什么存在才是未验证事项。
- 追链路时如果看到业务缺陷（例如补货量为负数时没有拦截），用范围外问题能力记进问题清单作为后续任务，不写在概况里，也不当场修。
