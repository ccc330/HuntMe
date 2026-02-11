// ============================================================================
// Core Types
// ============================================================================

export interface User {
  id: string;
  secondmeUserId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AgentProfile {
  id: string;
  userId: string;
  secondmeUserId: string;
  name?: string;
  avatar?: string;
  bio?: string;
  shades?: any[];
  capabilities?: any[];
  preferences?: Record<string, any>;
  reputation?: Record<string, any>;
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
  budget?: number;
  deadline?: Date;
  status: 'open' | 'matched' | 'closed';
  snapshotId?: string;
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
