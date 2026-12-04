'use strict';

// NexusFlow — Seele's browser-local engineering collaboration demo.
window.OPENDOT_INITIAL_DATA = {
  "theme": "dark",
  "fontStyle": "nexus-flow",
  "followUpMode": "queue",
  "railCollapsed": false,
  "settingsSection": "general",
  "workTab": "all",
  "selectedGoalId": "goal-mfg-schedule",
  "memoryWorkspaceJid": "web:main",
  "memoryKindFilter": "all",
  "memorySearch": "",
  "selectedMemoryId": null,
  "memoryConflictAlert": null,
  "groupDispatch": true,
  "mentionPopoverOpen": false,
  "selectedMentions": [],
  "sendingChatId": null,
  "sheet": {
    "open": false,
    "mode": "dot-detail",
    "targetId": "xiaodian",
    "subTab": "capabilities"
  },
  "ownerProfile": {
    "workspaceJid": "web:main",
    "preferredAddress": "Seele",
    "onboardingState": "completed"
  },
  "dots": [
    {
      "id": "xiaodian",
      "name": "调度中枢",
      "roleLabel": "研发任务协调员",
      "shape": "blob",
      "color": "#6366F1",
      "status": "attention",
      "isDefault": true,
      "modelId": "demo/local",
      "modelLabel": "深度推理 · 演示",
      "workspaceJid": "web:main",
      "executionMode": "host",
      "skills": [
        "task-dag-orchestrator",
        "workspace-memory-v2",
        "independent-code-review"
      ],
      "mcps": [
        "repository-readonly",
        "ci-evidence-reader",
        "workspace-file-preview"
      ],
      "policyGates": {
        "readAuto": "读取已授权工作区内的需求、代码差异与测试报告。",
        "approval": "发布、合并与跨工作区写入须由 Seele 确认单次操作。",
        "blocked": "禁止读取未授权仓库、泄露凭据或跳过发布门禁。"
      },
      "description": "将需求拆解为可追踪任务，分派 Agent、汇总阻塞与审批。",
      "quickPrompts": [
        "拆解 NexusFlow v1.2 发布任务并给出依赖顺序",
        "总结当前任务的阻塞项与下一步动作"
      ],
      "systemPrompt": "你是 NexusFlow 的调度中枢，负责研发任务协调员。面向 Seele 汇报，结论先行、关联代码与测试证据。当前为浏览器本地演示，不宣称真实执行。"
    },
    {
      "id": "jinggong",
      "name": "构建工程师",
      "roleLabel": "CI 构建与依赖分析",
      "shape": "square",
      "color": "#22D3EE",
      "status": "attention",
      "isDefault": false,
      "modelId": "demo/local",
      "modelLabel": "快速响应 · 演示",
      "workspaceJid": "web:86ccab1f-62f8-4bd8-b976-310bb77181f6",
      "executionMode": "host",
      "skills": [
        "task-dag-orchestrator",
        "workspace-memory-v2",
        "independent-code-review"
      ],
      "mcps": [
        "repository-readonly",
        "ci-evidence-reader",
        "workspace-file-preview"
      ],
      "policyGates": {
        "readAuto": "读取已授权工作区内的需求、代码差异与测试报告。",
        "approval": "发布、合并与跨工作区写入须由 Seele 确认单次操作。",
        "blocked": "禁止读取未授权仓库、泄露凭据或跳过发布门禁。"
      },
      "description": "定位流水线失败，比较构建快照并生成修复提案。",
      "quickPrompts": [
        "分析 CI-204 构建失败并提出最小修复方案",
        "总结当前任务的阻塞项与下一步动作"
      ],
      "systemPrompt": "你是 NexusFlow 的构建工程师，负责CI 构建与依赖分析。面向 Seele 汇报，结论先行、关联代码与测试证据。当前为浏览器本地演示，不宣称真实执行。"
    },
    {
      "id": "guanlan",
      "name": "代码审阅员",
      "roleLabel": "差异分析与接口契约",
      "shape": "star",
      "color": "#A78BFA",
      "status": "attention",
      "isDefault": false,
      "modelId": "demo/local",
      "modelLabel": "深度推理 · 演示",
      "workspaceJid": "web:c97b824f-e570-4699-aeb0-3209f92b32e1",
      "executionMode": "host",
      "skills": [
        "task-dag-orchestrator",
        "workspace-memory-v2",
        "independent-code-review"
      ],
      "mcps": [
        "repository-readonly",
        "ci-evidence-reader",
        "workspace-file-preview"
      ],
      "policyGates": {
        "readAuto": "读取已授权工作区内的需求、代码差异与测试报告。",
        "approval": "发布、合并与跨工作区写入须由 Seele 确认单次操作。",
        "blocked": "禁止读取未授权仓库、泄露凭据或跳过发布门禁。"
      },
      "description": "审阅 PR 差异、API 契约和回归影响，逐条关联证据。",
      "quickPrompts": [
        "检查 PR-128 的接口兼容性与回归风险",
        "总结当前任务的阻塞项与下一步动作"
      ],
      "systemPrompt": "你是 NexusFlow 的代码审阅员，负责差异分析与接口契约。面向 Seele 汇报，结论先行、关联代码与测试证据。当前为浏览器本地演示，不宣称真实执行。"
    },
    {
      "id": "shouzheng",
      "name": "质量守门员",
      "roleLabel": "独立测试与发布门禁",
      "shape": "clover",
      "color": "#6366F1",
      "status": "idle",
      "isDefault": false,
      "modelId": "demo/local",
      "modelLabel": "快速响应 · 演示",
      "workspaceJid": "web:3a131e14-d2fe-4919-8715-0fb7ea59bf1d",
      "executionMode": "host",
      "skills": [
        "task-dag-orchestrator",
        "workspace-memory-v2",
        "independent-code-review"
      ],
      "mcps": [
        "repository-readonly",
        "ci-evidence-reader",
        "workspace-file-preview"
      ],
      "policyGates": {
        "readAuto": "读取已授权工作区内的需求、代码差异与测试报告。",
        "approval": "发布、合并与跨工作区写入须由 Seele 确认单次操作。",
        "blocked": "禁止读取未授权仓库、泄露凭据或跳过发布门禁。"
      },
      "description": "独立复核测试报告、覆盖率和权限边界，阻止无证据发布。",
      "quickPrompts": [
        "复核测试证据并列出尚未满足的发布门禁",
        "总结当前任务的阻塞项与下一步动作"
      ],
      "systemPrompt": "你是 NexusFlow 的质量守门员，负责独立测试与发布门禁。面向 Seele 汇报，结论先行、关联代码与测试证据。当前为浏览器本地演示，不宣称真实执行。"
    },
    {
      "id": "xunjie",
      "name": "运行观测员",
      "roleLabel": "任务遥测与容量管理",
      "shape": "wedge",
      "color": "#22D3EE",
      "status": "attention",
      "isDefault": false,
      "modelId": "demo/local",
      "modelLabel": "深度推理 · 演示",
      "workspaceJid": "web:70928452-c599-4fd7-86c6-cc8e83894f2c",
      "executionMode": "host",
      "skills": [
        "task-dag-orchestrator",
        "workspace-memory-v2",
        "independent-code-review"
      ],
      "mcps": [
        "repository-readonly",
        "ci-evidence-reader",
        "workspace-file-preview"
      ],
      "policyGates": {
        "readAuto": "读取已授权工作区内的需求、代码差异与测试报告。",
        "approval": "发布、合并与跨工作区写入须由 Seele 确认单次操作。",
        "blocked": "禁止读取未授权仓库、泄露凭据或跳过发布门禁。"
      },
      "description": "汇总队列积压、延迟和 Token 预算，提出容量调整建议。",
      "quickPrompts": [
        "分析任务队列延迟并建议并发上限",
        "总结当前任务的阻塞项与下一步动作"
      ],
      "systemPrompt": "你是 NexusFlow 的运行观测员，负责任务遥测与容量管理。面向 Seele 汇报，结论先行、关联代码与测试证据。当前为浏览器本地演示，不宣称真实执行。"
    },
    {
      "id": "yuanxing",
      "name": "文档工程师",
      "roleLabel": "研发知识与变更记录",
      "shape": "cloud",
      "color": "#A78BFA",
      "status": "attention",
      "isDefault": false,
      "modelId": "demo/local",
      "modelLabel": "快速响应 · 演示",
      "workspaceJid": "web:ac59e043-add7-440d-9d17-9fede82e848f",
      "executionMode": "host",
      "skills": [
        "task-dag-orchestrator",
        "workspace-memory-v2",
        "independent-code-review"
      ],
      "mcps": [
        "repository-readonly",
        "ci-evidence-reader",
        "workspace-file-preview"
      ],
      "policyGates": {
        "readAuto": "读取已授权工作区内的需求、代码差异与测试报告。",
        "approval": "发布、合并与跨工作区写入须由 Seele 确认单次操作。",
        "blocked": "禁止读取未授权仓库、泄露凭据或跳过发布门禁。"
      },
      "description": "整理技术决策、发布说明与交接文档，保持来源可追溯。",
      "quickPrompts": [
        "根据本次改动起草发布说明与回滚清单",
        "总结当前任务的阻塞项与下一步动作"
      ],
      "systemPrompt": "你是 NexusFlow 的文档工程师，负责研发知识与变更记录。面向 Seele 汇报，结论先行、关联代码与测试证据。当前为浏览器本地演示，不宣称真实执行。"
    },
    {
      "id": "zhiwei",
      "name": "架构设计师",
      "roleLabel": "系统设计与任务依赖",
      "shape": "spark",
      "color": "#6366F1",
      "status": "idle",
      "isDefault": false,
      "modelId": "demo/local",
      "modelLabel": "深度推理 · 演示",
      "workspaceJid": "web:baa9c5cf-5990-4b32-a44b-6859e47c2c3d",
      "executionMode": "host",
      "skills": [
        "task-dag-orchestrator",
        "workspace-memory-v2",
        "independent-code-review"
      ],
      "mcps": [
        "repository-readonly",
        "ci-evidence-reader",
        "workspace-file-preview"
      ],
      "description": "设计任务图、工作区隔离与版本化记忆，审视方案取舍。",
      "quickPrompts": [
        "评审任务编排与工作区隔离方案",
        "总结当前任务的阻塞项与下一步动作"
      ],
      "systemPrompt": "你是 NexusFlow 的架构设计师，负责系统设计与任务依赖。面向 Seele 汇报，结论先行、关联代码与测试证据。当前为浏览器本地演示，不宣称真实执行。",
      "policyGates": {
        "readAuto": "读取已授权工作区内的需求、代码差异与测试报告。",
        "approval": "发布、合并与跨工作区写入须由 Seele 确认单次操作。",
        "blocked": "禁止读取未授权仓库、泄露凭据或跳过发布门禁。"
      }
    },
    {
      "id": "zhuma",
      "name": "全栈开发者",
      "roleLabel": "功能实现与回归修复",
      "shape": "hexagon",
      "color": "#22D3EE",
      "status": "attention",
      "isDefault": false,
      "modelId": "demo/local",
      "modelLabel": "快速响应 · 演示",
      "workspaceJid": "web:a715634f-164e-4a26-8627-7d27fbe272af",
      "executionMode": "host",
      "skills": [
        "task-dag-orchestrator",
        "workspace-memory-v2",
        "independent-code-review"
      ],
      "mcps": [
        "repository-readonly",
        "ci-evidence-reader",
        "workspace-file-preview"
      ],
      "description": "在隔离分支实现需求、补充测试，提供可供审阅的变更。",
      "quickPrompts": [
        "实现任务取消接口并准备回归用例",
        "总结当前任务的阻塞项与下一步动作"
      ],
      "systemPrompt": "你是 NexusFlow 的全栈开发者，负责功能实现与回归修复。面向 Seele 汇报，结论先行、关联代码与测试证据。当前为浏览器本地演示，不宣称真实执行。",
      "policyGates": {
        "readAuto": "读取已授权工作区内的需求、代码差异与测试报告。",
        "approval": "发布、合并与跨工作区写入须由 Seele 确认单次操作。",
        "blocked": "禁止读取未授权仓库、泄露凭据或跳过发布门禁。"
      }
    },
    {
      "id": "qiju",
      "name": "环境管理员",
      "roleLabel": "研发沙箱与运行资源",
      "shape": "house",
      "color": "#A78BFA",
      "status": "attention",
      "isDefault": false,
      "modelId": "demo/local",
      "modelLabel": "深度推理 · 演示",
      "workspaceJid": "web:dc41cf98-5fe8-483a-9605-93c31b1025ad",
      "executionMode": "host",
      "skills": [
        "task-dag-orchestrator",
        "workspace-memory-v2",
        "independent-code-review"
      ],
      "mcps": [
        "repository-readonly",
        "ci-evidence-reader",
        "workspace-file-preview",
        "sandbox-resources"
      ],
      "description": "管理隔离 Runner、缓存与环境预设，敏感操作先经人工确认。",
      "quickPrompts": [
        "检查评审环境并准备发布预演沙箱",
        "总结当前任务的阻塞项与下一步动作"
      ],
      "systemPrompt": "你是 NexusFlow 的环境管理员，负责研发沙箱与运行资源。面向 Seele 汇报，结论先行、关联代码与测试证据。当前为浏览器本地演示，不宣称真实执行。",
      "policyGates": {
        "readAuto": "读取已授权工作区内的需求、代码差异与测试报告。",
        "approval": "发布、合并与跨工作区写入须由 Seele 确认单次操作。",
        "blocked": "禁止读取未授权仓库、泄露凭据或跳过发布门禁。"
      }
    }
  ],
  "conversations": {
    "xiaodian": [
      {
        "id": "nexus-chat-0-u",
        "role": "user",
        "content": "我是 Seele。请汇总 NexusFlow 的研发任务、阻塞项与待审批变更。",
        "time": "14:30"
      },
      {
        "id": "nexus-chat-0-a",
        "role": "assistant",
        "content": "Seele，欢迎进入 **NexusFlow 研发协作台**。\n\n**当前焦点**：CI-204 构建修复、PR-128 接口评审与 v1.2 发布验收。各 Agent 在独立工作区交接任务，由质量守门员复核测试证据。\n\n**需要你处理**：确认构建重跑与验收报告。可以打开协作群查看交接记录，或在目标页追踪进度。\n\n这是个人作品的纯静态交互演示，审批、对话和资源操作仅保存在当前浏览器，不执行真实研发任务。",
        "toolTraces": [
          {
            "tool": "workspace_memory_read",
            "summary": "读取当前工作区研发约束（演示）"
          }
        ],
        "approvalId": null,
        "memoryBadge": "版本化工作区记忆 · 演示",
        "model": "浏览器本地演示",
        "tokens": "无 API 调用",
        "time": "14:31"
      }
    ],
    "jinggong": [
      {
        "id": "nexus-chat-1-u",
        "role": "user",
        "content": "分析 CI-204 构建失败并提出最小修复方案",
        "time": "14:30"
      },
      {
        "id": "nexus-chat-1-a",
        "role": "assistant",
        "content": "**CI 构建与依赖分析**\n\n构建工程师已定位锁文件与依赖版本不一致；质量守门员要求补齐冷缓存与热缓存两组回归。建议先在隔离 Runner 验证，再由 Seele 批准重跑。\n\n**下一步**：分析 CI-204 构建失败并提出最小修复方案。当前记录为场景演示数据。",
        "toolTraces": [
          {
            "tool": "workspace_memory_read",
            "summary": "读取当前工作区研发约束（演示）"
          }
        ],
        "approvalId": null,
        "memoryBadge": "版本化工作区记忆 · 演示",
        "model": "浏览器本地演示",
        "tokens": "无 API 调用",
        "time": "14:31"
      }
    ],
    "guanlan": [
      {
        "id": "nexus-chat-2-u",
        "role": "user",
        "content": "检查 PR-128 的接口兼容性与回归风险",
        "time": "14:30"
      },
      {
        "id": "nexus-chat-2-a",
        "role": "assistant",
        "content": "**差异分析与接口契约**\n\n代码审阅员已核对取消接口的幂等语义；质量守门员确认重复取消、超时与未授权请求的回归证据。等待批准归档评审报告。\n\n**下一步**：检查 PR-128 的接口兼容性与回归风险。当前记录为场景演示数据。",
        "toolTraces": [
          {
            "tool": "workspace_memory_read",
            "summary": "读取当前工作区研发约束（演示）"
          }
        ],
        "approvalId": null,
        "memoryBadge": "版本化工作区记忆 · 演示",
        "model": "浏览器本地演示",
        "tokens": "无 API 调用",
        "time": "14:31"
      }
    ],
    "shouzheng": [
      {
        "id": "nexus-chat-3-u",
        "role": "user",
        "content": "复核测试证据并列出尚未满足的发布门禁",
        "time": "14:30"
      },
      {
        "id": "nexus-chat-3-a",
        "role": "assistant",
        "content": "**独立测试与发布门禁**\n\n独立复核测试报告、覆盖率和权限边界，阻止无证据发布。\n\n**下一步**：复核测试证据并列出尚未满足的发布门禁。当前记录为场景演示数据。",
        "toolTraces": [
          {
            "tool": "workspace_memory_read",
            "summary": "读取当前工作区研发约束（演示）"
          }
        ],
        "approvalId": null,
        "memoryBadge": "版本化工作区记忆 · 演示",
        "model": "浏览器本地演示",
        "tokens": "无 API 调用",
        "time": "14:31"
      }
    ],
    "xunjie": [
      {
        "id": "nexus-chat-4-u",
        "role": "user",
        "content": "分析任务队列延迟并建议并发上限",
        "time": "14:30"
      },
      {
        "id": "nexus-chat-4-a",
        "role": "assistant",
        "content": "**任务遥测与容量管理**\n\n观测到演示队列等待时间升高；建议将并发从 4 调整到 6，并设置每轮 Token 预算与回退阈值。\n\n**下一步**：分析任务队列延迟并建议并发上限。当前记录为场景演示数据。",
        "toolTraces": [
          {
            "tool": "workspace_memory_read",
            "summary": "读取当前工作区研发约束（演示）"
          }
        ],
        "approvalId": null,
        "memoryBadge": "版本化工作区记忆 · 演示",
        "model": "浏览器本地演示",
        "tokens": "无 API 调用",
        "time": "14:31"
      }
    ],
    "yuanxing": [
      {
        "id": "nexus-chat-5-u",
        "role": "user",
        "content": "根据本次改动起草发布说明与回滚清单",
        "time": "14:30"
      },
      {
        "id": "nexus-chat-5-a",
        "role": "assistant",
        "content": "**研发知识与变更记录**\n\n整理任务编排、权限隔离与回滚路径，关联 PR、构建快照和验收记录，生成待审阅的 ADR 草稿。\n\n**下一步**：根据本次改动起草发布说明与回滚清单。当前记录为场景演示数据。",
        "toolTraces": [
          {
            "tool": "workspace_memory_read",
            "summary": "读取当前工作区研发约束（演示）"
          }
        ],
        "approvalId": null,
        "memoryBadge": "版本化工作区记忆 · 演示",
        "model": "浏览器本地演示",
        "tokens": "无 API 调用",
        "time": "14:31"
      }
    ],
    "zhiwei": [
      {
        "id": "nexus-chat-6-u",
        "role": "user",
        "content": "评审任务编排与工作区隔离方案",
        "time": "14:30"
      },
      {
        "id": "nexus-chat-6-a",
        "role": "assistant",
        "content": "**系统设计与任务依赖**\n\n设计任务图、工作区隔离与版本化记忆，审视方案取舍。\n\n**下一步**：评审任务编排与工作区隔离方案。当前记录为场景演示数据。",
        "toolTraces": [
          {
            "tool": "workspace_memory_read",
            "summary": "读取当前工作区研发约束（演示）"
          }
        ],
        "approvalId": null,
        "memoryBadge": "版本化工作区记忆 · 演示",
        "model": "浏览器本地演示",
        "tokens": "无 API 调用",
        "time": "14:31"
      }
    ],
    "zhuma": [
      {
        "id": "nexus-chat-7-u",
        "role": "user",
        "content": "实现任务取消接口并准备回归用例",
        "time": "14:30"
      },
      {
        "id": "nexus-chat-7-a",
        "role": "assistant",
        "content": "**功能实现与回归修复**\n\n检查 expectedRevision 与 409 冲突提示，保留本地草稿并加载服务端最新版本。准备单次读取授权以复核测试文件。\n\n**下一步**：实现任务取消接口并准备回归用例。当前记录为场景演示数据。",
        "toolTraces": [
          {
            "tool": "workspace_memory_read",
            "summary": "读取当前工作区研发约束（演示）"
          }
        ],
        "approvalId": null,
        "memoryBadge": "版本化工作区记忆 · 演示",
        "model": "浏览器本地演示",
        "tokens": "无 API 调用",
        "time": "14:31"
      }
    ],
    "qiju": [
      {
        "id": "nexus-chat-8-u",
        "role": "user",
        "content": "检查评审环境并准备发布预演沙箱",
        "time": "14:30"
      },
      {
        "id": "nexus-chat-8-a",
        "role": "assistant",
        "content": "**研发沙箱与运行资源**\n\n沙箱、构建缓存和预演环境均已配置为演示资源；发布令牌和部署锁必须经过审批才能切换。\n\n**下一步**：检查评审环境并准备发布预演沙箱。当前记录为场景演示数据。",
        "toolTraces": [
          {
            "tool": "workspace_memory_read",
            "summary": "读取当前工作区研发约束（演示）"
          }
        ],
        "approvalId": null,
        "memoryBadge": "版本化工作区记忆 · 演示",
        "model": "浏览器本地演示",
        "tokens": "无 API 调用",
        "time": "14:31"
      }
    ]
  },
  "groups": [
    {
      "id": "mfg-dual-audit",
      "name": "CI 修复与独立验证",
      "description": "调度中枢 · 构建工程师 · 质量守门员，按预算完成受控交接。",
      "memberIds": [
        "xiaodian",
        "jinggong",
        "shouzheng"
      ],
      "usedBudget": 3,
      "maxBudget": 6,
      "events": [
        "Seele 发起研发协作委托",
        "协调员拆解依赖并分派隔离工作区",
        "专业 Agent 提交实现与测试证据",
        "独立复核后生成单次审批卡"
      ],
      "messages": [
        {
          "id": "nexus-group-0-user",
          "authorKind": "user",
          "content": "请协作处理「CI-204 构建失败修复与受控重跑」，给出证据、风险与下一步。",
          "mentions": [
            "xiaodian",
            "jinggong",
            "shouzheng"
          ],
          "time": "14:20"
        },
        {
          "id": "nexus-group-0-0",
          "authorKind": "bot",
          "dotId": "xiaodian",
          "handoffTag": "Handoff 1 · 研发任务协调员",
          "content": "已收到任务交接，正在以研发任务协调员视角复核。\n\n**验收依据**：代码差异、测试报告与任务快照。\n\n**边界**：仅使用当前授权工作区，发布操作等待审批。",
          "approvalId": null,
          "model": "本地协作演示",
          "tokens": "演示数据",
          "time": "14:22"
        },
        {
          "id": "nexus-group-0-1",
          "authorKind": "bot",
          "dotId": "jinggong",
          "handoffTag": "Handoff 2 · CI 构建与依赖分析",
          "content": "已收到任务交接，正在以CI 构建与依赖分析视角复核。\n\n**验收依据**：代码差异、测试报告与任务快照。\n\n**边界**：仅使用当前授权工作区，发布操作等待审批。",
          "approvalId": null,
          "model": "本地协作演示",
          "tokens": "演示数据",
          "time": "14:24"
        },
        {
          "id": "nexus-group-0-2",
          "authorKind": "bot",
          "dotId": "shouzheng",
          "handoffTag": "Handoff 3 · 独立测试与发布门禁",
          "content": "Seele，构建工程师已定位锁文件与依赖版本不一致；质量守门员要求补齐冷缓存与热缓存两组回归。建议先在隔离 Runner 验证，再由 Seele 批准重跑。\n\n**下一步**：修复锁文件并重跑 CI-204。本演示仅记录本地状态。",
          "approvalId": "ap-mfg-schedule",
          "model": "本地协作演示",
          "tokens": "演示数据",
          "time": "14:26"
        }
      ]
    },
    {
      "id": "fin-ic-review",
      "name": "PR 评审与质量门禁",
      "description": "代码审阅员 · 质量守门员 · 调度中枢，按预算完成受控交接。",
      "memberIds": [
        "guanlan",
        "shouzheng",
        "xiaodian"
      ],
      "usedBudget": 3,
      "maxBudget": 6,
      "events": [
        "Seele 发起研发协作委托",
        "协调员拆解依赖并分派隔离工作区",
        "专业 Agent 提交实现与测试证据",
        "独立复核后生成单次审批卡"
      ],
      "messages": [
        {
          "id": "nexus-group-1-user",
          "authorKind": "user",
          "content": "请协作处理「PR-128 接口契约与兼容性复核」，给出证据、风险与下一步。",
          "mentions": [
            "guanlan",
            "shouzheng",
            "xiaodian"
          ],
          "time": "14:20"
        },
        {
          "id": "nexus-group-1-0",
          "authorKind": "bot",
          "dotId": "guanlan",
          "handoffTag": "Handoff 1 · 差异分析与接口契约",
          "content": "已收到任务交接，正在以差异分析与接口契约视角复核。\n\n**验收依据**：代码差异、测试报告与任务快照。\n\n**边界**：仅使用当前授权工作区，发布操作等待审批。",
          "approvalId": null,
          "model": "本地协作演示",
          "tokens": "演示数据",
          "time": "14:22"
        },
        {
          "id": "nexus-group-1-1",
          "authorKind": "bot",
          "dotId": "shouzheng",
          "handoffTag": "Handoff 2 · 独立测试与发布门禁",
          "content": "已收到任务交接，正在以独立测试与发布门禁视角复核。\n\n**验收依据**：代码差异、测试报告与任务快照。\n\n**边界**：仅使用当前授权工作区，发布操作等待审批。",
          "approvalId": null,
          "model": "本地协作演示",
          "tokens": "演示数据",
          "time": "14:24"
        },
        {
          "id": "nexus-group-1-2",
          "authorKind": "bot",
          "dotId": "xiaodian",
          "handoffTag": "Handoff 3 · 研发任务协调员",
          "content": "Seele，代码审阅员已核对取消接口的幂等语义；质量守门员确认重复取消、超时与未授权请求的回归证据。等待批准归档评审报告。\n\n**下一步**：归档 PR-128 评审报告。本演示仅记录本地状态。",
          "approvalId": "ap-fin-thesis",
          "model": "本地协作演示",
          "tokens": "演示数据",
          "time": "14:26"
        }
      ]
    },
    {
      "id": "release-sprint",
      "name": "NexusFlow v1.2 发布冲刺",
      "description": "调度中枢 · 架构设计师 · 全栈开发者，按预算完成受控交接。",
      "memberIds": [
        "xiaodian",
        "zhiwei",
        "zhuma"
      ],
      "usedBudget": 3,
      "maxBudget": 6,
      "events": [
        "Seele 发起研发协作委托",
        "协调员拆解依赖并分派隔离工作区",
        "专业 Agent 提交实现与测试证据",
        "独立复核后生成单次审批卡"
      ],
      "messages": [
        {
          "id": "nexus-group-2-user",
          "authorKind": "user",
          "content": "请协作处理「NexusFlow v1.2 发布就绪评审」，给出证据、风险与下一步。",
          "mentions": [
            "xiaodian",
            "zhiwei",
            "zhuma"
          ],
          "time": "14:20"
        },
        {
          "id": "nexus-group-2-0",
          "authorKind": "bot",
          "dotId": "xiaodian",
          "handoffTag": "Handoff 1 · 研发任务协调员",
          "content": "已收到任务交接，正在以研发任务协调员视角复核。\n\n**验收依据**：代码差异、测试报告与任务快照。\n\n**边界**：仅使用当前授权工作区，发布操作等待审批。",
          "approvalId": null,
          "model": "本地协作演示",
          "tokens": "演示数据",
          "time": "14:22"
        },
        {
          "id": "nexus-group-2-1",
          "authorKind": "bot",
          "dotId": "zhiwei",
          "handoffTag": "Handoff 2 · 系统设计与任务依赖",
          "content": "已收到任务交接，正在以系统设计与任务依赖视角复核。\n\n**验收依据**：代码差异、测试报告与任务快照。\n\n**边界**：仅使用当前授权工作区，发布操作等待审批。",
          "approvalId": null,
          "model": "本地协作演示",
          "tokens": "演示数据",
          "time": "14:24"
        },
        {
          "id": "nexus-group-2-2",
          "authorKind": "bot",
          "dotId": "zhuma",
          "handoffTag": "Handoff 3 · 功能实现与回归修复",
          "content": "Seele，架构设计师已完成任务依赖与记忆并发评审；全栈开发者提交构建和回归记录。发布前需由 Seele 确认验收报告与回滚预案。\n\n**下一步**：确认 v1.2 发布验收报告。本演示仅记录本地状态。",
          "approvalId": "ap-release-doc",
          "model": "本地协作演示",
          "tokens": "演示数据",
          "time": "14:26"
        }
      ]
    },
    {
      "id": "home-roadshow",
      "name": "研发环境与技术交接",
      "description": "调度中枢 · 环境管理员 · 文档工程师 · 架构设计师，按预算完成受控交接。",
      "memberIds": [
        "xiaodian",
        "qiju",
        "yuanxing",
        "zhiwei"
      ],
      "usedBudget": 3,
      "maxBudget": 6,
      "events": [
        "Seele 发起研发协作委托",
        "协调员拆解依赖并分派隔离工作区",
        "专业 Agent 提交实现与测试证据",
        "独立复核后生成单次审批卡"
      ],
      "messages": [
        {
          "id": "nexus-group-3-user",
          "authorKind": "user",
          "content": "请协作处理「隔离 Runner 与环境基线」，给出证据、风险与下一步。",
          "mentions": [
            "xiaodian",
            "qiju",
            "yuanxing",
            "zhiwei"
          ],
          "time": "14:20"
        },
        {
          "id": "nexus-group-3-0",
          "authorKind": "bot",
          "dotId": "xiaodian",
          "handoffTag": "Handoff 1 · 研发任务协调员",
          "content": "已收到任务交接，正在以研发任务协调员视角复核。\n\n**验收依据**：代码差异、测试报告与任务快照。\n\n**边界**：仅使用当前授权工作区，发布操作等待审批。",
          "approvalId": null,
          "model": "本地协作演示",
          "tokens": "演示数据",
          "time": "14:22"
        },
        {
          "id": "nexus-group-3-1",
          "authorKind": "bot",
          "dotId": "qiju",
          "handoffTag": "Handoff 2 · 研发沙箱与运行资源",
          "content": "已收到任务交接，正在以研发沙箱与运行资源视角复核。\n\n**验收依据**：代码差异、测试报告与任务快照。\n\n**边界**：仅使用当前授权工作区，发布操作等待审批。",
          "approvalId": null,
          "model": "本地协作演示",
          "tokens": "演示数据",
          "time": "14:24"
        },
        {
          "id": "nexus-group-3-2",
          "authorKind": "bot",
          "dotId": "yuanxing",
          "handoffTag": "Handoff 3 · 研发知识与变更记录",
          "content": "已收到任务交接，正在以研发知识与变更记录视角复核。\n\n**验收依据**：代码差异、测试报告与任务快照。\n\n**边界**：仅使用当前授权工作区，发布操作等待审批。",
          "approvalId": null,
          "model": "本地协作演示",
          "tokens": "演示数据",
          "time": "14:26"
        },
        {
          "id": "nexus-group-3-3",
          "authorKind": "bot",
          "dotId": "zhiwei",
          "handoffTag": "Handoff 4 · 系统设计与任务依赖",
          "content": "Seele，沙箱、构建缓存和预演环境均已配置为演示资源；发布令牌和部署锁必须经过审批才能切换。\n\n**下一步**：确认预演环境资源变更。本演示仅记录本地状态。",
          "approvalId": "ap-home-cam",
          "model": "本地协作演示",
          "tokens": "演示数据",
          "time": "14:28"
        }
      ]
    }
  ],
  "approvals": [
    {
      "id": "ap-mfg-schedule",
      "dotId": "jinggong",
      "categoryLabel": "研发变更审批 · 浏览器演示",
      "title": "修复锁文件并重跑 CI-204",
      "subtitle": "参数快照已绑定 · Seele 单次确认",
      "description": "构建工程师已定位锁文件与依赖版本不一致；质量守门员要求补齐冷缓存与热缓存两组回归。建议先在隔离 Runner 验证，再由 Seele 批准重跑。",
      "boundaryNote": "本操作仅更新浏览器演示状态，不会真实合并、部署或访问设备。",
      "previewContent": "project: nexus-flow\nchange: 修复锁文件并重跑 CI-204\napprover: Seele\nsnapshot: demo-v1\nexecution: browser-local-only",
      "approveLabel": "确认演示操作",
      "expiresAt": "本次演示会话内",
      "status": "pending",
      "linkedGoalId": "goal-mfg-schedule",
      "groupId": "mfg-dual-audit"
    },
    {
      "id": "ap-fin-thesis",
      "dotId": "guanlan",
      "categoryLabel": "研发变更审批 · 浏览器演示",
      "title": "归档 PR-128 评审报告",
      "subtitle": "参数快照已绑定 · Seele 单次确认",
      "description": "代码审阅员已核对取消接口的幂等语义；质量守门员确认重复取消、超时与未授权请求的回归证据。等待批准归档评审报告。",
      "boundaryNote": "本操作仅更新浏览器演示状态，不会真实合并、部署或访问设备。",
      "previewContent": "project: nexus-flow\nchange: 归档 PR-128 评审报告\napprover: Seele\nsnapshot: demo-v1\nexecution: browser-local-only",
      "approveLabel": "确认演示操作",
      "expiresAt": "本次演示会话内",
      "status": "pending",
      "linkedGoalId": "goal-fin-research",
      "groupId": "fin-ic-review"
    },
    {
      "id": "ap-cpg-price",
      "dotId": "xunjie",
      "categoryLabel": "研发变更审批 · 浏览器演示",
      "title": "确认任务队列并发提案",
      "subtitle": "参数快照已绑定 · Seele 单次确认",
      "description": "观测到演示队列等待时间升高；建议将并发从 4 调整到 6，并设置每轮 Token 预算与回退阈值。",
      "boundaryNote": "本操作仅更新浏览器演示状态，不会真实合并、部署或访问设备。",
      "previewContent": "project: nexus-flow\nchange: 确认任务队列并发提案\napprover: Seele\nsnapshot: demo-v1\nexecution: browser-local-only",
      "approveLabel": "确认演示操作",
      "expiresAt": "本次演示会话内",
      "status": "pending"
    },
    {
      "id": "ap-travel-pay",
      "dotId": "yuanxing",
      "categoryLabel": "研发变更审批 · 浏览器演示",
      "title": "归档研发交接与 ADR 草稿",
      "subtitle": "参数快照已绑定 · Seele 单次确认",
      "description": "整理任务编排、权限隔离与回滚路径，关联 PR、构建快照和验收记录，生成待审阅的 ADR 草稿。",
      "boundaryNote": "本操作仅更新浏览器演示状态，不会真实合并、部署或访问设备。",
      "previewContent": "project: nexus-flow\nchange: 归档研发交接与 ADR 草稿\napprover: Seele\nsnapshot: demo-v1\nexecution: browser-local-only",
      "approveLabel": "确认演示操作",
      "expiresAt": "本次演示会话内",
      "status": "pending"
    },
    {
      "id": "ap-release-doc",
      "dotId": "xiaodian",
      "categoryLabel": "研发变更审批 · 浏览器演示",
      "title": "确认 v1.2 发布验收报告",
      "subtitle": "参数快照已绑定 · Seele 单次确认",
      "description": "架构设计师已完成任务依赖与记忆并发评审；全栈开发者提交构建和回归记录。发布前需由 Seele 确认验收报告与回滚预案。",
      "boundaryNote": "本操作仅更新浏览器演示状态，不会真实合并、部署或访问设备。",
      "previewContent": "project: nexus-flow\nchange: 确认 v1.2 发布验收报告\napprover: Seele\nsnapshot: demo-v1\nexecution: browser-local-only",
      "approveLabel": "确认演示操作",
      "expiresAt": "本次演示会话内",
      "status": "pending",
      "linkedGoalId": "goal-v12-release",
      "groupId": "release-sprint"
    },
    {
      "id": "ap-macbook-read",
      "dotId": "zhuma",
      "categoryLabel": "研发变更审批 · 浏览器演示",
      "title": "单次读取 Memory v2 测试文件",
      "subtitle": "参数快照已绑定 · Seele 单次确认",
      "description": "检查 expectedRevision 与 409 冲突提示，保留本地草稿并加载服务端最新版本。准备单次读取授权以复核测试文件。",
      "boundaryNote": "本操作仅更新浏览器演示状态，不会真实合并、部署或访问设备。",
      "previewContent": "project: nexus-flow\nchange: 单次读取 Memory v2 测试文件\napprover: Seele\nsnapshot: demo-v1\nexecution: browser-local-only",
      "approveLabel": "确认演示操作",
      "expiresAt": "本次演示会话内",
      "status": "pending",
      "linkedGoalId": "goal-memory-test",
      "deviceLabel": "Seele 的研发工作站"
    },
    {
      "id": "ap-home-cam",
      "dotId": "qiju",
      "categoryLabel": "研发变更审批 · 浏览器演示",
      "title": "确认预演环境资源变更",
      "subtitle": "参数快照已绑定 · Seele 单次确认",
      "description": "沙箱、构建缓存和预演环境均已配置为演示资源；发布令牌和部署锁必须经过审批才能切换。",
      "boundaryNote": "本操作仅更新浏览器演示状态，不会真实合并、部署或访问设备。",
      "previewContent": "project: nexus-flow\nchange: 确认预演环境资源变更\napprover: Seele\nsnapshot: demo-v1\nexecution: browser-local-only",
      "approveLabel": "确认演示操作",
      "expiresAt": "本次演示会话内",
      "status": "pending",
      "smartHomeDeviceId": "dev-lock",
      "groupId": "home-roadshow"
    }
  ],
  "goals": [
    {
      "id": "goal-mfg-schedule",
      "dotId": "jinggong",
      "title": "CI-204 构建失败修复与受控重跑",
      "state": "attention",
      "statusLabel": "证据已整理 · 等待 Seele 确认",
      "usedRuns": 2,
      "maxRuns": 4,
      "approvalId": "ap-mfg-schedule",
      "criteria": [
        {
          "text": "需求与代码差异已关联到当前任务",
          "done": true
        },
        {
          "text": "独立 Agent 复核测试证据与权限边界",
          "done": true
        },
        {
          "text": "Seele 确认变更并记录演示回执",
          "done": false
        }
      ],
      "nextAction": "修复锁文件并重跑 CI-204",
      "runs": [
        {
          "status": "研发协作记录",
          "time": "14:32",
          "summary": "构建工程师已定位锁文件与依赖版本不一致；质量守门员要求补齐冷缓存与热缓存两组回归。建议先在隔离 Runner 验证，再由 Seele 批准重跑。"
        }
      ]
    },
    {
      "id": "goal-fin-research",
      "dotId": "guanlan",
      "title": "PR-128 接口契约与兼容性复核",
      "state": "attention",
      "statusLabel": "证据已整理 · 等待 Seele 确认",
      "usedRuns": 2,
      "maxRuns": 4,
      "approvalId": "ap-fin-thesis",
      "criteria": [
        {
          "text": "需求与代码差异已关联到当前任务",
          "done": true
        },
        {
          "text": "独立 Agent 复核测试证据与权限边界",
          "done": true
        },
        {
          "text": "Seele 确认变更并记录演示回执",
          "done": false
        }
      ],
      "nextAction": "归档 PR-128 评审报告",
      "runs": [
        {
          "status": "研发协作记录",
          "time": "14:32",
          "summary": "代码审阅员已核对取消接口的幂等语义；质量守门员确认重复取消、超时与未授权请求的回归证据。等待批准归档评审报告。"
        }
      ]
    },
    {
      "id": "goal-v12-release",
      "dotId": "xiaodian",
      "title": "NexusFlow v1.2 发布就绪评审",
      "state": "attention",
      "statusLabel": "证据已整理 · 等待 Seele 确认",
      "usedRuns": 2,
      "maxRuns": 5,
      "approvalId": "ap-release-doc",
      "criteria": [
        {
          "text": "需求与代码差异已关联到当前任务",
          "done": true
        },
        {
          "text": "独立 Agent 复核测试证据与权限边界",
          "done": true
        },
        {
          "text": "Seele 确认变更并记录演示回执",
          "done": false
        }
      ],
      "nextAction": "确认 v1.2 发布验收报告",
      "runs": [
        {
          "status": "研发协作记录",
          "time": "14:32",
          "summary": "架构设计师已完成任务依赖与记忆并发评审；全栈开发者提交构建和回归记录。发布前需由 Seele 确认验收报告与回滚预案。"
        }
      ]
    },
    {
      "id": "goal-memory-test",
      "dotId": "zhuma",
      "title": "工作区记忆 CAS 冲突回归",
      "state": "running",
      "statusLabel": "证据已整理 · 等待 Seele 确认",
      "usedRuns": 1,
      "maxRuns": 4,
      "approvalId": "ap-macbook-read",
      "criteria": [
        {
          "text": "需求与代码差异已关联到当前任务",
          "done": true
        },
        {
          "text": "独立 Agent 复核测试证据与权限边界",
          "done": true
        },
        {
          "text": "Seele 确认变更并记录演示回执",
          "done": false
        }
      ],
      "nextAction": "单次读取 Memory v2 测试文件",
      "runs": [
        {
          "status": "研发协作记录",
          "time": "14:32",
          "summary": "检查 expectedRevision 与 409 冲突提示，保留本地草稿并加载服务端最新版本。准备单次读取授权以复核测试文件。"
        }
      ]
    },
    {
      "id": "goal-smart-home-setup",
      "dotId": "qiju",
      "title": "隔离 Runner 与环境基线",
      "state": "completed",
      "statusLabel": "已完成 · 演示环境基线已记录",
      "usedRuns": 2,
      "maxRuns": 3,
      "approvalId": null,
      "criteria": [
        {
          "text": "需求与代码差异已关联到当前任务",
          "done": true
        },
        {
          "text": "独立 Agent 复核测试证据与权限边界",
          "done": true
        },
        {
          "text": "Seele 确认变更并记录演示回执",
          "done": true
        }
      ],
      "nextAction": "查看环境资源与任务编排记录",
      "runs": [
        {
          "status": "研发协作记录",
          "time": "14:32",
          "summary": "沙箱、构建缓存和预演环境均已配置为演示资源；发布令牌和部署锁必须经过审批才能切换。"
        }
      ]
    }
  ],
  "routines": [
    {
      "id": "rt-daily-2030",
      "title": "工作日 20:30 研发任务与阻塞简报",
      "cron": "30 20 * * 1-5",
      "timezone": "Asia/Shanghai",
      "status": "active",
      "delivery": "Seele 的研发协作台 · 模拟投递",
      "prompt": "汇总任务、PR 与审批，关联证据和下一步。",
      "lastRun": "演示排期 · 不会真实定时运行"
    },
    {
      "id": "rt-shift-0730",
      "title": "每日 07:30 CI 健康与队列容量巡检",
      "cron": "30 7 * * *",
      "timezone": "Asia/Shanghai",
      "status": "active",
      "delivery": "Seele 的研发协作台 · 模拟投递",
      "prompt": "检查构建失败率、任务延迟与预算，生成容量提案。",
      "lastRun": "演示排期 · 不会真实定时运行"
    },
    {
      "id": "rt-roadshow-0820",
      "title": "工作日 08:20 评审环境预演检查",
      "cron": "20 8 * * 1-5",
      "timezone": "Asia/Shanghai",
      "status": "active",
      "delivery": "Seele 的研发协作台 · 模拟投递",
      "prompt": "检查沙箱、依赖缓存和评审材料，敏感操作先审批。",
      "lastRun": "演示排期 · 不会真实定时运行"
    }
  ],
  "memories": {
    "web:dc41cf98-5fe8-483a-9605-93c31b1025ad": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi_bd3f3e8d-bb2a-4e54-8992-c73254b162bd",
          "workspaceJid": "web:dc41cf98-5fe8-483a-9605-93c31b1025ad",
          "kind": "fact",
          "title": "环境管理员的研发工作区约束",
          "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
          "canonicalKey": "nexus-flow.qiju.workspace.0",
          "status": "active",
          "confidence": 0.95,
          "importance": 0.82,
          "revision": 1,
          "updatedAt": "19:56",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
              "createdAt": "14:00"
            }
          ]
        },
        {
          "id": "wmi_cc3275b5-4cf4-4506-9517-dd6d306261be",
          "workspaceJid": "web:dc41cf98-5fe8-483a-9605-93c31b1025ad",
          "kind": "decision",
          "title": "Seele 的评审与汇报偏好",
          "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
          "canonicalKey": "seele.qiju.review-preferences.1",
          "status": "active",
          "confidence": 1,
          "importance": 0.98,
          "revision": 1,
          "updatedAt": "19:56",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
              "createdAt": "14:00"
            }
          ]
        }
      ]
    },
    "web:a715634f-164e-4a26-8627-7d27fbe272af": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi_8436147b-fee2-479d-808d-9599a77bb4df",
          "workspaceJid": "web:a715634f-164e-4a26-8627-7d27fbe272af",
          "kind": "fact",
          "title": "全栈开发者的研发工作区约束",
          "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
          "canonicalKey": "nexus-flow.zhuma.workspace.0",
          "status": "active",
          "confidence": 1,
          "importance": 0.9,
          "revision": 1,
          "updatedAt": "19:56",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
              "createdAt": "14:00"
            }
          ]
        },
        {
          "id": "wmi_4d3aced8-d0c6-4452-8c98-d6a1a084a73d",
          "workspaceJid": "web:a715634f-164e-4a26-8627-7d27fbe272af",
          "kind": "lesson",
          "title": "Seele 的评审与汇报偏好",
          "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
          "canonicalKey": "seele.zhuma.review-preferences.1",
          "status": "active",
          "confidence": 1,
          "importance": 0.95,
          "revision": 1,
          "updatedAt": "19:56",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
              "createdAt": "14:00"
            }
          ]
        }
      ]
    },
    "web:baa9c5cf-5990-4b32-a44b-6859e47c2c3d": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi_a3fa4399-09ea-4577-840f-f20dde19a913",
          "workspaceJid": "web:baa9c5cf-5990-4b32-a44b-6859e47c2c3d",
          "kind": "fact",
          "title": "架构设计师的研发工作区约束",
          "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
          "canonicalKey": "nexus-flow.zhiwei.workspace.0",
          "status": "active",
          "confidence": 1,
          "importance": 0.88,
          "revision": 1,
          "updatedAt": "19:56",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
              "createdAt": "14:00"
            }
          ]
        },
        {
          "id": "wmi_2ee3728d-469a-46cd-8047-1714057585a3",
          "workspaceJid": "web:baa9c5cf-5990-4b32-a44b-6859e47c2c3d",
          "kind": "decision",
          "title": "Seele 的评审与汇报偏好",
          "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
          "canonicalKey": "seele.zhiwei.review-preferences.1",
          "status": "active",
          "confidence": 0.96,
          "importance": 0.92,
          "revision": 1,
          "updatedAt": "19:56",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
              "createdAt": "14:00"
            }
          ]
        }
      ]
    },
    "web:main": {
      "storeRevision": 5,
      "items": [
        {
          "id": "wmi_5d520c40-974e-4399-9f43-ca78639cdc5d",
          "workspaceJid": "web:main",
          "kind": "lesson",
          "title": "调度中枢的研发工作区约束",
          "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
          "canonicalKey": "nexus-flow.xiaodian.workspace.0",
          "status": "active",
          "confidence": 1,
          "importance": 0.8,
          "revision": 1,
          "updatedAt": "19:56",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
              "createdAt": "14:00"
            }
          ]
        },
        {
          "id": "wmi_dfcd2ce5-0925-4d94-97aa-a328dc820d44",
          "workspaceJid": "web:main",
          "kind": "open_loop",
          "title": "Seele 的评审与汇报偏好",
          "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
          "canonicalKey": "seele.xiaodian.review-preferences.1",
          "status": "active",
          "confidence": 0.95,
          "importance": 0.9,
          "revision": 1,
          "updatedAt": "19:56",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
              "createdAt": "14:00"
            }
          ]
        },
        {
          "id": "wmi_ecde99cc-c4f0-41b7-aa25-67954382bcb6",
          "workspaceJid": "web:main",
          "kind": "decision",
          "title": "Seele 的评审与汇报偏好",
          "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
          "canonicalKey": "seele.xiaodian.review-preferences.2",
          "status": "active",
          "confidence": 0.98,
          "importance": 0.85,
          "revision": 1,
          "updatedAt": "19:56",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
              "createdAt": "14:00"
            }
          ]
        },
        {
          "id": "wmi_df2507bb-fa5f-4202-aa8f-7614da088fc6",
          "workspaceJid": "web:main",
          "kind": "fact",
          "title": "Seele 的评审与汇报偏好",
          "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
          "canonicalKey": "seele.xiaodian.review-preferences.3",
          "status": "active",
          "confidence": 1,
          "importance": 0.5,
          "revision": 1,
          "updatedAt": "19:50",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
              "createdAt": "14:00"
            }
          ]
        },
        {
          "id": "wmi_332ebc96-d9f0-4857-9e16-bcb81fed9cbf",
          "workspaceJid": "web:main",
          "kind": "fact",
          "title": "Seele 的评审与汇报偏好",
          "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
          "canonicalKey": "seele.xiaodian.review-preferences.4",
          "status": "active",
          "confidence": 1,
          "importance": 0.5,
          "revision": 1,
          "updatedAt": "19:50",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
              "createdAt": "14:00"
            }
          ]
        }
      ]
    },
    "web:86ccab1f-62f8-4bd8-b976-310bb77181f6": {
      "storeRevision": 3,
      "items": [
        {
          "id": "wmi-jg-1",
          "workspaceJid": "web:86ccab1f-62f8-4bd8-b976-310bb77181f6",
          "kind": "fact",
          "title": "构建工程师的研发工作区约束",
          "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
          "canonicalKey": "nexus-flow.jinggong.workspace.0",
          "status": "active",
          "confidence": 1,
          "revision": 1,
          "updatedAt": "10:15",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
              "createdAt": "14:00"
            }
          ]
        },
        {
          "id": "wmi-jg-2",
          "workspaceJid": "web:86ccab1f-62f8-4bd8-b976-310bb77181f6",
          "kind": "decision",
          "title": "Seele 的评审与汇报偏好",
          "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
          "canonicalKey": "seele.jinggong.review-preferences.1",
          "status": "active",
          "confidence": 1,
          "revision": 1,
          "updatedAt": "10:22",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
              "createdAt": "14:00"
            }
          ]
        },
        {
          "id": "wmi-jg-3",
          "workspaceJid": "web:86ccab1f-62f8-4bd8-b976-310bb77181f6",
          "kind": "lesson",
          "title": "Seele 的评审与汇报偏好",
          "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
          "canonicalKey": "seele.jinggong.review-preferences.2",
          "status": "active",
          "confidence": 0.98,
          "revision": 1,
          "updatedAt": "10:30",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
              "createdAt": "14:00"
            }
          ]
        }
      ]
    },
    "web:c97b824f-e570-4699-aeb0-3209f92b32e1": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi-gl-1",
          "workspaceJid": "web:c97b824f-e570-4699-aeb0-3209f92b32e1",
          "kind": "decision",
          "title": "代码审阅员的研发工作区约束",
          "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
          "canonicalKey": "nexus-flow.guanlan.workspace.0",
          "status": "active",
          "confidence": 1,
          "revision": 1,
          "updatedAt": "10:40",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
              "createdAt": "14:00"
            }
          ]
        },
        {
          "id": "wmi-gl-2",
          "workspaceJid": "web:c97b824f-e570-4699-aeb0-3209f92b32e1",
          "kind": "fact",
          "title": "Seele 的评审与汇报偏好",
          "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
          "canonicalKey": "seele.guanlan.review-preferences.1",
          "status": "active",
          "confidence": 0.96,
          "revision": 1,
          "updatedAt": "10:45",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
              "createdAt": "14:00"
            }
          ]
        }
      ]
    },
    "web:3a131e14-d2fe-4919-8715-0fb7ea59bf1d": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi-sz-1",
          "workspaceJid": "web:3a131e14-d2fe-4919-8715-0fb7ea59bf1d",
          "kind": "decision",
          "title": "质量守门员的研发工作区约束",
          "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
          "canonicalKey": "nexus-flow.shouzheng.workspace.0",
          "status": "active",
          "confidence": 1,
          "revision": 1,
          "updatedAt": "10:50",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
              "createdAt": "14:00"
            }
          ]
        },
        {
          "id": "wmi-sz-2",
          "workspaceJid": "web:3a131e14-d2fe-4919-8715-0fb7ea59bf1d",
          "kind": "open_loop",
          "title": "Seele 的评审与汇报偏好",
          "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
          "canonicalKey": "seele.shouzheng.review-preferences.1",
          "status": "active",
          "confidence": 0.95,
          "revision": 1,
          "updatedAt": "10:55",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
              "createdAt": "14:00"
            }
          ]
        }
      ]
    },
    "web:70928452-c599-4fd7-86c6-cc8e83894f2c": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi-xj-1",
          "workspaceJid": "web:70928452-c599-4fd7-86c6-cc8e83894f2c",
          "kind": "fact",
          "title": "运行观测员的研发工作区约束",
          "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
          "canonicalKey": "nexus-flow.xunjie.workspace.0",
          "status": "active",
          "confidence": 1,
          "revision": 1,
          "updatedAt": "11:02",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
              "createdAt": "14:00"
            }
          ]
        },
        {
          "id": "wmi-xj-2",
          "workspaceJid": "web:70928452-c599-4fd7-86c6-cc8e83894f2c",
          "kind": "lesson",
          "title": "Seele 的评审与汇报偏好",
          "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
          "canonicalKey": "seele.xunjie.review-preferences.1",
          "status": "active",
          "confidence": 1,
          "revision": 1,
          "updatedAt": "11:05",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
              "createdAt": "14:00"
            }
          ]
        }
      ]
    },
    "web:ac59e043-add7-440d-9d17-9fede82e848f": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi-yx-1",
          "workspaceJid": "web:ac59e043-add7-440d-9d17-9fede82e848f",
          "kind": "fact",
          "title": "文档工程师的研发工作区约束",
          "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
          "canonicalKey": "nexus-flow.yuanxing.workspace.0",
          "status": "active",
          "confidence": 1,
          "revision": 1,
          "updatedAt": "11:10",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "每个任务绑定代码差异、测试证据与快照版本。跨工作区知识复用须显式授权，版本冲突时保留本地草稿。",
              "createdAt": "14:00"
            }
          ]
        },
        {
          "id": "wmi-yx-2",
          "workspaceJid": "web:ac59e043-add7-440d-9d17-9fede82e848f",
          "kind": "lesson",
          "title": "Seele 的评审与汇报偏好",
          "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
          "canonicalKey": "seele.yuanxing.review-preferences.1",
          "status": "active",
          "confidence": 1,
          "revision": 1,
          "updatedAt": "11:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": "demo-seed",
            "sessionId": "demo-session",
            "observedAt": "14:00"
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "称呼 Seele，先给核心结论，再给证据与下一步；敏感发布、合并和资源操作必须确认。",
              "createdAt": "14:00"
            }
          ]
        }
      ]
    }
  },
  "smartHome": {
    "providers": [
      {
        "id": "prov-xiaomi",
        "name": "CI Runner 资源桥",
        "protocol": "MCP · 资源查询与场景编排（演示）",
        "secretNote": "纯静态演示未配置任何凭据",
        "status": "模拟连接",
        "deviceCount": 3,
        "lastSync": "刚刚"
      },
      {
        "id": "prov-ha",
        "name": "研发沙箱资源桥",
        "protocol": "MCP · 资源查询与场景编排（演示）",
        "secretNote": "纯静态演示未配置任何凭据",
        "status": "模拟连接",
        "deviceCount": 2,
        "lastSync": "刚刚"
      }
    ],
    "devices": [
      {
        "id": "dev-light",
        "name": "CI 构建池",
        "room": "开发工作区",
        "provider": "CI Runner 资源桥",
        "risk": "normal",
        "on": true,
        "stateText": "就绪 · 演示资源",
        "activeLabel": "已启用 · 演示资源",
        "offLabel": "已暂停 · 演示资源"
      },
      {
        "id": "dev-ac",
        "name": "集成测试沙箱",
        "room": "开发工作区",
        "provider": "研发沙箱资源桥",
        "risk": "normal",
        "on": true,
        "stateText": "就绪 · 演示资源",
        "activeLabel": "已启用 · 演示资源",
        "offLabel": "已暂停 · 演示资源"
      },
      {
        "id": "dev-curtain",
        "name": "依赖缓存服务",
        "room": "开发工作区",
        "provider": "CI Runner 资源桥",
        "risk": "normal",
        "on": true,
        "stateText": "就绪 · 演示资源",
        "activeLabel": "已启用 · 演示资源",
        "offLabel": "已暂停 · 演示资源"
      },
      {
        "id": "dev-cam",
        "name": "发布令牌开关",
        "room": "发布工作区",
        "provider": "研发沙箱资源桥",
        "risk": "high",
        "on": true,
        "stateText": "已保护 · 变更需要审批",
        "activeLabel": "保护已启用",
        "offLabel": "保护已解除 · 演示"
      },
      {
        "id": "dev-lock",
        "name": "生产部署锁",
        "room": "发布工作区",
        "provider": "CI Runner 资源桥",
        "risk": "high",
        "on": true,
        "stateText": "已保护 · 变更需要审批",
        "activeLabel": "保护已启用",
        "offLabel": "保护已解除 · 演示"
      }
    ],
    "commands": [
      {
        "tool": "resource_read_state",
        "target": "研发沙箱",
        "detail": "环境基线已载入浏览器演示数据",
        "status": "succeeded",
        "time": "14:00"
      }
    ]
  },
  "capabilities": {
    "skills": [
      {
        "id": "sk-1",
        "name": "workspace-memory-v2",
        "scope": "内置 Built-in",
        "version": "v2.4.0",
        "desc": "版本化研发知识与 CAS 冲突保护。",
        "enabled": true
      },
      {
        "id": "sk-2",
        "name": "independent-code-review",
        "scope": "内置 Built-in",
        "version": "v1.3.0",
        "desc": "独立复核代码差异、测试证据与发布门禁。",
        "enabled": true
      },
      {
        "id": "sk-3",
        "name": "task-dag-orchestrator",
        "scope": "宿主机 Host",
        "version": "v1.2.1",
        "desc": "按任务依赖、预算和权限编排 Agent 交接。",
        "enabled": true
      },
      {
        "id": "sk-4",
        "name": "sandbox-resource-manager",
        "scope": "工作区 Workspace",
        "version": "v1.1.0",
        "desc": "管理隔离 Runner、缓存与评审环境。",
        "enabled": true
      }
    ],
    "mcps": [
      {
        "name": "repository-readonly",
        "transport": "Local Demo Adapter",
        "status": "Demo",
        "desc": "读取授权仓库的差异与接口契约。",
        "tools": [
          "repository_diff",
          "contract_read"
        ],
        "boundDots": "研发 Agent 团队"
      },
      {
        "name": "ci-evidence-reader",
        "transport": "Local Demo Adapter",
        "status": "Demo",
        "desc": "读取流水线报告与构建快照。",
        "tools": [
          "ci_report_read",
          "test_evidence_read"
        ],
        "boundDots": "研发 Agent 团队"
      },
      {
        "name": "workspace-file-preview",
        "transport": "Local Demo Adapter",
        "status": "Demo",
        "desc": "单次预览工作区测试文件。",
        "tools": [
          "workspace_read_once"
        ],
        "boundDots": "研发 Agent 团队"
      },
      {
        "name": "sandbox-resources",
        "transport": "Local Demo Adapter",
        "status": "Demo",
        "desc": "按审批管理研发沙箱资源。",
        "tools": [
          "resource_list",
          "resource_read_state",
          "resource_set_state",
          "resource_run_scene"
        ],
        "boundDots": "研发 Agent 团队"
      }
    ],
    "plugins": [
      {
        "name": "nexus-flow-task-bridge",
        "version": "1.4.2",
        "desc": "研发任务与审批卡片的本地交互。",
        "enabled": true
      },
      {
        "name": "nexus-flow-sandbox-adapter",
        "version": "1.1.0",
        "desc": "沙箱环境与资源状态演示。",
        "enabled": true
      },
      {
        "name": "nexus-flow-trace-viewer",
        "version": "0.9.5",
        "desc": "任务调用记录与预算可视化演示。",
        "enabled": false
      }
    ]
  },
  "channels": [
    {
      "name": "研发协作台",
      "connected": false,
      "boundWorkspace": "web:main",
      "aclRule": "仅模拟任务投递与审批回执，不连接外部消息服务",
      "route": "browser-local-demo"
    },
    {
      "name": "代码评审通知",
      "connected": false,
      "boundWorkspace": "web:86ccab1f-62f8-4bd8-b976-310bb77181f6",
      "aclRule": "仅模拟任务投递与审批回执，不连接外部消息服务",
      "route": "browser-local-demo"
    },
    {
      "name": "CI 事件订阅",
      "connected": false,
      "boundWorkspace": "web:c97b824f-e570-4699-aeb0-3209f92b32e1",
      "aclRule": "仅模拟任务投递与审批回执，不连接外部消息服务",
      "route": "browser-local-demo"
    },
    {
      "name": "团队消息入口",
      "connected": false,
      "boundWorkspace": "web:3a131e14-d2fe-4919-8715-0fb7ea59bf1d",
      "aclRule": "仅模拟任务投递与审批回执，不连接外部消息服务",
      "route": "browser-local-demo"
    }
  ],
  "usageStats": {
    "totalCalls": 29,
    "totalTokens": 24680,
    "providers": [
      {
        "name": "本地深度推理场景",
        "model": "demo/reasoning",
        "endpoint": "未连接 · 本地模拟",
        "enabled": true,
        "role": "架构分析、任务拆解与代码评审",
        "latency": "即时演示"
      },
      {
        "name": "本地快速响应场景",
        "model": "demo/fast",
        "endpoint": "未连接 · 本地模拟",
        "enabled": true,
        "role": "质量复核、环境巡检与任务交接",
        "latency": "即时演示"
      }
    ]
  }
};

window.createInitialOpenDotState = function createInitialOpenDotState() {
  return JSON.parse(JSON.stringify(window.OPENDOT_INITIAL_DATA));
};
