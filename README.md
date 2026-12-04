# NexusFlow · Seele

面向研发场景的多 Agent 智能协作与任务编排平台，作为个人简历的交互作品演示。默认采用深空靛蓝主题，支持浅色模式和手机布局。

## 本地预览

在项目根目录运行（Python 3，无需安装前端依赖）：

```powershell
python scripts/preview.py
```

桌面端：<http://127.0.0.1:8788/>；手机端：<http://127.0.0.1:8788/mobile>。

也可使用标准静态服务器：

```powershell
python -m http.server 8788 --directory public
```

此时手机端请访问 `/mobile.html`，标准 Python 服务器不会处理无扩展名路由。

## GitHub → Cloudflare Pages：3 步部署

1. 在 GitHub 创建空仓库 `nexus-flow-demo`，不要自动添加 README。回到本目录，替换下面的 `YOUR_USERNAME` 后执行：

   ```powershell
   git init
   git add .
   git commit -m "Build NexusFlow demo for Seele"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/nexus-flow-demo.git
   git push -u origin main
   ```

2. 在 Cloudflare 控制台进入 **Workers & Pages → Create application → Continue to Pages → Import an existing Git repository**，连接 GitHub 并选择 `nexus-flow-demo`。选择 Pages 的 Git 导入流程。

3. 设置项目名 `nexus-flow-demo`、生产分支 `main`、框架 `None`、构建命令 `exit 0`、输出目录 `public`、根目录留空，保存并部署。访问控制台返回的 `*.pages.dev` 地址，并检查 `/` 和 `/mobile`。以后推送 `main` 将触发更新。

Pages 直接发布 `public/`，其中 `_redirects` 提供 `/mobile` 的静态路由。根目录的 `wrangler.jsonc` 和 `src/worker.js` 用于另一个独立的 **Workers Static Assets** 部署选项，Pages 不执行此 Worker。

官方部署说明：<https://developers.cloudflare.com/pages/framework-guides/deploy-anything/>

## 其他部署选项

- **Vercel**：导入 GitHub 仓库，框架选择 Other；根目录 `vercel.json` 已指定 `public`、clean URLs 和手机路由，无需构建。
- **Cloudflare Workers**：在已登录的 Wrangler 环境运行 `npx wrangler deploy`。配置已设置 `nexus-flow-demo`、`src/worker.js` 和 `ASSETS` 绑定。Worker 将 `/mobile` 与 `/mobile/` 改写为 `/mobile.html`；关闭内置 HTML 自动规范化可避免改写后的反向重定向。

## 演示范围与定制位置

- 9 个研发 Agent、4 个协作群、5 个持续目标、7 张初始审批卡、工作区记忆、研发资源场景、架构与状态机导览。
- 数据：`public/data.js`；桌面渲染与交互：`public/views.js`、`public/app.js`；手机交互：`public/mobile.js`。
- 配色：`public/styles.css` 与 `public/mobile.css`。品牌色 `#6366F1`；深色背景 `#0B1120`；卡片 `#151E30`；星际紫 `#A78BFA`；状态青 `#22D3EE`。
- Logo：`public/logo.svg`，同一几何 N 形节点标记已内联到 favicon、桌面侧栏、移动顶栏与欢迎导览。
- 主状态键统一为 `nexus-flow_demo_state_v1`。架构导览使用独立的会话键 `nexus-flow_demo_intro_v1`，避免覆盖业务状态。可点击“重置演示”恢复初始场景。
- 所有对话、审批、资源变更和定时计划均为本地模拟。未接入真实模型、GitHub、CI、设备或消息服务；不会产生模型调用费用。使用同源页面时，刷新可读取相同浏览器的本地状态；不同设备不自动同步。
- 架构导览描述设计方案，当前静态站不实现后端、容器、数据库和真实调度。演示数字不应作为个人真实项目成果使用。
- 无第三方脚本、字体 CDN 或远程统计请求。

## 防撞车验收

```powershell
Get-ChildItem public -Filter *.js | ForEach-Object { node --check $_.FullName; if ($LASTEXITCODE -ne 0) { throw "Syntax failure" } }
node scripts/verify.mjs
```

也可执行 `npm run check`。自动检查包括资源非空、HTML 错误页、品牌残留、缺失本地资源、数据引用、58 组桌面视图渲染、缓存隔离、深浅主题对比度和部署路由。若主机禁止 Node 创建子进程，脚本会明确提示并改用 Node VM 语法解析；上面的 PowerShell 命令仍可逐个运行 `node --check`。

已保留参考代码的内部全局符号及成员名以避免断开引用。品牌扫描只豁免这些内部标识符；界面、元数据、数据内容和缓存中均使用 NexusFlow / Seele。

详细记录见 [ACCEPTANCE.md](./ACCEPTANCE.md)。
