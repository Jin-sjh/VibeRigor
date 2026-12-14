# 界面改动示例

用一个 L2 任务演示前端工程的产出落在哪些文件、写成什么样。产物的小节标题和字段名以变更提案和验证记录的格式为准，这里只示范界面相关的内容。

任务：团队设置里的“成员”页增加按角色筛选。验收条件之一是“筛选后刷新页面，筛选条件仍然生效”。

## 阶段 2：`design.md`

**Context**（第 1 步的结论）：

```markdown
- 项目规则的前端工程专题要求：页面放在 `src/pages/`，取数据统一用 `src/api/` 里的查询函数，样式只用 `src/styles/tokens.css` 的变量。
- 样板：`src/pages/Projects/ProjectList.tsx`，它的筛选和分页已经放在地址参数里，空列表用通用的 `EmptyState` 组件。
```

**Decisions**（第 2、3、5 步）：

```markdown
### 角色筛选条件放进地址参数 `?role=`
- 原因：验收要求刷新后保留；与 ProjectList 的做法一致。
- 放弃：组件内部状态（刷新即丢失）；本地存储（不同标签页互相干扰，也无法分享链接）。

### 成员页的界面状态
| 状态 | 表现 |
|---|---|
| 首次加载 | 表格骨架，保留表头和筛选栏 |
| 团队没有成员 | `EmptyState`：“还没有成员”，带“邀请成员”按钮 |
| 筛选后没有结果 | “没有该角色的成员”，带“清除筛选”，不显示邀请按钮 |
| 加载失败 | 表格位置显示错误提示和“重试”，筛选栏保持可用 |
| 无权限 | 不适用：进入本页已要求管理员权限 |
| 成员名很长 | 截断并在悬停时显示全名，不撑开表格 |
```

**Impact Analysis / Regression Scope**（第 4、6 步）：

```markdown
- 改动 `src/components/FilterBar.tsx`，增加单选下拉。使用处：ProjectList、AuditLog、Members。
- 回归：上述三个页面的筛选，各在 360、768、1280 宽度下检查。
```

**Compatibility**：

```markdown
- 新增地址参数 `role`；不带参数的旧链接显示全部成员，行为不变。
- 不涉及本地存储。
```

## 阶段 3：规格场景与任务

状态清单里用户看得见的行，每行一个场景：

```markdown
#### Scenario: Filter yields no members
- **WHEN** the admin selects a role that no member has
- **THEN** the page shows "没有该角色的成员" and a "清除筛选" action, and no invite button
```

界面任务的 `Verify` 写清由哪种检查覆盖：

```markdown
- [ ] 2.2 成员表格显示四种列表状态
  - Files: `src/pages/Members/MemberTable.tsx`, `src/pages/Members/MemberTable.test.tsx`
  - Steps: 用假数据为加载中、团队为空、筛选后为空、加载失败各写一条组件测试，再实现
  - Verify: `npm test -- MemberTable`；开发服务器上打开 `/settings/members?role=viewer`，在 360 和 1280 宽度下看到对应状态
```

## 阶段 4：`verification.md`“任务验证”

```markdown
| 2.2 | `npm test -- MemberTable`；`npm run lint`；打开 `/settings/members?role=viewer`（360、1280） | 新增 4 条通过；控制台无新报错 | 768 宽度未单独检查，留给阶段 5 回归 |
```

## 阶段 5 交出的内容

- 状态清单整张交给浏览器测试，作为列路径的依据；“筛选后刷新仍生效”对应一条路径。
- 筛选下拉是新的交互控件，在小结里注明交给无障碍能力检查。
