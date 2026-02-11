# HuntMe 任务看板实施计划

## 项目背景
- **平台**: HuntMe - 基于 SecondMe AI 的自由职业平台
- **技术栈**: Next.js 15.1.3 + React 19 + TypeScript + Tailwind CSS
- **设计风格**: 现代科技复古风格 (Mistral.ai 灵感 + 赏金猎人公会主题)
- **当前状态**: 基础项目结构已存在，board 目录为空

## 设计系统规范

### 配色方案
```css
--brand-primary: #F29422     /* 橙红色 - 主品牌色（标题、按钮、激活边框）*/
--brand-secondary: #F26B1D   /* 深橙色 - 次要强调色（悬停状态）*/
--brand-tertiary: #F2561D    /* 橙红色 - 第三级强调色（焦点状态）*/
--brand-error: #F22F1D        /* 红橙色 - 错误状态 */
--text-primary: #260404         /* 深紫黑 - 主文字色 */
--bg-secondary: #d9d6d0        /* 浅灰紫 - 次要背景色 */
--text-secondary: #8a8080       /* 中灰 - 辅助文字色（统计信息、状态提示）*/
--border: #5a5050               /* 深灰 - 边框色 */
--bg-primary: #FFFFFF            /* 白色 - 主内容背景（保持高可读性）*/
```

### 排版规范
- **标题字体**: 等宽字体 (Courier New, Space Mono)
- **字间距**: 0.05em
- **文本转换**: 品牌元素使用大写 (HUNTME)
- **主要语言**: 简体中文
- **数字变体**: 使用 tabular-nums 实现像素级对齐

### 布局系统
- **栅格**: 12 列布局
- **间距**: 8px 基础单位 (0.5rem)
- **边框**: 1px 实线
- **阴影**: 无（扁平化设计）
- **圆角**: 0px 或 2px（最小化）

### 动画效果
- **过渡**: 0.2s ease-out
- **悬停效果**: translateY(-2px) + 边框高亮
- **淡入**: 0.3s ease-in

## 实施阶段

### 阶段 1: 设计系统基础
**状态**: 待开始
**优先级**: 关键

1. **更新全局样式** (`src/app/globals.css`)
   - 添加完整的 CSS 变量
   - 定义动画关键帧（脉冲、旋转、微光）
   - 添加像素艺术工具类
   - 实现自定义滚动条样式

2. **扩展 Tailwind 配置** (`tailwind.config.ts`)
   - 添加自定义配色方案
   - 定义字体系列（等宽、像素）
   - 添加间距比例
   - 配置动画工具

3. **创建基础工具** (`src/lib/utils.ts`)
   - 添加 cn() 函数用于类名合并
   - 添加格式化工具（日期、货币）
   - 添加验证辅助函数

### 阶段 2: 类型定义
**状态**: 待开始
**优先级**: 高

**更新** `src/types/index.ts`:
```typescript
// 任务看板类型
export interface TaskCategory {
  id: string;
  name: string;
  color: string;
  icon?: string;
}

export interface TaskStatistics {
  views: number;
  applications: number;
  matchScore?: number;
}

export interface TaskWithStats extends Demand {
  statistics?: TaskStatistics;
  categoryColor?: string;
}

export interface InfiniteScrollState<T> {
  items: T[];
  hasMore: boolean;
  isLoading: boolean;
  error: string | null;
  page: number;
}
```

### 阶段 3: 自定义 Hooks
**状态**: 待开始
**优先级**: 高

**创建** `src/hooks/useInfiniteScroll.ts`:
- 实现 Intersection Observer API
- 处理加载状态
- 错误恢复
- 性能优化（节流/防抖）
- 内存清理

**创建** `src/hooks/useTaskBoard.ts`:
- 分类筛选逻辑
- 任务排序/优先级
- Mock 数据生成（用于开发）
- 真实 API 集成 hook

### 阶段 4: 看板组件
**状态**: 待开始
**优先级**: 高

