# HUNTME 赏金公会

> 基于 SecondMe AI 的智能赏金协作平台 - 连接金主与赏金猎人的去中心化任务市场

---

## 🎯 项目概述

**HUNTME** 是一个面向自由职业者和任务发布者的智能协作平台，采用赏金公会主题，将传统任务市场重新包装为引人入胜的悬赏狩猎体验。

### 核心理念

- **👑 金主（Quest Lord）**：发布悬赏，寻找合适的赏金猎人
- **🏹 赏金猎人（Bounty Hunter）**：接取悬赏，完成任务获得赏金
- **🤖 AI 随从（AI Squire）**：24/7 智能助手，辅助决策和任务管理
- **💕 智能匹配**：基于兴趣标签和能力的双向推荐系统

---

## 🎨 设计系统

### 配色方案（橙红色系）

```css
/* 品牌色 */
--brand-primary: #F29422    /* 橙红色 - 主品牌色 */
--brand-secondary: #F26B1D  /* 深橙色 - 次要强调色 */
--brand-tertiary: #F2561D   /* 橙红色 - 第三级强调色 */
--brand-error: #F22F1D      /* 红橙色 - 错误状态 */

/* 文字色 */
--fg-primary: #260404       /* 深紫黑 - 主文字色 */
--fg-secondary: #5a5050     /* 中灰 - 辅助文字色 */
--fg-tertiary: #8a8080      /* 浅灰 - 次要文字色 */

/* 背景色 */
--bg-primary: #FFFFFF       /* 白色 - 主内容背景 */
--bg-secondary: #d9d6d0     /* 浅灰紫 - 次要背景色 */
--bg-dark: #260404          /* 深紫黑 - 深色主题背景 */
--bg-dark-card: #2D2D2D     /* 深色卡片背景 */

/* 边框色 */
--border: #5a5050           /* 深灰 - 边框色 */
--border-dark: #5a5050      /* 深色主题边框 */
```

### 排版规范

- **标题字体**：等宽字体（Courier New, Space Mono）
- **字间距**：0.05em
- **文本转换**：品牌元素使用大写（HUNTME）
- **数字变体**：使用 tabular-nums 实现像素级对齐

### 布局系统

- **栅格**：12 列布局
- **间距**：8px 基础单位（0.5rem）
- **边框**：1px 实线
- **圆角**：0px 或 2px（最小化）
- **动画**：0.2s ease-out 过渡效果

---

## 🏗️ 功能模块

### ✅ 已实现功能

#### 1. 赏金看板（Task Board）

- **功能**：浏览所有公开悬赏
- **特性**：

  - 分类筛选（设计、开发、营销、写作、其他）
  - 无限滚动加载
  - 实时热度统计（浏览量、申请数）
  - 悬赏卡片展示

- **路由**：`/`
- **组件**：`TaskBoard`, `TaskCard`, `CategoryFilter`, `InfiniteScroll`

#### 2. OAuth 认证系统

- **功能**：SecondMe OAuth2 集成
- **权限范围**：

  - `user.info` - 用户基础信息
  - `user.info.shades` - 用户兴趣标签
  - `user.info.softmemory` - 用户软记忆
  - `chat` - 聊天功能
  - `note.add` - 添加笔记

- **组件**：`LoginButton`, 认证流程

#### 3. 用户仪表板（Dashboard）

- **功能**：个人信息管理和功能导航
- **特性**：

  - 随从资料展示
  - 兴趣标签（Shades）显示
  - 能力标签（Capabilities）显示
  - 功能模块导航（我的需求、匹配机会、提议与协商）

- **路由**：`/dashboard`

### 🚧 规划中功能

#### 4. 酒馆（Tavern）

- **功能**：AI 聊天与推荐
- **特性**：实时聊天、历史记录、智能任务推荐

#### 5. 智能匹配系统（Matchmaker）

- **功能**：基于兴趣标签的双向匹配
- **特性**：匹配度评分、推荐算法

#### 6. 悬赏发布台（Quest Board）

