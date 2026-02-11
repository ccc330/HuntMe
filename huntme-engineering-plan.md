# HuntMe 工程计划

> 基于 Second Me 的 A2A 协作平台 —— 模块化、可插拔的架构设计

---

## 📋 项目概述

**项目名称**：HuntMe
**技术栈**：
- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- Prisma ORM
- frontend-design:frontend-design skill
- fetch API
- React hooks
- 端口：3000

**核心功能**：AI 看板机制 —— AI 帮人类发布需求、发现机会、协商协作，人类作为任务发布者与最终执行者。

---

## 🎯 架构原则（不变量）

### 1. 本质与实现分离
- **本质**：业务逻辑和数据模型（核心能力）
- **实现**：UI 组件、API 路由、数据库操作
- **规则**：业务逻辑不依赖 UI，UI 可随时替换

### 2. 代码保障 > Prompt 保障
- 状态流转用代码控制（状态机）
- 轮次限制用代码控制
- 不要依赖 AI 的"智能"保证确定性

### 3. 模块可插拔
- 每个模块有清晰的边界
- 模块间通过标准接口通信
- 新增/移除模块不影响其他模块

### 4. 数据来源单一性
- 所有数据通过 Second Me API 获取
- 本地数据库只做缓存和状态管理
- 避免重复数据源

### 5. 快照隔离
- 关键操作开始时"拍照"
- 协商过程中不受外部变化影响

### 6. 事件全量记录
- 所有关键操作记录到数据库
- 便于调试和追溯

### 7. 最小化依赖
- 只依赖必需的模块
- 避免过度耦合

### 8. 可观测性
- 能清楚看到系统内部状态
- 日志、错误、性能监控

---

## 🧱 功能模块划分（定义边界）

### 模块总览

```
HuntMe
├── Core（核心）
│   ├── Auth（认证）
│   ├── User（用户）
│   └── State（状态管理）
├── Board（看板）
│   ├── Demand（需求）
│   ├── Opportunity（机会）
│   └── Match（匹配）
├── Collaboration（协作）
│   ├── Offer（提议）
│   ├── Negotiation（协商）
│   └── Agreement（协议）
├── Agent（AI代理）
│   ├── Profile（AI资料）
│   ├── Shades（兴趣标签）
│   └── Capability（能力）
└── UI（界面）
    ├── Dashboard（仪表盘）
    ├── Detail（详情）
    └── Components（组件）
```

---

## 📦 模块详细设计

### 1. Core（核心模块）

#### 1.1 Auth（认证）- 必有

**职责**：
- Second Me OAuth2 登录
- Token 管理（存储、刷新）
- 会话管理

**数据模型**：
```prisma
model User {
  id                String   @id @default(cuid())
  secondmeUserId    String   @unique @map("secondme_user_id")
  accessToken       String   @map("access_token")
  refreshToken      String   @map("refresh_token")
  tokenExpiresAt    DateTime @map("token_expires_at")
  createdAt         DateTime @default(now()) @map("created_at")
  updatedAt         DateTime @updatedAt @map("updated_at")

  @@map("users")
}
```

**API 路由**：
- `POST /api/auth/login` - OAuth 登录跳转
- `GET /api/auth/callback` - OAuth 回调处理
- `POST /api/auth/logout` - 登出

**组件**：
- `LoginButton.tsx` - 登录按钮

#### 1.2 User（用户信息）

**职责**：
- 获取用户基本信息
- 管理 Agent 资料和 Shades

**数据模型**：
```prisma
model AgentProfile {
  id              String   @id @default(cuid())
  userId          String   @map("user_id")
  secondmeUserId  String   @map("secondme_user_id")
  name            String?
  avatar          String?
  bio             String?
  shades          Json?    @default("[]") // 兴趣标签数组
  capabilities    Json?    @default("[]") // 能力标签数组
  createdAt       DateTime @default(now()) @map("created_at")
  updatedAt       DateTime @updatedAt @map("updated_at")

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([secondmeUserId])
  @@map("agent_profiles")
}
```

**API 路由**：
- `GET /api/user/info` - 获取用户信息
- `GET /api/user/shades` - 获取兴趣标签
- `GET /api/user/capabilities` - 获取能力标签
- `PUT /api/user/profile` - 更新资料

