# NexusFlow 防撞车验收记录

验收日期：2026-12-05（北京时间）。

| 检查项 | 结果 |
| --- | --- |
| 资源导入 | 8 个指定文件及页面引用的额外架构导览脚本共 9 个，均返回 HTTP 200、非空；脚本和样式不是 HTML 错误页 |
| 品牌与署名 | HTML 标题、description、favicon、侧栏、手机顶栏、导览、称呼、工作站、记忆键与插件名已替换 |
| 业务数据 | 统一为需求拆解、CI 修复、代码审查、发布门禁、环境管理与研发知识；未保留制造、投研、零售或家居业务文案 |
| 几何 Logo | 全站使用同一 N 形路径与协作节点设计，无外部图片依赖 |
| 主题 | 默认深空靛蓝，支持浅色模式；正文、次级文字、填充按钮对比度通过；按钮白字使用较深靛蓝底 |
| 语法 | 5 个 public JavaScript 文件分别运行 node --check，全部通过；Worker 另通过语法检查和模拟绑定测试 |
| 数据关联 | Agent、工作区、群成员、审批、目标和资源引用一致 |
| 渲染回归 | 58 组桌面视图与数据组合成功渲染，无异常 |
| 缓存 | 桌面/手机主状态键为 nexus-flow_demo_state_v1，导览独立使用 sessionStorage |
| 部署 | Vercel 配置、Pages 路由文件、Worker 改写与查询参数透传通过本地验收 |
| 浏览器桌面 | 1440×960 检查深浅主题、任务页、审批抽屉；批准后数量递减且目标完成 |
| 浏览器手机 | 390×844 检查布局、对话发送与审批弹层；手机审批后桌面刷新能看到目标完成 |
| 运行错误 | 浏览器采集的 error / warn 日志为空 |
| 外部请求 | 删除原站统计脚本和失效模型 API 请求，无第三方 CDN 依赖 |

下载环境说明：首先按指定 User-Agent 尝试 curl。系统代理指向不可用地址，直接连接时 Windows curl 又遇到 Schannel 凭据错误；随后使用保留相同 User-Agent 的 Python 标准库 HTTPS 请求完成导入，保持 TLS 验证。未留存原站副本或一键覆盖改造成果的下载脚本。

扫描说明：全目录及 public 已扫描。为了遵守“不改内部函数/对象名”的约束，保留内部标识符 OpenDotViews、createInitialOpenDotState、OPENDOT_INITIAL_DATA、openDotDetail；这些是代码引用，不作为界面品牌显示。其他旧品牌、域名和原署名零残留。

本机 Git grep 因 Windows 信号管道权限失败，完整扫描改用 PowerShell Select-String 与 Python 正则两种方式完成；自动验收脚本也对 public 做相同扫描。

验证边界：本次完成的是本地静态站与部署准备，未创建 GitHub 仓库、未推送远程、未登录或部署 Cloudflare / Vercel。Worker 路由通过模拟 ASSETS 绑定验证，尚未在真实 Cloudflare 运行时验收。