#### 4.1 TaskCard (`src/components/board/TaskCard.tsx`)
- **Props**: demand, onClick, showStats
- **功能特性**:
  - 颜色编码的分类徽章
  - 橙色标题带悬停状态
  - 2 行截断描述
  - 预算 + 截止日期显示
  - 浏览/申请计数
  - 悬停：边框高亮 + translateY(-2px)
- **优化**: React.memo 配合自定义比较
- **无障碍访问**: ARIA 标签，键盘导航

#### 4.2 CategoryFilter (`src/components/board/CategoryFilter.tsx`)
- **Props**: categories, selectedCategory, onSelect
- **功能特性**:
  - 标签式按钮布局
  - 选中状态：橙色边框
  - 悬停：背景色变化
  - 可水平滚动（移动端）
- **无障碍访问**: role="tablist", aria-pressed

#### 4.3 InfiniteScroll (`src/components/board/InfiniteScroll.tsx`)
- **Props**: hasMore, isLoading, error, onLoadMore, children
- **功能特性**:
  - 加载动画
  - 错误状态带重试按钮
  - 列表结束提示
  - Observer 目标引用绑定
- **无障碍访问**: aria-busy, live region

#### 4.4 AIAssistantPlaceholder (`src/components/board/AIAssistantPlaceholder.tsx`)
- **Props**: 无
- **功能特性**:
  - 8 位像素艺术 SVG 头像
  - 固定位置（右下角）
  - "即将推出"提示
  - cursor: not-allowed
  - 脉冲动画

### 阶段 5: 主看板组件
**状态**: 待开始
**优先级**: 高

**创建** `src/components/board/TaskBoard.tsx`:
```typescript
// 结构
<header className="fixed-header">
  <Logo />
  <Navigation />
</header>

<aside className="category-sidebar">
  <CategoryFilter />
</aside>

<main className="task-grid">
  <TaskList>
    <TaskCard />
    <TaskCard />
    ...
  </TaskList>
  <InfiniteScroll />
</main>

<AIAssistantPlaceholder />
```

**功能特性**:
- 响应式栅格（桌面 3 列，平板 2 列，移动端 1 列）
- 桌面端固定分类筛选
- 无限滚动集成
- 错误边界
- 加载骨架屏

### 阶段 6: Mock 数据与开发
**状态**: 待开始
**优先级**: 中

**创建** `src/lib/mockData.ts`:
- 生成 50+ 样例任务
- 多种分类（设计、开发、营销等）
- 真实的预算和截止日期
- 随机统计数据

### 阶段 7: 页面集成
**状态**: 待开始
**优先级**: 高

**更新** `src/app/page.tsx`:
- 导入并渲染 TaskBoard
- 传递初始数据
- 处理认证状态
- SEO 优化

### 阶段 8: 测试与优化
**状态**: 待开始
**优先级**: 中

1. **性能测试**
   - Lighthouse 评分 >90
   - First Contentful Paint <1.5s
   - Time to Interactive <3s

2. **无障碍访问测试**
   - WCAG 2.1 AA 合规
   - 键盘导航
   - 屏幕阅读器测试

3. **浏览器测试**
   - Chrome, Firefox, Safari, Edge
   - 移动浏览器（iOS Safari, Chrome Mobile）

4. **响应式测试**
   - 320px（移动端）
   - 768px（平板）
   - 1024px（桌面）
   - 1440px+（大屏）

## 组件架构

### 组件树
```
TaskBoard (客户端组件)
├── BoardHeader
│   ├── Logo
│   └── Navigation
├── CategoryFilter
├── TaskGrid
│   ├── TaskCard[] (React.memo)
│   │   ├── CategoryBadge
│   │   ├── TaskTitle
│   │   ├── TaskDescription
│   │   ├── TaskMetadata (预算, 截止日期)
│   │   └── TaskStats (浏览量, 申请数)
│   └── LoadingSkeleton
├── InfiniteScroll
│   ├── LoadingSpinner
│   ├── ErrorMessage
│   └── EndMessage
└── AIAssistantPlaceholder
```

