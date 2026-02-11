// ============================================================================
// Core Types
// ============================================================================

export interface User {
  id: string;
  secondmeUserId: string;
  nickname?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AgentProfile {
  id: string;
  userId: string;
  secondmeUserId: string;
  name: string | null;
  avatar: string | null;
  bio: string | null;
  shades: any[] | null;
  capabilities: any[] | null;
  preferences: Record<string, any> | null;
  reputation: Record<string, any> | null;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================================================
// Board Types
// ============================================================================

// Task category type
export type TaskCategory =
  | 'all'
  | 'design'
  | 'development'
  | 'marketing'
  | 'writing'
  | 'other';

// Category configuration with labels and colors
export const CATEGORY_CONFIG: Record<TaskCategory, {
  label: string;
  color: string
}> = {
  all:        { label: '全部', color: '#F29422' },  // 最亮橙红
  design:     { label: '设计', color: '#F26B1D' },  // 深橙色
  development: { label: '开发', color: '#F2561D' },  // 橙红色
  marketing:  { label: '营销', color: '#F22F1D' },  // 红橙色
  writing:    { label: '写作', color: '#F29422' },  // 同主色
  other:      { label: '其他', color: '#8a8080' },  // 中性灰
};

export interface Demand {
  id: string;
  userId: string;
  title: string;
  description: string;
  category: string;
  budget: number | null;
  deadline: Date | null;
  status: string;
  snapshotId: string | null;
  // Hotness statistics
  viewCount: number;
  applicantCount: number;
  hotScore: number;
  createdAt: Date;
  updatedAt: Date;
}

// Task list response for infinite scroll
export interface TaskListResponse {
  items: Demand[];
  hasMore: boolean;
  nextCursor?: string;
}

export interface Opportunity {
  id: string;
  demandId: string;
  matchedById?: string;
  matchScore?: number;
  status: 'pending' | 'viewed' | 'ignored';
  createdAt: Date;
}

// ============================================================================
// Collaboration Types
// ============================================================================

export interface Offer {
  id: string;
  demandId: string;
  fromUserId: string;
  toUserId: string;
  proposal: Record<string, any>;
  price?: number;
  timeline?: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: Date;
}

export interface Negotiation {
  id: string;
  offerId: string;
  fromUserId: string;
  message: string;
  isFinal: boolean;
  createdAt: Date;
}

export interface Agreement {
  id: string;
  offerId: string;
  content: Record<string, any>;
  signedAt?: Date;
  status: 'draft' | 'signed' | 'completed';
  createdAt: Date;
}

// ============================================================================
// SecondMe API Types
// ============================================================================

export interface SecondMeUser {
  userId: string;
  nickname?: string;
  avatar?: string;
}

export interface SecondMeShade {
  id: string;
  name: string;
  description?: string;
}

export interface SecondMeResponse<T = any> {
  code: number;
  data: T;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: Date;
}

export interface ChatSession {
  id: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

// ============================================================================
// App State Types
// ============================================================================

export interface AppState {
  user: User | null;
  profile: AgentProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// ============================================================================
// Task Statistics Types (from PRD - huntme-prd-cn.md)
// ============================================================================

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

// Type alias for backward compatibility and future migration
export type BountyListResponse = TaskListResponse;
export type BountyCategory = TaskCategory;
