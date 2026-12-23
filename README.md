# Studio Dispatch

**A local, interactive simulation of human-reviewed agent workflows.** Open `index.html` in a browser. No dependencies, account, model calls or network access required. The demo UI is in Chinese.

一个人带多个 AI 助手做项目，最难判断的时刻往往是其中一项被退回时。谁可以继续？谁必须等？哪些已经验收的工作应该保留？

这个原型用一个拼豆图纸工具的开发流程来演示这些决定。**当前版本只模拟调度**，角色输出预先写好，退回会重跑同一份示例。没有接入真实助手，不会改动你的项目。刷新页面会清空演示记录。

## 一分钟体验

下载仓库 ZIP 并解压，双击 **index.html**。也可以在命令行运行 `node test.cjs` 验证调度规则。

1. 连点两次「推进一步」，验收需求。没有点击「通过」之前，后续岗位都要等待。
2. 通过需求，再推进两步。算法和设计同时进入待验收。
3. 退回算法，通过设计。推进两步后，只有算法重新进入待验收。
4. 通过算法，推进两步并验收测试。查看调度记录，确认设计只执行了一轮。

```mermaid
flowchart LR
  A[需求] --> B{人工验收}
  B -->|通过| C[算法]
  B -->|通过| D[设计]
  C --> E{算法验收}
  D --> F{设计验收}
  E -->|退回| C
  F -->|退回| D
  E -->|通过| G[两项均通过后测试]
  F -->|通过| G
  G --> H[人工终审]
```

## 原型边界

| 能力 | 当前实现 |
| --- | --- |
| 调度 | 固定的四项任务，按依赖分轮推进，独立退回、重试和汇合 |
| 验收 | 负责人逐项通过，进度只统计已经验收的任务 |
| 运行环境 | 浏览器本地页面，附 OhMyGame 项目面板清单 |
| 尚未实现 | 真实模型调用、并行进程、文件隔离、持久化、预算和权限管理 |

已用 OhMyGame CLI 检查清单。可在仓库上级目录执行 `omg plugin check studio-dispatch`。面板在宿主中的完整交互尚未验证。独立演示无需安装插件。

## 下一项实验

接入一个只读助手，先验证真实会话的任务状态、取消和结果回传。每项任务绑定独立会话 ID。遇到超时，先查询已有运行记录，避免重复调用。写入代码前再验证独立工作区、变更审查和费用上限。

欢迎在 Issues 提交具体的协作失败案例。例如，算法重做改变了输出格式时，已经验收的图纸排版是否应该自动进入复核？

## Design references

- [OhMyGame plugin contract](https://github.com/WhiteTowerAI/ohmygame/blob/main/docs/plugins.md) — project panels and agent tooling.
- [Paperclip](https://github.com/paperclipai/paperclip) — task ownership, approvals and budgets.
- [Agent Orchestrator](https://github.com/OrchestratorInc/agent-orchestrator) — isolated workspaces for concurrent coding agents.

Independent experiment. No affiliation with the projects above.