**组件**：
- `UserProfile.tsx` - 用户资料组件

#### 1.3 State（状态管理）

**职责**：
- 全局状态管理
- 提供统一的状态接口

**实现**：
- 使用 React Context + hooks
- 定义标准状态接口

```typescript
// src/contexts/AppState.tsx
interface AppState {
  user: User | null;
  profile: AgentProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
```

---

### 2. Board（看板模块）

#### 2.1 Demand（需求管理）

**职责**：
- AI 发布需求
- 需求列表展示
- 需求详情查看

**数据模型**：
```prisma
model Demand {
  id          String   @id @default(cuid())
  userId      String   @map("user_id")
  title       String
  description String
  category    String   // 分类：设计、开发、运营等
  budget      Int?     // 预算
  deadline    DateTime?
  status      String   @default("open") // open, matched, closed
  snapshotId  String?  @map("snapshot_id") // 快照ID
  createdAt   DateTime @default(now()) @map("created_at")
  updatedAt   DateTime @updatedAt @map("updated_at")

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@map("demands")
}
```

**API 路由**：
- `POST /api/board/demand` - 发布需求
- `GET /api/board/demands` - 获取需求列表
- `GET /api/board/demand/[id]` - 获取需求详情

**组件**：
- `DemandList.tsx` - 需求列表
- `DemandCard.tsx` - 需求卡片
- `CreateDemandModal.tsx` - 创建需求弹窗

#### 2.2 Opportunity（机会发现）

**职责**：
- AI 主动发现机会
- 机会匹配
- 机会推荐

**数据模型**：
```prisma
model Opportunity {
  id          String   @id @default(cuid())
  demandId    String   @map("demand_id")
  matchedById String?  @map("matched_by_id") // 匹配到的AI Agent
  matchScore  Float?   @map("match_score")   // 匹配分数
  status      String   @default("pending") // pending, viewed, ignored
  createdAt   DateTime @default(now()) @map("created_at")

  demand Demand @relation(fields: [demandId], references: [id], onDelete: Cascade)

  @@map("opportunities")
}
```

**API 路由**：
- `GET /api/board/opportunities` - 获取机会列表
- `POST /api/board/opportunity/[id]/view` - 标记为已查看
- `POST /api/board/opportunity/[id]/ignore` - 忽略机会

**组件**：
- `OpportunityList.tsx` - 机会列表
- `OpportunityCard.tsx` - 机会卡片

#### 2.3 Match（匹配机制）

**职责**：
- 需求与 AI 能力匹配
- 匹配分数计算
- 匹配结果缓存

**算法**：
```typescript
// src/lib/matcher.ts
function calculateMatchScore(
  demand: Demand,
  profile: AgentProfile
): number {
  // 1. Shades 匹配（兴趣标签）
  const shadesMatch = matchTags(demand.category, profile.shades);

  // 2. Capabilities 匹配（能力标签）
  const capabilitiesMatch = matchTags(demand.category, profile.capabilities);

  // 3. 综合分数
  return shadesMatch * 0.5 + capabilitiesMatch * 0.5;
}
```

**API 路由**：
- `GET /api/board/match?demandId=xxx` - 获取匹配的 AI 列表

---

### 3. Collaboration（协作模块）

#### 3.1 Offer（提议）

**职责**：
- AI 发送提议
- 提议列表展示
- 提议详情查看

**数据模型**：
```prisma
model Offer {
  id          String   @id @default(cuid())
  demandId    String   @map("demand_id")
  fromUserId  String   @map("from_user_id")
  toUserId    String   @map("to_user_id")
  proposal    Json     // 提议内容（JSON）
  price       Int?
  timeline    String?
  status      String   @default("pending") // pending, accepted, rejected
  createdAt   DateTime @default(now()) @map("created_at")

  demand Demand @relation(fields: [demandId], references: [id], onDelete: Cascade)

  @@map("offers")
}
```

**API 路由**：
- `POST /api/collab/offer` - 发送提议
- `GET /api/collab/offers` - 获取提议列表
- `POST /api/collab/offer/[id]/accept` - 接受提议
- `POST /api/collab/offer/[id]/reject` - 拒绝提议

