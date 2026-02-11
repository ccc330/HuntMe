import { Demand, AgentProfile } from '@/types';

interface RecommendationScore {
  demand: Demand;
  matchScore: number;
  matchReason: string;
}

/**
 * 基于用户兴趣和能力推荐任务
 *
 * 评分权重：
 * - 兴趣标签匹配: 40%
 * - 任务热度: 30%
 * - 类别匹配: 30%
 *
 * @param demands - 候选任务列表
 * @param userProfile - 用户资料（可能为 null）
 * @returns 推荐结果列表（最多 5 个），按分数降序排列
 */
export function recommendTasks(
  demands: Demand[],
  userProfile: AgentProfile | null
): RecommendationScore[] {
  // 如果没有用户资料或兴趣标签，按热度排序
  if (!userProfile || !userProfile.shades || userProfile.shades.length === 0) {
    return demands
      .slice(0, 5)
      .map((demand) => ({
        demand,
        matchScore: demand.hotScore,
        matchReason: '热门任务',
      }));
  }

  // 提取用户兴趣标签（标准化为小写）
  const userShades = userProfile.shades.map((s) =>
    typeof s === 'string' ? s.toLowerCase() : s.name.toLowerCase()
  );

  // 计算每个任务的匹配分数
  const scored = demands.map((demand) => {
    let score = 0;
    let reason = '';

    // 1. 兴趣标签匹配 (40%)
    const taskText = [
      demand.title,
      demand.description,
      demand.category,
    ].join(' ').toLowerCase();

    const interestMatches = countMatches(userShades, taskText);
    const interestScore = (interestMatches / Math.max(userShades.length, 1)) * 40;
    score += interestScore;

    // 2. 热度加成 (30%)
    const maxHotScore = Math.max(...demands.map((d) => d.hotScore), 1);
    const hotScoreBonus = (demand.hotScore / maxHotScore) * 30;
    score += hotScoreBonus;

    // 3. 类别匹配 (30%)
    const categoryMatch = userShades.some((shade) =>
      demand.category.toLowerCase().includes(shade)
    );
    score += categoryMatch ? 30 : 0;

    // 生成推荐理由
    if (interestMatches >= 2) {
      reason = '基于你的兴趣标签推荐';
    } else if (categoryMatch) {
      reason = '符合你的领域专长';
    } else if (hotScoreBonus > 20) {
      reason = '热门任务';
    } else if (interestMatches > 0) {
      reason = '部分匹配你的兴趣';
    } else {
      reason = '综合推荐';
    }

    return {
      demand,
      matchScore: Math.round(score),
      matchReason: reason,
    };
  });

  // 按分数排序，返回前 5 个
  return scored
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5);
}

/**
 * 计算关键词在文本中的出现次数
 */
function countMatches(keywords: string[], text: string): number {
  return keywords.filter((keyword) => text.includes(keyword)).length;
}