- **功能**：AI 辅助发布悬赏
- **特性**：表单验证、预算设置、智能描述生成

---

## 👥 用户角色

| 角色 | 中文名称 | 英文名称 | 代码标识 | 图标 | 定位 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 金主 | 金主 | Quest Lord | `quest_lord` | 👑 | 发布悬赏，支付赏金 |
| 赏金猎人 | 赏金猎人 | Bounty Hunter | `bounty_hunter` | 🏹 | 接取悬赏，完成任务 |
| AI 随从 | 随从（艾露猫） | AI Squire | `ai_squire` | 🤖 | 24/7 智能助手 |

---

## 🛠️ 技术栈

### 核心框架

- **Next.js** 15.1.3 - React 框架
- **React** 19.0.0 - UI 库
- **TypeScript** 5 - 类型安全

### 样式与设计

- **Tailwind CSS** 3.4.1 - 原子化 CSS
- **CSS Variables** - 主题系统

### 数据库

- **Prisma** 6.1.0 - ORM
- **PostgreSQL** - 数据库（建议）

### 认证与集成

- **SecondMe API** - OAuth2 认证
- **Next.js API Routes** - 后端接口

---

## 📁 项目结构

```text
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   ├── auth/          # OAuth 认证
│   │   ├── board/         # 赏金看板 API
│   │   ├── user/          # 用户信息 API
│   │   ├── chat/          # 聊天功能 API
│   │   └── note/          # 笔记功能 API
│   ├── dashboard/         # 仪表板页面
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   └── page.tsx           # 首页（赏金看板）
│
├── components/            # React 组件
│   ├── auth/              # 认证组件
│   │   └── LoginButton.tsx
│   └── board/             # 看板组件
│       ├── TaskBoard.tsx      # 主容器
│       ├── TaskCard.tsx       # 悬赏卡片
│       ├── CategoryFilter.tsx # 分类筛选
│       ├── InfiniteScroll.tsx # 无限滚动
│       └── AIAssistantPlaceholder.tsx
│
├── hooks/                 # 自定义 Hooks
│   ├── useInfiniteScroll.ts  # 无限滚动逻辑
│   └── useTaskBoard.ts       # 看板状态管理
│
├── lib/                   # 工具库
│   ├── auth.ts            # OAuth 认证逻辑
│   ├── prisma.ts          # Prisma 客户端
│   └── utils.ts           # 通用工具函数
│
└── types/                 # TypeScript 类型
    └── index.ts           # 类型定义
```

---

## 🚀 快速开始

### 前置要求

- Node.js 18+
- PostgreSQL 数据库（或使用 Prisma 支持的其他数据库）
- SecondMe 应用（获取 Client ID）

### 1. 克隆项目

```bash
git clone https://github.com/ccc330/HuntMe.git
cd HuntMe
```

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

创建 `.env` 文件：

```env
# SecondMe OAuth
NEXT_PUBLIC_CLIENT_ID=your_client_id_here
NEXT_PUBLIC_BASE_URL=https://app.mindos.com/gate/lab

# SecondMe OAuth 密钥（服务端）
SECONDME_CLIENT_SECRET=your_client_secret_here
SECONDME_REDIRECT_URI=http://localhost:3000/api/auth/callback

# 数据库
DATABASE_URL="postgresql://user:password@localhost:5432/huntme?schema=public"

# 应用密钥（可选）
NEXTAUTH_SECRET=your_nextauth_secret_here
```

### 4. 初始化数据库

```bash
# 生成 Prisma Client
npm run db:generate

# 推送数据库 schema
npm run db:push

# （可选）填充示例数据
npm run db:seed
```

### 5. 启动开发服务器

```bash
npm run dev
```

访问：<http://localhost:3000>

---

## 📖 开发指南

### 代码规范

- **TypeScript 严格模式**：所有代码必须通过类型检查
- **组件命名**：使用 PascalCase（如 `TaskBoard`）
- **文件命名**：组件使用 PascalCase，工具使用 kebab-case
- **提交规范**：遵循 Conventional Commits

