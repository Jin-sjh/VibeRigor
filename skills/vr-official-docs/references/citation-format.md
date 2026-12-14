# 出处的写法

出处写给两种读者：用户在门禁时判断依据可不可信，审查者在阶段 5 拿它核对代码。所以每条出处都要能回答三件事：哪个版本、哪一页、得出什么结论。

文件的小节标题和表格列是接口，不改动，只在已有的格子和小节里写。

## architecture.md：技术栈与选型

"选择"写名称和版本，"理由"写原因和官方页面。版本一般写到次版本号，锁文件生成后以它为准。

```markdown
| 选择 | 理由 | 考虑过的其他方案 |
|---|---|---|
| FastAPI 0.115 + Pydantic 2.9 | 接口校验和文档生成都由类型注解驱动，团队熟悉 Python。依赖注入用法见 https://fastapi.tiangolo.com/tutorial/dependencies/ | Flask 3：需要自己拼校验和文档 |
| SQLAlchemy 2.0（ORM，`select()` 风格） | 2.0 起查询统一用 `select()`，旧的 `Query` 接口标为遗留。见 https://docs.sqlalchemy.org/en/20/orm/queryguide/select.html | 直接写 SQL：迁移和类型检查都要自己做 |
| Node.js 22 LTS | 部署环境要求 LTS；支持周期见 https://nodejs.org/en/about/previous-releases | Node 23：非 LTS |
```

## design.md：Decisions

每个依赖框架行为的决定，在原有的"做法 / 放弃的选项 / 原因"之外加一行"依据"：版本行、地址，以及页面上哪一处支持这个结论（小节名或符号名）。

```markdown
## Decisions

- **分页查询用 `select(...).limit().offset()`，不沿用 `session.query()`。**
  放弃：照 `orders/repo.py` 现有的 `query()` 写法。原因：新模块独立，用户在阶段 2 选择按 2.0 推荐写法；旧模块不在本次改动。
  依据：SQLAlchemy 2.0.36（`uv.lock`），https://docs.sqlalchemy.org/en/20/orm/queryguide/select.html
- **导出接口沿用现有的 `session.query()`。**
  原因：同一文件里其余查询都是这种写法，在 2.0 中仍可用；全面替换已记为后续任务。
  依据：https://docs.sqlalchemy.org/en/20/orm/queryguide/query.html（标为 legacy，未移除）
```

未核实的用法写进 Risks / Trade-offs，并指定验证它的测试：

```markdown
## Risks / Trade-offs

- 未核实：`Model.model_validate(..., strict=True)` 对嵌套模型是否同样严格，没有找到 2.9 文档的明确说明 → 阶段 4 由任务 2.1 的测试 `test_nested_payload_rejects_string_ids` 验证。
```

## 代码注释

只在写法反常、绕过已知问题、和周围写法不同、或容易被别人"改回去"时加。一到两行：做了什么特殊处理、版本、网址。

```python
# 原生 SQL 必须包在 text() 里：2.0 不再接受直接传字符串。
# SQLAlchemy 2.0, https://docs.sqlalchemy.org/en/20/changelog/migration_20.html
```

```ts
// 用 AbortSignal.timeout 代替手写定时器；Node 22 内置。
// https://nodejs.org/docs/latest-v22.x/api/globals.html
```

## 包内材料作为出处

```markdown
依据：pydantic 2.9.2，site-packages/pydantic/main.py `BaseModel.model_validate` 的文档字符串（官方文档站无法访问）
```

## verification.md 的"任务验证"备注

开发中和出处相关的结果写在对应任务那一行的备注里：

- 未核实项已被测试验证：`未核实项（design.md Risks 第 1 条）已由 test_nested_payload_rejects_string_ids 验证`。
- 实现时发现与引用的文档不一致：不能只在这里记一笔，要停下回阶段 2，修订 `design.md` 后再继续。

## 执行记录

步骤表里登记一次即可，产物栏写"版本与出处已写入 design.md Decisions"，证据栏列出所查库的版本行。
