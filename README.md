# HUNTME
> 基于 SecondMe AI 的任务协作平台

---

## 项目概述

HUNTME 是一个面向**独立创作者**的智能任务协作平台。

**核心理念**
- **冒险者（用户）**：专注任务执行和决策
- **AI 助手（随从）**：负责发布任务、寻找匹配、提供辅助决策
- **协作模式**：AI 推荐候选 → 冒险者审核确认 → 半自动化协作

---

## 平台命名

### 正式名称
- **中文名称**：赏金公会
- **英文名称**：Bounty Hunter Guild

### 用户角色命名

#### 1. 冒险者（任务发布者）- 金主
- **中文名称**：金主
- **英文名称**：Quest Lord
- **代码标识**：`quest_lord`
- **图标**：👑
- **角色定位**：发布任务需求，支付赏金

#### 2. 赏金猎人（接任务者）- 赏金猎人
- **中文名称**：赏金猎人
- **英文名称**：Bounty Hunter
- **代码标识**：`bounty_hunter`
- **图标**：🏹
- **角色定位**：接取任务，完成任务获得赏金

#### 3. AI 随从（AI Assistant）- 随从
- **中文名称**：随从（默认名"艾露猫"）
- **英文名称**：AI Squire
- **代码标识**：`ai_squire`
- **图标**：🤖
- **角色定位**：24/7 智能助手，辅助决策和任务管理

---

## 功能模块命名

### 核心功能区域

#### 1. 赏金看板（任务浏览）
- **命名**：赏金看板 / Task Board
- **代码标识**：`task_board`
- **功能**：浏览所有公开任务
- **参考设计**：GitHub Issues 风格
- **入口**：首页导航"赏金看板"

#### 2. AI 聊天（聊天与推荐）
- **命名**：酒馆 / Tavern
- **代码标识**：`tavern`
- **功能**：实时聊天、历史记录、任务推荐
- **入口**：右下角悬浮窗、点击展开全屏
- **参考**：Discord、微信聊天

#### 3. 智能匹配系统
- **命名**：缘分红娘 / Matchmaker
- **代码标识**：`matchmaker`
- **功能**：基于兴趣标签匹配、双向推荐
- **入口**：任务详情页、"为你推荐"按钮

#### 4. 任务发布系统
- **命名**：任务发布台 / Quest Board
- **代码标识**：`quest_board`
- **功能**：AI 辅助发布任务、表单验证、预算设置
- **入口**：点击"发布任务"快捷按钮

#### 5. 用户中心
- **命名**：小屋 / Lodge
- **代码标识**：`lodge`
- **功能**：个人资料、技能标签展示、任务历史、信用评分
- **入口**：个人中心导航

---

## 技术术语映射

| 中文名称 | 英文名称 | 代码标识 | 图标 |
|----------|----------|----------|------|
| 金主 | Quest Lord | `quest_lord` | 👑 |
| 赏金猎人 | Bounty Hunter | `bounty_hunter` | 🏹 |
| 随从 | AI Squire | `ai_squire` | 🤖 |
| 冒险者 | Adventurer | `adventurer` | ⚔️ |
| 赏金看板 | Task Board | `task_board` | 📋 |
| 酒馆 | Tavern | `tavern` | 🍺 |
| 智能匹配 | Matchmaker | `matchmaker` | 💕 |
| 任务发布台 | Quest Board | `quest_board` | 📝 |
| 小屋 | Lodge | `lodge` | 🏆 |
| 钱袋 | Coin Pouch | `coin_pouch` | 💰 |

---

## 项目结构

```
src/
├── app/              # Next.js App Router
│   ├── api/         # API Routes
│   └── page.tsx     # Pages
├── components/      # React Components
│   ├── auth/       # 认证组件
│   ├── board/      # 看板组件
├── hooks/          # Custom Hooks
├── lib/            # 工具库
└── types/          # TypeScript 类型
```

---

## 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 配置环境变量
创建 `.env` 文件：
```env
# SecondMe OAuth
NEXT_PUBLIC_CLIENT_ID=your_client_id
NEXT_PUBLIC_BASE_URL=https://app.mindos.com/gate/lab
# Database
DATABASE_URL=your_database_url
```

### 3. 初始化数据库
```bash
npm run db:push
npm run db:seed
```

### 4. 启动开发服务器
```bash
npm run dev
```

访问 http://localhost:3000

---

## 开发指南

### 代码规范
- **TypeScript 严格模式**
- **组件命名**：PascalCase
- **文件命名**：kebab-case
- **提交规范**：Conventional Commits

### 设计风格
- **亮色主题**：浅灰紫色背景（#D9D6D0）+ Mistral 橙色强调
- **像素风**：8-bit 字体和图标
- **简洁现代**：清晰功能导向的界面

---

## 许可证

MIT License

---

## 联系方式

- **Issues**: [GitHub Issues](https://github.com/ccc330/HuntMe/issues)
- **文档**: [SecondMe 开发文档](https://develop-docs.second.me/zh/docs)
