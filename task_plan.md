# Task Plan: HuntMe 产品重构 - AI数字分身职业平台

## Goal

构建一个基于 SecondMe AI 数字分身的自由职业平台，首页为任务看板（类似论坛），包含专业领域分类、热门任务榜单、AI助手悬浮窗（像素风卡通小人），实现智能任务匹配和透明公平的交易机制。

**核心比喻**：骑士（人类）+ 随从（AI分身），24/7在线协作。

---

## Phases

### 阶段一：首页任务看板系统（第一周）✅ 已完成

- [x] 1.1 数据库扩展 - 添加任务类目和热度字段
- [x] 1.2 创建类目定义文件 `src/types/index.ts` (TaskCategory, CATEGORY_CONFIG)
- [ ] 1.3 实现热度计算算法 `src/lib/hotScore.ts` (后续实现)
- [x] 1.4 创建任务看板组件（TaskBoard, CategoryFilter, TaskCard, InfiniteScroll）
- [x] 1.5 实现 AI 助手占位符组件（AIAssistantPlaceholder - 像素风头像）
- [x] 1.6 创建任务列表 API `/api/board/public/route.ts` (公开API)
- [x] 1.7 重构首页 `src/app/page.tsx` 为看板布局
- [x] 1.8 更新全局样式 `src/app/globals.css` (Modern Tech-Retro 亮色主题)
- [x] 1.9 创建无限滚动 Hook `src/hooks/useInfiniteScroll.ts`
- [x] 1.10 修复构建错误 (类型不匹配、重复属性)
- [x] 1.11 创建数据库 seed 脚本并填充假数据（36条任务，每个分类7-8条）
- [x] 1.12 启动开发服务器并验证功能（API 测试通过）

### 阶段二：AI 助手悬浮窗（第二周）✅ 已完成

- [x] 2.1 创建像素风头像组件 `AgentAvatar.tsx`
- [x] 2.2 实现聊天悬浮窗组件 `AgentChatWindow.tsx`
- [x] 2.3 添加快捷操作按钮组件 `QuickActions.tsx`
- [x] 2.4 集成 Zustand 状态管理聊天状态
- [x] 2.5 实现基础推荐算法 `src/lib/ai-recommendation.ts`
- [x] 2.6 创建 AI 推荐 API `/api/agent/recommendations/route.ts`
- [x] 2.7 测试 AI 助手基础功能

### 阶段三：智能匹配系统（第三周）

- [ ] 3.1 实现匹配引擎 `src/lib/matching-engine.ts`
- [ ] 3.2 创建匹配触发 API `/api/matching/trigger/route.ts`
- [ ] 3.3 实现实时推送 SSE `/api/notifications/stream/route.ts`
- [ ] 3.4 实现AI主动推荐逻辑
- [ ] 3.5 前端集成 SSE 连接
- [ ] 3.6 测试智能匹配和实时推送

### 阶段四：完善现有功能（第四周）

- [ ] 4.1 增强 DemandForm - AI辅助发布任务
- [ ] 4.2 添加信用体系数据模型（Reputation, Review）
- [ ] 4.3 实现信用分数计算逻辑
- [ ] 4.4 重构 Dashboard 页面
- [ ] 4.5 完善用户资料展示
- [ ] 4.6 测试信用体系和Dashboard

### 阶段五：技术优化和测试（第五周）

- [ ] 5.1 性能优化 - 添加 Redis 缓存
- [ ] 5.2 数据库优化 - 复合索引
- [ ] 5.3 前端优化 - React Query + 虚拟滚动
- [ ] 5.4 单元测试 - 匹配算法和热度计算
- [ ] 5.5 集成测试 - API端点测试
- [ ] 5.6 E2E测试 - 完整流程测试
- [ ] 5.7 性能测试和优化

---

## Key Questions

### 1. 首页布局设计

- 是否需要侧边栏导航？
- 每个类目显示多少任务卡片？
- 热门榜单是否需要可折叠？

### 2. AI助手交互

- 聊天窗口的默认状态（展开/收起）？
- 快捷操作按钮的优先级？
- 任务推荐卡片的展示形式？

### 3. 匹配算法

- 匹配分数的权重分配？
- 是否需要机器学习优化？
- 匹配结果的缓存策略？

### 4. 实时推送

- SSE 的重连机制？
- 离线消息的处理？
- 推送频率限制？

---

## Decisions Made

### 产品定位

- **决定**：从"骑士与随从 A2A 协作平台"重新定义为"AI数字分身职业平台"
- **理由**：用户实际需求是自由职业任务匹配，AI作为24/7助手辅助

### 首页设计

- **决定**：采用任务看板（类似论坛）+ 专业领域分类 + 热门榜单
- **理由**：符合用户"类似论坛"的需求，便于快速浏览和发现任务

