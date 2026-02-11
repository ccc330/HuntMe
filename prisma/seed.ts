import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// 假任务数据
const fakeDemands = [
  // 设计类 (design)
  {
    title: '设计一个现代风格的 Logo',
    description: '为一家初创科技公司设计简约现代的 Logo，要求体现创新和科技感，提供源文件。',
    category: 'design',
    budget: 2000,
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7天后
    viewCount: 156,
    applicantCount: 12,
    hotScore: 168,
  },
  {
    title: 'UI 界面优化设计',
    description: '优化现有 App 的用户界面，提升用户体验，需要提供设计稿和交互说明。',
    category: 'design',
    budget: 5000,
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    viewCount: 203,
    applicantCount: 25,
    hotScore: 228,
  },
  {
    title: '电商详情页设计',
    description: '设计一套电商产品详情页模板，包含 Banner、商品展示、购买引导等模块。',
    category: 'design',
    budget: 3000,
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    viewCount: 89,
    applicantCount: 8,
    hotScore: 97,
  },
  {
    title: '品牌 VI 视觉识别系统设计',
    description: '为新兴品牌设计完整的 VI 系统，包括 Logo、配色、字体、应用规范等。',
    category: 'design',
    budget: 8000,
    deadline: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
    viewCount: 134,
    applicantCount: 15,
    hotScore: 149,
  },
  {
    title: '海报设计 - 音乐节宣传',
    description: '设计一款音乐节宣传海报，风格需要年轻、潮流、有冲击力。',
    category: 'design',
    budget: 1500,
    deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    viewCount: 267,
    applicantCount: 32,
    hotScore: 299,
  },
  {
    title: '移动端 App 图标设计',
    description: '为一款社交 App 设计一套图标（启动图标 + 功能图标），风格统一。',
    category: 'design',
    budget: 2500,
    deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    viewCount: 178,
    applicantCount: 19,
    hotScore: 197,
  },
  {
    title: '网站 Banner 设计',
    description: '设计 5 张不同主题的网站 Banner，用于首页轮播展示。',
    category: 'design',
    budget: 1200,
    deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    viewCount: 95,
    applicantCount: 11,
    hotScore: 106,
  },

  // 开发类 (development)
  {
    title: 'Next.js 企业官网开发',
    description: '使用 Next.js 14 开装响应式企业官网，包含首页、关于我们、产品展示、联系我们等页面。',
    category: 'development',
    budget: 15000,
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    viewCount: 312,
    applicantCount: 45,
    hotScore: 357,
  },
  {
    title: '微信小程序商城开发',
    description: '开发一个完整的微信小程序商城，包含商品展示、购物车、订单管理、支付等功能。',
    category: 'development',
    budget: 25000,
    deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
    viewCount: 423,
    applicantCount: 38,
    hotScore: 461,
  },
  {
    title: 'React 管理后台系统',
    description: '开发一套基于 React + Ant Design 的管理后台，包含数据可视化、权限管理等功能。',
    category: 'development',
    budget: 18000,
    deadline: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
    viewCount: 287,
    applicantCount: 34,
    hotScore: 321,
  },
  {
    title: 'API 接口开发 - 用户系统',
    description: '使用 Node.js + Express 开发用户系统 API，包括注册、登录、权限验证等功能。',
    category: 'development',
    budget: 8000,
    deadline: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000),
    viewCount: 156,
    applicantCount: 22,
    hotScore: 178,
  },
  {
    title: 'WordPress 主题定制开发',
    description: '基于现有 WordPress 主题进行二次开发，实现特定功能和样式定制。',
    category: 'development',
    budget: 5000,
    deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    viewCount: 98,
    applicantCount: 14,
    hotScore: 112,
  },
  {
    title: 'Python 数据爬虫脚本',
    description: '编写 Python 爬虫脚本，从目标网站采集数据并存储到数据库。',
    category: 'development',
    budget: 3000,
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    viewCount: 245,
    applicantCount: 28,
    hotScore: 273,
  },
  {
    title: 'Flutter 跨平台 App 开发',
    description: '使用 Flutter 开发一款跨平台移动应用，支持 iOS 和 Android。',
    category: 'development',
    budget: 35000,
    deadline: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    viewCount: 189,
    applicantCount: 21,
    hotScore: 210,
  },
  {
    title: '前端性能优化项目',
    description: '对现有网站进行性能优化，提升加载速度和用户体验，包括代码优化、图片压缩等。',
    category: 'development',
    budget: 6000,
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    viewCount: 134,
    applicantCount: 16,
    hotScore: 150,
  },

  // 营销类 (marketing)
  {
    title: '小红书种草文案撰写',
    description: '为一款美妆产品撰写 10 篇小红书种草文案，要求真实、有吸引力、符合平台调性。',
    category: 'marketing',
    budget: 2000,
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    viewCount: 278,
    applicantCount: 42,
    hotScore: 320,
  },
  {
    title: '抖音短视频策划与制作',
    description: '策划并制作 5 条抖音短视频，用于品牌推广，需要创意策划和视频剪辑。',
    category: 'marketing',
    budget: 8000,
    deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    viewCount: 356,
    applicantCount: 29,
    hotScore: 385,
  },
  {
    title: '公众号运营策略咨询',
    description: '为企业提供公众号运营策略咨询，包括内容规划、涨粉技巧、变现方案等。',
    category: 'marketing',
    budget: 5000,
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    viewCount: 167,
    applicantCount: 18,
    hotScore: 185,
  },
  {
    title: '社交媒体广告投放优化',
    description: '优化 Facebook/Instagram 广告投放，提升 ROI，需要熟悉广告平台和数据分析。',
    category: 'marketing',
    budget: 10000,
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    viewCount: 223,
    applicantCount: 25,
    hotScore: 248,
  },
  {
    title: '品牌故事内容创作',
    description: '为品牌撰写系列故事内容，用于官网、公众号等渠道，增强品牌情感连接。',
    category: 'marketing',
    budget: 6000,
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    viewCount: 145,
    applicantCount: 17,
    hotScore: 162,
  },
  {
    title: '直播带货脚本策划',
    description: '为直播带货场景策划产品介绍脚本，包括卖点提炼、话术设计等。',
    category: 'marketing',
    budget: 3000,
    deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    viewCount: 298,
    applicantCount: 35,
    hotScore: 333,
  },
  {
    title: 'KOL/KOC 合作对接',
    description: '负责寻找和对接适合品牌的 KOL/KOC，进行商务谈判和合作执行。',
    category: 'marketing',
    budget: 7000,
    deadline: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
    viewCount: 189,
    applicantCount: 21,
    hotScore: 210,
  },

  // 写作类 (writing)
  {
    title: '科技文章撰写 - AI 专题',
    description: '撰写一篇关于 AI 技术发展趋势的深度文章，2000 字左右，要求专业且易懂。',
    category: 'writing',
    budget: 1500,
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    viewCount: 134,
    applicantCount: 19,
    hotScore: 153,
  },
  {
    title: '产品文案优化',
    description: '优化电商平台的产品文案，提升转化率，需要具有销售力和感染力。',
    category: 'writing',
    budget: 2500,
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    viewCount: 178,
    applicantCount: 24,
    hotScore: 202,
  },
  {
    title: '行业研究报告撰写',
    description: '撰写一份新能源汽车行业研究报告，包含市场分析、竞争格局、趋势预测等。',
    category: 'writing',
    budget: 8000,
    deadline: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
    viewCount: 256,
    applicantCount: 31,
    hotScore: 287,
  },
  {
    title: '技术文档翻译',
    description: '将一份技术文档从英文翻译成中文，约 10000 字，要求准确且符合技术规范。',
    category: 'writing',
    budget: 3000,
    deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    viewCount: 98,
    applicantCount: 15,
    hotScore: 113,
  },
  {
    title: '小说剧本改编',
    description: '将一部网络小说改编成影视剧本，需要保留原著精髓并符合影视表达。',
    category: 'writing',
    budget: 12000,
    deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
    viewCount: 412,
    applicantCount: 28,
    hotScore: 440,
  },
  {
    title: 'SEO 文章批量撰写',
    description: '撰写 20 篇 SEO 优化文章，用于网站内容建设，每篇 800 字左右。',
    category: 'writing',
    budget: 4000,
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    viewCount: 167,
    applicantCount: 22,
    hotScore: 189,
  },
  {
    title: '财经新闻稿撰写',
    description: '为财经媒体撰写新闻稿，报道最新市场动态，要求时效性和专业性。',
    category: 'writing',
    budget: 2000,
    deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    viewCount: 223,
    applicantCount: 27,
    hotScore: 250,
  },

  // 其他类 (other)
  {
    title: '法律合同审查',
    description: '审查一份商业合同，提供法律意见和修改建议，需要律师资格。',
    category: 'other',
    budget: 5000,
    deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    viewCount: 145,
    applicantCount: 9,
    hotScore: 154,
  },
  {
    title: '财务报表分析',
    description: '分析一家上市公司的财务报表，提供投资建议，需要财务专业背景。',
    category: 'other',
    budget: 3000,
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    viewCount: 112,
    applicantCount: 13,
    hotScore: 125,
  },
  {
    title: '翻译服务 - 中日互译',
    description: '提供商务文档的中日互译服务，约 5000 字，要求母语级水平。',
    category: 'other',
    budget: 2000,
    deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    viewCount: 89,
    applicantCount: 16,
    hotScore: 105,
  },
  {
    title: '视频字幕制作',
    description: '为一段 30 分钟的视频添加中英文字幕，需要时间轴和翻译。',
    category: 'other',
    budget: 800,
    deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    viewCount: 234,
    applicantCount: 38,
    hotScore: 272,
  },
  {
    title: '配音服务 - 广告录音',
    description: '为一支广告片提供专业配音，需要声音温暖、有感染力。',
    category: 'other',
    budget: 1500,
    deadline: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    viewCount: 178,
    applicantCount: 24,
    hotScore: 202,
  },
  {
    title: 'PPT 设计与制作',
    description: '为一场演讲制作专业的 PPT，约 30 页，需要设计美观且逻辑清晰。',
    category: 'other',
    budget: 2500,
    deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    viewCount: 298,
    applicantCount: 41,
    hotScore: 339,
  },
  {
    title: '问卷调查设计与分析',
    description: '设计一份用户满意度问卷，并收集分析数据，提供改进建议。',
    category: 'other',
    budget: 3500,
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    viewCount: 123,
    applicantCount: 18,
    hotScore: 141,
  },
];