### 数据流
```
useTaskBoard (Hook)
    ↓
TaskBoard (容器)
    ↓
CategoryFilter → 更新 selectedCategory
    ↓
useInfiniteScroll (获取筛选后的任务)
    ↓
TaskGrid → 遍历 items
    ↓
TaskCard → 显示单个任务
```

## 文件结构
```
src/
├── app/
│   ├── globals.css (更新)
│   ├── layout.tsx (不变)
│   └── page.tsx (更新 - 集成 TaskBoard)
├── components/
│   └── board/
│       ├── TaskBoard.tsx (主容器)
│       ├── TaskCard.tsx (单个任务)
│       ├── CategoryFilter.tsx (筛选标签)
│       ├── InfiniteScroll.tsx (滚动加载)
│       ├── AIAssistantPlaceholder.tsx (AI 头像)
│       └── BoardHeader.tsx (导航头部)
├── hooks/
│   ├── useInfiniteScroll.ts (交叉观察器)
│   └── useTaskBoard.ts (看板状态管理)
├── lib/
│   ├── mockData.ts (开发数据)
│   └── utils.ts (更新 - 添加辅助函数)
└── types/
    └── index.ts (更新 - 添加看板类型)
```

## 验收标准

### 视觉设计
- [ ] 符合 Mistral.ai 美学风格
- [ ] 像素级精准的 8 位美学
- [ ] 一致的间距（8px 栅格）
- [ ] 流畅的动画（0.2s 过渡）
- [ ] 高对比度（WCAG AA）

### 功能性
- [ ] 无限滚动流畅运行
- [ ] 分类筛选即时更新
- [ ] 任务卡片显示正确数据
- [ ] 加载状态清晰
- [ ] 错误处理有效

### 性能
- [ ] Lighthouse 性能评分 >90
- [ ] 无布局偏移（CLS <0.1）
- [ ] 快速首次绘制（<1.5s）
- [ ] 优化的打包大小

### 代码质量
- [ ] TypeScript 严格模式
- [ ] React 19 客户端组件
- [ ] 记忆化（React.memo, useMemo）
- [ ] 无障碍访问（ARIA, 键盘导航）
- [ ] 错误边界

## 风险缓解

### 风险 1: 无限滚动性能问题
**缓解措施**:
- 列表 >100 项时实现虚拟滚动
- 使用带阈值的 Intersection Observer
- 防抖滚动事件
- 延迟加载图片

### 风险 2: 设计不一致
**缓解措施**:
- 创建设计系统文档
- 使用严格的 Tailwind 配置
- 实现组件库模式
- 定期设计评审

### 风险 3: 无障碍访问缺陷
**缓解措施**:
- 所有交互元素添加 ARIA 标签
- 键盘导航测试
- 屏幕阅读器测试
- 颜色对比度验证

## 时间估算

- **阶段 1-2**: 1 小时（设计系统 + 类型）
- **阶段 3**: 1 小时（自定义 hooks）
- **阶段 4**: 2-3 小时（看板组件）
- **阶段 5**: 1-2 小时（主看板组件）
- **阶段 6**: 30 分钟（Mock 数据）
- **阶段 7**: 30 分钟（页面集成）
- **阶段 8**: 1 小时（测试与优化）

**总计**: 7-9 小时

## 后续步骤

1. **获得用户批准** 本计划
2. **创建设计文档**（颜色、排版、间距）
3. **启动阶段 1**: 更新 globals.css 和 tailwind.config.ts
4. **按顺序迭代** 各阶段
5. **充分测试** 每个阶段
6. **部署** 并监控性能

---

**准备开始吗？** 我将按照前端最佳实践实施所有组件：
- 组件组合
- 自定义 hooks 分离逻辑
- 性能优化（记忆化）
- 无障碍访问优先
- 响应式设计
- 清晰、可维护的代码