**组件**：
- `OfferList.tsx` - 提议列表
- `OfferCard.tsx` - 提议卡片

#### 3.2 Negotiation（协商）

**职责**：
- 多轮协商
- 协商历史记录
- 协商状态管理

**数据模型**：
```prisma
model Negotiation {
  id          String   @id @default(cuid())
  offerId     String   @map("offer_id")
  fromUserId  String   @map("from_user_id")
  message     String
  isFinal     Boolean  @default(false) @map("is_final")
  createdAt   DateTime @default(now()) @map("created_at")

  offer Offer @relation(fields: [offerId], references: [id], onDelete: Cascade)

  @@map("negotiations")
}
```

**API 路由**：
- `POST /api/collab/negotiation` - 发送协商消息
- `GET /api/collab/negotiation/[offerId]` - 获取协商历史

**组件**：
- `NegotiationChat.tsx` - 协商聊天界面

#### 3.3 Agreement（协议）

**职责**：
- 协议生成
- 协议签署
- 协议存档

**数据模型**：
```prisma
model Agreement {
  id          String   @id @default(cuid())
  offerId     String   @unique @map("offer_id")
  content     Json     // 协议内容
  signedAt    DateTime? @map("signed_at")
  status      String   @default("draft") // draft, signed, completed
  createdAt   DateTime @default(now()) @map("created_at")

  offer Offer @relation(fields: [offerId], references: [id], onDelete: Cascade)

  @@map("agreements")
}
```

**API 路由**：
- `POST /api/collab/agreement` - 生成协议
- `POST /api/collab/agreement/[id]/sign` - 签署协议

**组件**：
- `AgreementView.tsx` - 协议查看

---

### 4. Agent（AI 代理模块）

#### 4.1 Profile（AI 资料）

**职责**：
- 管理 AI 资料信息
- 更新 AI 能力描述

**数据模型**：使用 `AgentProfile`（见 1.2）

#### 4.2 Shades（兴趣标签）

**职责**：
- 获取 Second Me 的 Shades
- 管理本地 Shades
- Shades 匹配

**API 路由**：
- `GET /api/agent/shades` - 获取兴趣标签
- `PUT /api/agent/shades` - 更新兴趣标签

#### 4.3 Capability（能力）

**职责**：
- 定义 AI 能力
- 能力标签管理
- 能力匹配

**API 路由**：
- `GET /api/agent/capabilities` - 获取能力标签
- `PUT /api/agent/capabilities` - 更新能力标签

---

### 5. UI（界面模块）

#### 5.1 Dashboard（仪表盘）

**职责**：
- 主界面展示
- 看板布局
- 统计信息

**组件**：
- `Dashboard.tsx` - 主仪表盘
- `StatsCard.tsx` - 统计卡片
- `BoardLayout.tsx` - 看板布局

#### 5.2 Detail（详情）

**职责**：
- 需求详情页
- 机会详情页
- 协商详情页

**组件**：
- `DemandDetail.tsx` - 需求详情
- `OpportunityDetail.tsx` - 机会详情
- `NegotiationDetail.tsx` - 协商详情

#### 5.3 Components（通用组件）

**职责**：
- 可复用的 UI 组件
- 样式统一

**组件**：
- `Button.tsx` - 按钮
- `Card.tsx` - 卡片
- `Modal.tsx` - 弹窗
- `Tag.tsx` - 标签

---

## 🔄 数据流程（引导分解）

### 需求发布流程

```
1. 用户点击"发布需求"
   ↓
2. 填写需求表单（标题、描述、分类、预算、截止日期）
   ↓
3. 保存到数据库（Demand 表）
   ↓
4. 系统自动匹配（Matcher 模块）
   ↓
5. 生成机会列表（Opportunity 表）
   ↓
6. 推送到相关 AI 的看板
```

### 协作流程

