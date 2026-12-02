# {{文件标题}}

Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---

## {{项目}} 全局约束

{{经证实的项目级约束}}

## 工程流程与恢复入口

{{引用已登记的工程流程及共享执行记录的实际相对路径；存在流程时要求开始前先读取记录并核验恢复位置，不另建记录；尚未接入流程时如实注明。此正文供项目原生入口按共享协议引用，不整份覆盖 AGENTS.md 或 CLAUDE.md。}}

{{引用项目已登记的产物路径协议；生成文档或调用第三方 Skill 前，先匹配稳定需求 ID 与真实输入／输出路径。同一需求跨会话复用，项目共有资料引用，不为第三方工具另建平行需求副本。尚未接入工作流时沿用已有协议，无则按本次范围落实必要约定并登记。}}

{{已接入 Engine 时引用其项目实际路径：按阶段内问题选择一个主 Skill，辅助默认只提意见，切换继承成果，由主执行者对照完成条件与证据验收。尚未接入时如实注明，不伪造可用 Skill 或另建一套调用规则。}}

## 规则维护

- 沉淀新规则时，AI 提出内容、适用范围、三层落位与验证方式，经人审核确认后写入。
- 反复违反的 L3 规则评估提升到 L2 或 L1，L2 中能机械判定的评估提升到 L1。提升、迁移及原条目调整均提交审核。
- 一条规范只保留一份权威正文。其他位置以索引或链接引用。
- L2、L3 规则尽量配上验证方式，完成任务时报告实际执行的命令与结果。
- 每季度回顾规则，关注无人违反、已失效、重复或已被工具覆盖的条目。AI 提出保留、修订、提升或删除建议及依据，所有变动均经人审核确认后执行。

## 目录规则索引

{{L2 目录索引与实际加载方式；缺少路径自动加载能力时，写明按路径匹配、先读全部命中规则及扩大范围时补读的要求}}

## 按需 reference（命中即读）

{{L3 索引及命中后的读取动作，含四份固定专题}}

## 验证

| 改了 | 跑 |
|---|---|
{{按改动范围填入目标仓库的验证命令与检查状态}}

- 说「做完」前报实际跑过的命令和结果；没跑或跑不了要说明原因。
- UI 改动必须在模拟器/浏览器里看过并截图。
- 合并前本地测过；缺 key、设备、公网回调要明说。
- 测试临时目录不会自动清理；新建临时目录的测试要自己清理，失败路径也要清。


## 安全与授权

{{目标仓库的敏感信息与发布前检查约定}}

推送、开 PR、合并、部署、改线上数据：每次都要发起人在当前会话里明确同意。

## 审查

对照需求查正确性，跳过风格；按影响排序；不要为了过审查加抽象。