### UI 术语规范

- **"悬赏"** - 而非"任务"或"需求"（用户可见文本）
- **"赏金看板"** - 而非"任务看板"
- **"发布悬赏"** - 而非"发布任务"
- **"接取悬赏"** - 而非"接受任务"

### 组件开发最佳实践

```typescript
'use client'; // 客户端组件

import { memo } from 'react';
import { YourType } from '@/types';

// 使用 React.memo 优化性能
export const YourComponent = memo<YourComponentProps>(function YourComponent({ prop }) {
  // 组件逻辑

  return (
    <div className="card-retro p-6 hover-lift">
      {/* 使用 CSS 变量而非硬编码颜色 */}
      <h2 className="text-[var(--brand-primary)]">标题</h2>
    </div>
  );
});
```

### 添加新类型定义

所有类型定义应添加到 `src/types/index.ts`：

```typescript
// 新增接口
export interface YourNewType {
  id: string;
  name: string;
  // ...
}

// 类型别名（向后兼容）
export type LegacyName = YourNewType;
```

---

## 📚 API 文档

### 公开端点

#### 获取公开悬赏列表

```http
GET /api/board/public?category={category}&cursor={cursor}
```

**响应**：

```json
{
  "code": 0,
  "data": {
    "items": [
      {
        "id": "string",
        "title": "string",
        "description": "string",
        "category": "design",
        "budget": 1000,
        "deadline": "2024-12-31",
        "status": "open",
        "viewCount": 100,
        "applicantCount": 5,
        "hotScore": 115
      }
    ],
    "hasMore": true,
    "nextCursor": "cursor_string"
  }
}
```

### 认证端点

#### OAuth 登录

```http
GET /api/auth/login
```

#### OAuth 回调

```http
GET /api/auth/callback?code={code}&state={state}
```

---

## 🧪 测试

```bash
# TypeScript 类型检查
npx tsc --noEmit

# 运行测试（待实现）
npm run test

# E2E 测试（待实现）
npm run test:e2e
```

---

## 📋 待办事项

### 短期目标

- [ ] 实现酒馆（AI 聊天）功能
- [ ] 实现悬赏发布功能
- [ ] 添加悬赏详情页
- [ ] 实现智能匹配系统
- [ ] 添加用户个人资料编辑

### 中期目标

- [ ] 实现实时通知系统
- [ ] 添加协作工作台
- [ ] 实现支付集成
- [ ] 添加评价系统

### 长期目标

- [ ] 移动端适配优化
- [ ] 性能优化（虚拟滚动）
- [ ] 国际化支持
- [ ] PWA 支持

---

## 🤝 贡献指南

1. Fork 本仓库
2. 创建功能分支：`git checkout -b feat/your-feature`
3. 提交变更：`git commit -m 'feat: add some feature'`
4. 推送到分支：`git push origin feat/your-feature`
5. 提交 Pull Request

### Commit Message 规范

```text
<type>: <subject>

[optional body]

[optional footer]
```

**类型**：

- `feat` - 新功能
- `fix` - 修复 bug
- `docs` - 文档更新
- `style` - 代码格式调整
- `refactor` - 重构
- `test` - 测试相关
- `chore` - 构建/工具相关

---

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE)

---

## 🔗 相关链接

- **SecondMe 开发文档**：<https://develop-docs.second.me/zh/docs>
- **项目规划文档**：[docs/huntme-prd-cn.md](docs/huntme-prd-cn.md)
- **命名规范**：[docs/platform-naming-standards.md](docs/platform-naming-standards.md)
- **GitHub Issues**：<https://github.com/ccc330/HuntMe/issues>

---

## 💬 联系方式

如有问题或建议，欢迎：

- 提交 [GitHub Issue](<https://github.com/ccc330/HuntMe/issues>)
- 加入讨论区（待开通）

---

## ⭐ Star 支持

如果这个项目对你有帮助，请给个 Star

Made with ❤️ by CumuLab
