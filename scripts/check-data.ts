import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('=== 数据库数据检查 ===\n');

  // 检查 Demand 数据
  const demands = await prisma.demand.findMany({
    select: {
      id: true,
      title: true,
      category: true,
      budget: true,
      hotScore: true,
    },
    orderBy: [{ category: 'asc' }, { hotScore: 'desc' }],
  });

  console.log(`总任务数: ${demands.length}\n`);

  // 按分类统计
  const byCategory = demands.reduce((acc, d) => {
    acc[d.category] = (acc[d.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  console.log('各分类统计:');
  Object.entries(byCategory).sort().forEach(([cat, count]) => {
    console.log(`  ${cat}: ${count} 条`);
  });

  console.log('\n=== 示例数据（每个分类前3条）===\n');

  const categories = ['design', 'development', 'marketing', 'writing', 'other'] as const;
  for (const cat of categories) {
    const catDemands = demands.filter(d => d.category === cat).slice(0, 3);
    console.log(`【${cat.toUpperCase()}】`);
    catDemands.forEach((d, i) => {
      console.log(`  ${i + 1}. ${d.title}`);
      console.log(`     预算: ¥${d.budget}, 热度: ${d.hotScore}`);
    });
    console.log('');
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