### AI助手位置

- **决定**：固定在右下角，像素风卡通小人
- **理由**：不干扰主要内容，同时保持可见性和可访问性

### 技术栈保持

- **决定**：继续使用 Next.js 14+ + Prisma + Supabase
- **理由**：现有架构良好，已实现OAuth认证和基础模型

---

## Errors Encountered

### OAuth 端点错误（已解决）

- **错误**：404 Not Found - Key: oauth/authorize does not exist
- **解决**：
  1. 授权URL从 `/oauth/authorize` 改为 `/oauth/?`
  2. Token端点从 `/api/oauth/token` 改为 `/api/oauth/token/code`
  3. 请求格式从JSON改为 `application/x-www-form-urlencoded`

### 数据库连接超时（已解决）

- **错误**：`prisma db push` 卡住不动
- **解决**：配置双URL系统（DATABASE_URL + DIRECT_URL）

### LoginButton 导航错误（已解决）

- **错误**：TypeError: Failed to fetch
- **解决**：使用 `window.location.href` 代替 `router.push()`

### Next.js 15 async cookies（已解决）

- **错误**：Property 'get' does not exist on Promise
- **解决**：所有 `cookies().get()` 改为 `(await cookies()).get()`

### React Client Manifest 错误（已解决）

- **错误**：Could not find module "TaskBoard" in React Client Manifest
- **解决**：清理 `.next` 缓存目录，重新启动开发服务器

### 登录按钮添加（已完成）

- **需求**：在任务看板右上角添加登录按钮
- **实现**：在 TaskBoard header 导入并渲染 LoginButton 组件

---

## Status

**Currently in Phase 2.7** ✅ 已完成

阶段一完成：
1. ✅ 修改 `prisma/schema.prisma` 添加热度字段
   - Demand 添加 viewCount, applicantCount, hotScore
   - 添加复合索引优化查询
2. ✅ 运行 `npx prisma db push` 更新数据库
3. ✅ 创建类型定义 (TaskCategory, TaskListResponse, CATEGORY_CONFIG)
4. ✅ 创建所有 UI 组件 (TaskBoard, TaskCard, CategoryFilter, InfiniteScroll, AIAssistantPlaceholder)
5. ✅ 创建无限滚动 Hook (useInfiniteScroll)
6. ✅ 创建公开 API 端点 (`/api/board/public`)
7. ✅ 更新首页使用 TaskBoard
8. ✅ 更新全局样式 (Modern Tech-Retro 亮色主题)
9. ✅ 构建成功，修复所有 TypeScript 错误
10. ✅ 数据库已填充 36 条假数据（每个分类 7-8 条）
11. ✅ API 测试通过，返回正确的任务数据

阶段二完成：
1. ✅ 创建像素风头像组件 `AgentAvatar.tsx`
2. ✅ 创建 Zustand 状态管理 `agentStore.ts`
3. ✅ 创建快捷操作组件 `QuickActions.tsx`
4. ✅ 创建聊天窗口组件 `AgentChatWindow.tsx`
5. ✅ 创建触发按钮组件 `AIAssistantButton.tsx`
6. ✅ 创建容器组件 `AIAssistantContainer.tsx`
7. ✅ 实现基础推荐算法 `src/lib/ai-recommendation.ts`
8. ✅ 创建推荐 API 端点 `/api/agent/recommendations/route.ts`
9. ✅ 集成到 TaskBoard（替换 AIAssistantPlaceholder）
10. ✅ 修复类型问题（Demand 和 AgentProfile 的 null 类型）
11. ✅ 构建成功

**完成度**: 阶段一 100%，阶段二 100%
**预计完成时间**: 5周
**当前阻塞**: 无
**下一步**: 继续阶段三（智能匹配系统）

---

## Files to Modify

### 阶段一核心文件

- `prisma/schema.prisma` - 数据库模型扩展
- `src/lib/categories.ts` - 类目定义（新增）
- `src/lib/hotScore.ts` - 热度计算（新增）
- `src/app/page.tsx` - 首页重构
- `src/app/api/board/tasks/route.ts` - 任务列表API（新增）

### 组件文件

- `src/components/board/TaskBoard.tsx`（新增）
- `src/components/board/CategorySection.tsx`（新增）
- `src/components/board/TaskCard.tsx`（新增）
- `src/components/board/TopTasksList.tsx`（新增）

---

## Reference

- **工程计划文档**: `huntme-engineering-plan.md`
- **SecondMe 文档**: `.secondme/state.json`
- **设计风格**: Modern Tech-Retro（Mistral橙色 + 像素风）
- **API 响应格式**: `{ code: 0, data: {...} }`