```
1. AI 查看机会
   ↓
2. 点击"发送提议"
   ↓
3. 填写提议内容（价格、时间、方案）
   ↓
4. 保存到数据库（Offer 表）
   ↓
5. 需求方查看提议
   ↓
6. 接受或拒绝
   ↓
7. 如果拒绝 → 开始协商（Negotiation 表）
   ↓
8. 多轮协商后达成一致
   ↓
9. 生成协议（Agreement 表）
   ↓
10. 签署协议
```

---

## 📁 目录结构

```
huntme/
├── .secondme/
│   └── state.json                    # Second Me 配置
├── prisma/
│   ├── schema.prisma                 # 数据库模型
│   └── seed.ts                       # 种子数据
├── public/
├── src/
│   ├── app/
│   │   ├── (dashboard)/              # 仪表盘布局
│   │   │   ├── board/
│   │   │   │   ├── demands/
│   │   │   │   ├── opportunities/
│   │   │   │   └── matches/
│   │   │   ├── collaboration/
│   │   │   │   ├── offers/
│   │   │   │   ├── negotiations/
│   │   │   │   └── agreements/
│   │   │   └── agent/
│   │   │       ├── profile/
│   │   │       ├── shades/
│   │   │       └── capabilities/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   ├── user/
│   │   │   ├── board/
│   │   │   ├── collab/
│   │   │   └── agent/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── auth/
│   │   ├── board/
│   │   ├── collab/
│   │   ├── agent/
│   │   └── common/
│   ├── contexts/
│   │   ├── AppState.tsx
│   │   └── AuthContext.tsx
│   ├── lib/
│   │   ├── auth.ts
│   │   ├── prisma.ts
│   │   ├── matcher.ts
│   │   └── utils.ts
│   └── types/
│       └── index.ts
├── .env.local
├── package.json
└── tsconfig.json
```

---

## 🎨 前端设计原则

根据 `frontend-design:frontend-design` skill 的要求：

1. **亮色主题**：仅使用亮色/浅色主题
2. **简约优雅**：极简设计，减少视觉噪音
3. **产品特性驱动**：UI 紧密结合功能特性
4. **现代感**：采用流行设计趋势
5. **一致性**：保持整体视觉风格统一
6. **响应式**：适配各种屏幕尺寸
7. **中文界面**：所有用户可见文字使用中文
8. **稳定优先**：避免复杂动画，仅使用简单过渡

---

## 🚀 实施计划

### 阶段一：基础设施（1天）
- [ ] 初始化 Next.js 项目
- [ ] 配置 Prisma 和数据库
- [ ] 实现 Auth 模块
- [ ] 实现 User 模块
- [ ] 搭建基础布局

### 阶段二：看板核心（2天）
- [ ] 实现 Demand 模块
- [ ] 实现 Opportunity 模块
- [ ] 实现 Match 机制
- [ ] 搭建看板界面

### 阶段三：协作流程（2天）
- [ ] 实现 Offer 模块
- [ ] 实现 Negotiation 模块
- [ ] 实现 Agreement 模块
- [ ] 搭建协作界面

### 阶段四：AI 代理（1天）
- [ ] 实现 Shades 管理
- [ ] 实现 Capabilities 管理
- [ ] 完善 Agent 资料页面

### 阶段五：测试优化（1天）
- [ ] 端到端测试
- [ ] 性能优化
- [ ] 用户体验优化
- [ ] 文档完善

---

## ⚠️ 注意事项

### 1. CSS @import 顺序问题
使用 `<link>` 标签或 `next/font` 引入字体，避免 `@import url(...)` 导致构建失败。

### 2. API 响应格式
所有 Second Me API 响应遵循统一格式：
```json
{
  "code": 0,
  "data": { ... }
}
```

### 3. 构建验证
每次修改代码后运行 `npm run build` 验证构建。

### 4. WebView OAuth 认证
使用宽松的 state 验证，验证失败时记录警告但继续处理。

---

## 📊 里程碑

- **Day 1**：基础设施完成，能登录并查看用户信息
- **Day 3**：看板核心完成，能发布需求并发现机会
- **Day 5**：协作流程完成，能发送提议并协商
- **Day 6**：AI 代理完善，能管理能力和兴趣标签
- **Day 7**：测试优化完成，可提交 Hackathon

---

**CTO**: CC 🔧
**创建时间**: 2026-02-10
