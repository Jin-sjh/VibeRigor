---
name: setup-engineering-skills
description: 为新项目或历史项目安装工程技能与框架，并配置规格驱动的开发流程（新项目七阶段、历史项目十阶段）。也用于只安装技能或只更新工作流。
---

# 安装工程技能并配置工作流

为用户指定的目标项目做两件事：把所选流程用到的框架装上，把流程写进项目。

## 共享协议

本模块依赖三份共享协议：[项目文件协议](references/project-contract.md)、[Engine](references/engine.md)、[安装](references/installation.md)。项目里已安装 `viberigor` 时读它 `references/` 里的那一份；单独安装本模块时读本包的副本。

由 `viberigor` 调度时，本模块只写流程正文和项目版 Engine，入口文件、manifest 和执行记录交给主入口。单独运行时由本模块按协议写这些共享文件，并保留规则模块已有的内容。

## 1. 确定项目类型和范围

- **新项目**（没有代码和提交历史）：用 [七阶段流程](references/greenfield-workflow.md)。
- **历史项目**：用 [十阶段流程](references/brownfield-workflow.md)。
- 范围：安装加配置、仅安装、仅更新工作流。

按协议读取或初始化执行记录（模板见 [执行记录模板](assets/workflow-state-template.md)），登记本次执行段。

完成标准：项目类型、范围、目标 Agent 已明确，执行段已登记。

## 2. 安装

按 [安装](references/installation.md) 的四步执行：检查环境、确定安装范围、逐个安装、核对并登记。

完成标准：所选流程在能力对照表里用到的每一行都有可调用的 Skill，或已记为缺口；安装结果已写进执行记录。

范围是“仅更新工作流”时跳过本步。

## 3. 配置工作流

1. 读所选流程的参考文件，生成项目的流程正文，默认写到 `.viberigor/workflow/engineering.md`。保留阶段顺序、每阶段的能力、固定产物和门禁；填入项目真实的构建与验证命令、文档位置和任务系统。
2. 把 [Engine](references/engine.md) 项目化到 `.viberigor/workflow/engine.md`：对照表只保留第 2 步实际装上的行，未装的 GStack 行换成替代项。
3. 把流程正文里对本包文件的引用全部改成项目内的真实路径。
4. 生成 `.viberigor/README.md`，列出各份正文的位置和读取顺序。

完成标准：流程正文和项目版 Engine 里的每个引用都指向项目内存在的文件；流程里出现的每个能力都能在项目版 Engine 里查到。

范围是“仅安装”时跳过本步。

## 4. 交接

配置完成即停。向调度者或用户交付：写了哪些文件、安装结果、缺口、待验证项。业务研发等用户提出需求时再按流程开始。
