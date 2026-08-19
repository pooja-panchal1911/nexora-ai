export type ThemeMode = 'light' | 'dark' | 'system';

export type ScreenId =
  | 'dashboard'
  | 'playground'
  | 'chat'
  | 'image-generator'
  | 'writing-assistant'
  | 'code-assistant'
  | 'projects'
  | 'project-details'
  | 'analytics'
  | 'team'
  | 'billing'
  | 'integrations'
  | 'api-keys'
  | 'notifications'
  | 'settings'
  | 'profile'
  | 'help'
  | 'help-center'
  | 'login'
  | 'register'
  | 'forgot-password'
  | 'not-found'
  | '404';

export type AiModelId = 'nexora-pro' | 'nexora-fast' | 'nexora-vision' | 'nexora-coder' | 'nexora-embedding';

export interface AiModel {
  id: AiModelId;
  name: string;
  badge: string;
  description: string;
  contextWindow: string;
  costPer1k: string;
  latency: string;
  iconColor: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  company: string;
  location?: string;
  bio?: string;
  joinedDate?: string;
  tier?: 'Free' | 'Pro' | 'Business' | 'Enterprise';
  plan?: string;
  tokensUsedThisMonth?: number;
  tokensUsed?: number;
  tokenMonthlyQuota?: number;
  tokenLimit?: number;
  completionScore?: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  category: 'Marketing' | 'Engineering' | 'Content' | 'Support' | 'Research' | string;
  status: 'Active' | 'In Review' | 'Completed' | 'Paused' | string;
  model: string;
  tokensUsed: number;
  tokenLimit?: number;
  requestsCount: number;
  lastUpdated: string;
  teamMembers: { name: string; avatar: string; role: string }[];
  tags: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  model?: string;
  tokens?: number;
  liked?: boolean | null;
  codeBlocks?: { language: string; code: string }[];
}

export interface ChatSession {
  id: string;
  title: string;
  model: AiModelId;
  pinned: boolean;
  createdAt: string;
  updatedAt: string;
  messagesCount: number;
  messages: ChatMessage[];
}

export interface GeneratedImage {
  id: string;
  prompt: string;
  url: string;
  style: 'Photorealistic' | '3D' | 'Editorial' | 'Minimal' | 'Illustration' | 'Cinematic' | string;
  aspectRatio: '1:1' | '16:9' | '4:3' | '9:16' | string;
  quality: 'Standard' | 'HD' | 'Ultra' | string;
  createdAt: string;
  isFavorite: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timestamp?: string;
  time?: string;
  type: 'system' | 'billing' | 'security' | 'team' | 'ai-usage' | 'warning' | 'success' | 'info' | string;
  read: boolean;
  actionUrl?: string;
}

export type Notification = NotificationItem;

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'Owner' | 'Admin' | 'Editor' | 'Viewer' | 'Member' | string;
  status: 'Active' | 'Invited' | 'Suspended' | string;
  lastActive?: string;
  joinedAt?: string;
  tokensUsed: number;
  projectsCount?: number;
}

export interface ApiKeyItem {
  id: string;
  name: string;
  key?: string;
  keyPrefix?: string;
  createdDate?: string;
  created?: string;
  lastUsed: string;
  status?: 'Active' | 'Revoked' | string;
  environment?: 'Production' | 'Staging' | 'Development' | string;
  permissions?: 'Full Access' | 'Read Only' | 'Model Restricted' | string;
  totalCalls?: number;
}

export type ApiKey = ApiKeyItem;

export interface IntegrationItem {
  id: string;
  name: string;
  category: string;
  description: string;
  iconName?: string;
  icon?: string;
  connected: boolean;
  lastSync?: string;
  popular?: boolean;
}

export type Integration = IntegrationItem;

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

export interface PricingPlan {
  id: 'free' | 'pro' | 'business' | 'enterprise' | string;
  name: string;
  tagline?: string;
  description?: string;
  priceMonthly?: number;
  priceYearly?: number;
  price?: number;
  isPopular?: boolean;
  popular?: boolean;
  features: string[];
  limits?: {
    tokensPerMonth: string;
    teamSeats: string;
    models: string;
    support: string;
    customFineTuning: boolean;
    sla: boolean;
  };
}