async function main() {
  console.log('开始填充假任务数据...');

  // 创建一个测试用户（如果不存在）
  const testUser = await prisma.user.upsert({
    where: { secondmeUserId: 'test_seed_user_001' },
    create: {
      secondmeUserId: 'test_seed_user_001',
      accessToken: 'test_access_token',
      refreshToken: 'test_refresh_token',
      tokenExpiresAt: new Date(Date.now() + 7200 * 1000),
    },
    update: {},
  });

  console.log(`测试用户 ID: ${testUser.id}`);

  // 清空现有的任务数据（可选）
  // await prisma.demand.deleteMany({});

  // 插入假任务数据
  let createdCount = 0;
  for (const demand of fakeDemands) {
    await prisma.demand.create({
      data: {
        userId: testUser.id,
        title: demand.title,
        description: demand.description,
        category: demand.category,
        budget: demand.budget,
        deadline: demand.deadline,
        status: 'open',
        viewCount: demand.viewCount,
        applicantCount: demand.applicantCount,
        hotScore: demand.hotScore,
      },
    });
    createdCount++;
  }

  console.log(`✅ 成功创建 ${createdCount} 条假任务数据！`);
  console.log('\n各分类任务数量:');
  const counts = await prisma.demand.groupBy({
    by: ['category'],
    _count: true,
  });
  counts.forEach((c) => {
    console.log(`  - ${c.category}: ${c._count} 条`);
  });
}

main()
  .catch((e) => {
    console.error('错误:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
