import {
  AiModel,
  ApiKeyItem,
  ChatSession,
  GeneratedImage,
  IntegrationItem,
  NotificationItem,
  PricingPlan,
  Project,
  TeamMember,
  UserProfile,
} from '../types';

export const AI_MODELS: AiModel[] = [
  {
    id: 'nexora-pro',
    name: 'Nexora Pro v2.5',
    badge: 'Flagship',
    description: 'High-reasoning enterprise powerhouse for complex logic, multi-step analysis, and deep synthesis.',
    contextWindow: '1M Tokens',
    costPer1k: '$0.005',
    latency: '820ms',
    iconColor: '#2563EB',
  },
  {
    id: 'nexora-fast',
    name: 'Nexora Fast 3.0',
    badge: 'Ultra Low Latency',
    description: 'Lightning-fast real-time inference optimized for conversational bots, high-throughput pipelines, and summary tasks.',
    contextWindow: '256K Tokens',
    costPer1k: '$0.0008',
    latency: '180ms',
    iconColor: '#10B981',
  },
  {
    id: 'nexora-vision',
    name: 'Nexora Vision X',
    badge: 'Multimodal',
    description: 'Advanced visual perception model for visual QA, OCR extraction, spatial diagramming, and studio art generation.',
    contextWindow: '512K Tokens',
    costPer1k: '$0.0035',
    latency: '950ms',
    iconColor: '#7C3AED',
  },
  {
    id: 'nexora-coder',
    name: 'Nexora CodeMaster',
    badge: 'Dev Suite',
    description: 'Fine-tuned specialized model for syntax translation, AST-level refactoring, vulnerability audit, and unit test synthesis.',
    contextWindow: '512K Tokens',
    costPer1k: '$0.002',
    latency: '410ms',
    iconColor: '#06B6D4',
  },
];

export const INITIAL_USER: UserProfile = {
  id: 'usr_88293',
  name: 'Pooja Sharma',
  email: 'pooja.sharma@enterprise.ai',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  role: 'VP of AI Operations',
  company: 'Aetheris Technologies Inc.',
  location: 'San Francisco, CA',
  bio: 'Leading enterprise AI orchestration, generative model deployment, and intelligence workflows for next-gen automation.',
  joinedDate: 'November 2024',
  tier: 'Pro',
  tokensUsedThisMonth: 1248900,
  tokenMonthlyQuota: 3000000,
  completionScore: 92,
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'proj_01',
    name: 'Website Copy Generator',
    description: 'Autonomous multi-variant landing page copy generation engine tailored for B2B conversion optimization.',
    category: 'Marketing',
    status: 'Active',
    model: 'Nexora Pro v2.5',
    tokensUsed: 420800,
    requestsCount: 1420,
    lastUpdated: '10 minutes ago',
    teamMembers: [
      { name: 'Pooja S.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80', role: 'Owner' },
      { name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&fit=crop&q=80', role: 'Editor' },
      { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&fit=crop&q=80', role: 'Viewer' },
    ],
    tags: ['Marketing', 'Copywriting', 'SEO', 'High Conversion'],
  },
  {
    id: 'proj_02',
    name: 'Marketing Assistant Suite',
    description: 'Omnichannel campaign generation, customer segment persona simulation, and social distribution planning.',
    category: 'Marketing',
    status: 'Active',
    model: 'Nexora Pro v2.5',
    tokensUsed: 310500,
    requestsCount: 980,
    lastUpdated: '1 hour ago',
    teamMembers: [
      { name: 'Pooja S.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80', role: 'Owner' },
      { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&fit=crop&q=80', role: 'Admin' },
    ],
    tags: ['Campaigns', 'Social', 'Omnichannel'],
  },
  {
    id: 'proj_03',
    name: 'Code Assistant Core',
    description: 'Internal developer velocity hub: automated PR audits, code explanations, refactoring, and test suite creation.',
    category: 'Engineering',
    status: 'Active',
    model: 'Nexora CodeMaster',
    tokensUsed: 590200,
    requestsCount: 2840,
    lastUpdated: '3 hours ago',
    teamMembers: [
      { name: 'Pooja S.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80', role: 'Owner' },
      { name: 'David Kim', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=80&fit=crop&q=80', role: 'Admin' },
      { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&fit=crop&q=80', role: 'Editor' },
    ],
    tags: ['DevOps', 'TypeScript', 'Auditing', 'Automations'],
  },
  {
    id: 'proj_04',
    name: 'Customer Support AI Agent',
    description: '24/7 intelligent tier-1 ticket triaging, automated response drafting, and escalation sentiment analysis.',
    category: 'Support',
    status: 'Active',
    model: 'Nexora Fast 3.0',
    tokensUsed: 780000,
    requestsCount: 4610,
    lastUpdated: '5 hours ago',
    teamMembers: [
      { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&fit=crop&q=80', role: 'Editor' },
      { name: 'Alex Rivera', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&fit=crop&q=80', role: 'Viewer' },
    ],
    tags: ['Support', 'Zendesk', 'Triage', 'Sentiment'],
  },
  {
    id: 'proj_05',
    name: 'Financial Earnings Summarizer',
    description: 'SEC filing parser and earnings call transcription analysis for strategic market intelligence.',
    category: 'Research',
    status: 'In Review',
    model: 'Nexora Pro v2.5',
    tokensUsed: 140000,
    requestsCount: 320,
    lastUpdated: 'Yesterday',
    teamMembers: [
      { name: 'Pooja S.', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80', role: 'Owner' },
      { name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&fit=crop&q=80', role: 'Admin' },
    ],
    tags: ['Finance', 'Reports', 'SEC', 'Analysis'],
  },
  {
    id: 'proj_06',
    name: 'Brand Imagery Generation Engine',
    description: 'Custom diffusion pipelines for brand-consistent social visuals, product photography, and 3D mockups.',
    category: 'Content',
    status: 'Completed',
    model: 'Nexora Vision X',
    tokensUsed: 220000,
    requestsCount: 650,
    lastUpdated: '2 days ago',
    teamMembers: [
      { name: 'Elena Rostova', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&fit=crop&q=80', role: 'Editor' },
      { name: 'Sarah Chen', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&fit=crop&q=80', role: 'Viewer' },
    ],
    tags: ['Visuals', 'Studio', 'Diffusion', 'Media'],
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif_1',
    title: 'Model Upgrade Released',
    message: 'Nexora Pro v2.5 is now active across all production pipelines with 40% lower latency.',
    timestamp: '10 minutes ago',
    type: 'system',
    read: false,
    actionUrl: 'playground',
  },
  {
    id: 'notif_2',
    title: 'API Quota Milestone',
    message: 'Your team passed 1.2M token consumption (41% of monthly allocated quota).',
    timestamp: '2 hours ago',
    type: 'ai-usage',
    read: false,
    actionUrl: 'analytics',
  },
  {
    id: 'notif_3',
    title: 'New Integration Connected',
    message: 'GitHub Enterprise OAuth successfully synced with Code Assistant Core.',
    timestamp: 'Yesterday',
    type: 'team',
    read: true,
    actionUrl: 'integrations',
  },
  {
    id: 'notif_4',
    title: 'Security Advisory',
    message: 'All API keys older than 90 days have been flagged for quarterly rotation.',
    timestamp: '2 days ago',
    type: 'security',
    read: true,
    actionUrl: 'api-keys',
  },
  {
    id: 'notif_5',
    title: 'Invoice Available',
    message: 'Your monthly invoice #NX-84920 for $184.20 has been processed successfully.',
    timestamp: '3 days ago',
    type: 'billing',
    read: true,
    actionUrl: 'billing',
  },
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: 'tm_1',
    name: 'Pooja Sharma',
    email: 'pooja.sharma@enterprise.ai',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&fit=crop&q=80',
    role: 'Owner',
    status: 'Active',
    lastActive: 'Right now',
    tokensUsed: 620000,
    projectsCount: 6,
  },
  {
    id: 'tm_2',
    name: 'David Kim',
    email: 'david.kim@enterprise.ai',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&fit=crop&q=80',
    role: 'Admin',
    status: 'Active',
    lastActive: '14m ago',
    tokensUsed: 310500,
    projectsCount: 4,
  },
  {
    id: 'tm_3',
    name: 'Elena Rostova',
    email: 'elena.rostova@enterprise.ai',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&fit=crop&q=80',
    role: 'Editor',
    status: 'Active',
    lastActive: '1h ago',
    tokensUsed: 190400,
    projectsCount: 3,
  },
  {
    id: 'tm_4',
    name: 'Marcus Vance',
    email: 'marcus.v@enterprise.ai',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&fit=crop&q=80',
    role: 'Admin',
    status: 'Active',
    lastActive: '3h ago',
    tokensUsed: 89000,
    projectsCount: 3,
  },
  {
    id: 'tm_5',
    name: 'Sarah Chen',
    email: 'sarah.chen@enterprise.ai',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&fit=crop&q=80',
    role: 'Viewer',
    status: 'Active',
    lastActive: 'Yesterday',
    tokensUsed: 38200,
    projectsCount: 2,
  },
  {
    id: 'tm_6',
    name: 'Liam Sterling',
    email: 'liam.s@enterprise.ai',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&fit=crop&q=80',
    role: 'Editor',
    status: 'Invited',
    lastActive: 'Never',
    tokensUsed: 0,
    projectsCount: 1,
  },
];

export const INITIAL_API_KEYS: ApiKeyItem[] = [
  {
    id: 'key_1',
    name: 'Production Gateway Main',
    keyPrefix: 'nx_live_9f82k3m194x0912…',
    createdDate: 'Aug 04, 2026',
    lastUsed: '3 minutes ago',
    status: 'Active',
    environment: 'Production',
    totalCalls: 489201,
  },
  {
    id: 'key_2',
    name: 'Staging CI/CD Pipeline',
    keyPrefix: 'nx_test_481a892b10398…',
    createdDate: 'Jul 19, 2026',
    lastUsed: '2 hours ago',
    status: 'Active',
    environment: 'Staging',
    totalCalls: 62410,
  },
  {
    id: 'key_3',
    name: 'Customer Support Bot Key',
    keyPrefix: 'nx_live_7718cc90123fa…',
    createdDate: 'Jun 12, 2026',
    lastUsed: '12 minutes ago',
    status: 'Active',
    environment: 'Production',
    totalCalls: 841200,
  },
  {
    id: 'key_4',
    name: 'Legacy Microservice Hook (Deprecated)',
    keyPrefix: 'nx_live_00192837461fa…',
    createdDate: 'Jan 15, 2026',
    lastUsed: '35 days ago',
    status: 'Revoked',
    environment: 'Development',
    totalCalls: 12940,
  },
];

export const INITIAL_INTEGRATIONS: IntegrationItem[] = [
  {
    id: 'github',
    name: 'GitHub Enterprise',
    category: 'Engineering',
    description: 'Sync repositories, automate pull request descriptions, and run AI code review bots on every push.',
    iconName: 'Github',
    connected: true,
    lastSync: '5 mins ago',
    popular: true,
  },
  {
    id: 'slack',
    name: 'Slack Workspaces',
    category: 'Communication',
    description: 'Deploy conversational Nexora assistants into team channels for instant Q&A, research, and alert triage.',
    iconName: 'MessageSquare',
    connected: true,
    lastSync: '12 mins ago',
    popular: true,
  },
  {
    id: 'notion',
    name: 'Notion Database',
    category: 'Productivity',
    description: 'Direct bi-directional sync to extract knowledge bases, auto-populate documentation, and format research.',
    iconName: 'FileText',
    connected: true,
    lastSync: '1 hour ago',
    popular: true,
  },
  {
    id: 'gdrive',
    name: 'Google Drive & Workspace',
    category: 'Storage',
    description: 'Embed PDFs, Sheets, and presentations directly into Nexora semantic context memory pipelines.',
    iconName: 'HardDrive',
    connected: false,
    popular: true,
  },
  {
    id: 'figma',
    name: 'Figma Dev Mode',
    category: 'Design',
    description: 'Extract design tokens, inspect UI hierarchy, and generate React + Tailwind components directly from canvas.',
    iconName: 'Layout',
    connected: false,
    popular: false,
  },
  {
    id: 'zapier',
    name: 'Zapier Automation',
    category: 'Workflow',
    description: 'Connect over 5,000+ business applications with event-driven webhooks and automated AI action triggers.',
    iconName: 'Zap',
    connected: true,
    lastSync: 'Just now',
    popular: true,
  },
  {
    id: 'salesforce',
    name: 'Salesforce CRM',
    category: 'Sales',
    description: 'Ingest customer deal pipelines, transcribe sales transcripts, and auto-generate executive briefings.',
    iconName: 'Briefcase',
    connected: false,
    popular: false,
  },
  {
    id: 'datadog',
    name: 'Datadog Telemetry',
    category: 'Monitoring',
    description: 'Stream latency metrics, model invocation logs, token cost spikes, and anomalous error rates.',
    iconName: 'Activity',
    connected: false,
    popular: false,
  },
];

export const INITIAL_IMAGES: GeneratedImage[] = [
  {
    id: 'img_1',
    prompt: 'Ultra-modern architectural pavilion in minimalist concrete, surrounded by reflective water and botanical foliage in soft morning golden hour light',
    url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&auto=format&fit=crop&q=80',
    style: 'Photorealistic',
    aspectRatio: '16:9',
    quality: 'Ultra',
    createdAt: '12 mins ago',
    isFavorite: true,
  },
  {
    id: 'img_2',
    prompt: 'Futuristic iridescent glass prism dispersing holographic spectral light beams across a dark sleek podium, 8k render, octane style',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&auto=format&fit=crop&q=80',
    style: '3D',
    aspectRatio: '1:1',
    quality: 'Ultra',
    createdAt: '1 hour ago',
    isFavorite: true,
  },
  {
    id: 'img_3',
    prompt: 'High-fashion editorial portrait with futuristic geometric cybernetic accessories and minimal studio lighting, muted monochromatic palette',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&auto=format&fit=crop&q=80',
    style: 'Editorial',
    aspectRatio: '4:3',
    quality: 'HD',
    createdAt: '3 hours ago',
    isFavorite: false,
  },
  {
    id: 'img_4',
    prompt: 'Abstract neural network synapse connection in deep sapphire blue and electric violet glowing lines, minimal scientific representation',
    url: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=900&auto=format&fit=crop&q=80',
    style: 'Cinematic',
    aspectRatio: '16:9',
    quality: 'Ultra',
    createdAt: 'Yesterday',
    isFavorite: true,
  },
  {
    id: 'img_5',
    prompt: 'Isometric 3D laboratory with glowing holographic data charts, quantum computing server racks, and clean matte surfaces',
    url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=900&auto=format&fit=crop&q=80',
    style: '3D',
    aspectRatio: '1:1',
    quality: 'HD',
    createdAt: '2 days ago',
    isFavorite: false,
  },
  {
    id: 'img_6',
    prompt: 'Minimal vector illustration of human and artificial intelligence collaborating over complex geometric data graphs, clean Swiss graphic design',
    url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=900&auto=format&fit=crop&q=80',
    style: 'Illustration',
    aspectRatio: '1:1',
    quality: 'HD',
    createdAt: '3 days ago',
    isFavorite: false,
  },
];

export const INITIAL_CHAT_SESSIONS: ChatSession[] = [
  {
    id: 'chat_1',
    title: 'Enterprise AI Governance Strategy',
    model: 'nexora-pro',
    pinned: true,
    createdAt: 'Today',
    updatedAt: '10 mins ago',
    messagesCount: 8,
    messages: [
      {
        id: 'msg_1',
        sender: 'user',
        content: 'Draft a comprehensive executive framework for enterprise AI model governance, covering data privacy, latency SLAs, token economics, and hallucination guardrails.',
        timestamp: '10:14 AM',
      },
      {
        id: 'msg_2',
        sender: 'assistant',
        model: 'Nexora Pro v2.5',
        tokens: 384,
        liked: true,
        content: `### Executive Framework: Enterprise AI Governance & Safety Matrix

Deploying multi-tenant generative workflows across regulated verticals requires a four-pillar operational architecture:

#### 1. Data Sanitization & Zero-Retention Enclaves
* **PII Redaction Layer**: Pre-flight regex and NER scans redact social security numbers, banking credentials, and private customer emails before LLM tokenizer ingestion.
* **Stateless API Gateway**: Enforce zero-retention contractual agreements with model providers, ensuring input prompts are never utilized for foundational model retraining.

#### 2. Guardrails & Semantic Hallucination Firewalls
* **Vector Grounding Checks**: Cross-verify generated claims against verified RAG vector databases with cosine distance thresholds $\\ge 0.88$.
* **AST Code Sandbox**: Isolate AI-generated scripts in microVM execution zones with restricted syscall permissions.

#### 3. Token Economics & Cost Optimization
* **Tiered Routing**: Direct simple classifications to *Nexora Fast 3.0* ($0.0008/1k) while reserving *Nexora Pro v2.5* for multi-hop synthesis.
* **Semantic Cache Layer**: Cache identical queries via vector hashing, eliminating duplicate compute expenditures.`,
        timestamp: '10:15 AM',
      },
    ],
  },
  {
    id: 'chat_2',
    title: 'High-Throughput Node.js Microservice',
    model: 'nexora-coder',
    pinned: true,
    createdAt: 'Yesterday',
    updatedAt: '2 hours ago',
    messagesCount: 4,
    messages: [
      {
        id: 'msg_2_1',
        sender: 'user',
        content: 'Write a production-ready Express + TypeScript middleware that handles token bucket rate limiting with Redis and graceful backoff headers.',
        timestamp: '2:30 PM',
      },
      {
        id: 'msg_2_2',
        sender: 'assistant',
        model: 'Nexora CodeMaster',
        tokens: 412,
        liked: true,
        content: `Here is a production-hardened Redis token-bucket middleware with standard RFC 6585 headers and cluster failover safety:`,
        codeBlocks: [
          {
            language: 'typescript',
            code: `import { Request, Response, NextFunction } from 'express';
import Redis from 'ioredis';

interface RateLimitConfig {
  capacity: number; // Max burst tokens
  refillRatePerSec: number;
  keyPrefix?: string;
}

export function createTokenBucketLimiter(redis: Redis, config: RateLimitConfig) {
  const { capacity, refillRatePerSec, keyPrefix = 'rl:bucket' } = config;

  return async (req: Request, res: Response, next: NextFunction) => {
    const clientId = req.headers['x-api-key'] || req.ip || 'anonymous';
    const key = \`\${keyPrefix}:\${clientId}\`;
    const now = Date.now();

    const luaScript = \`
      local key = KEYS[1]
      local capacity = tonumber(ARGV[1])
      local refillRate = tonumber(ARGV[2])
      local now = tonumber(ARGV[3])

      local data = redis.call('HMGET', key, 'tokens', 'lastUpdated')
      local tokens = tonumber(data[1])
      local lastUpdated = tonumber(data[2])

      if not tokens then
        tokens = capacity
        lastUpdated = now
      else
        local elapsedSec = (now - lastUpdated) / 1000
        tokens = math.min(capacity, tokens + (elapsedSec * refillRate))
        lastUpdated = now
      end

      if tokens >= 1 then
        tokens = tokens - 1
        redis.call('HMSET', key, 'tokens', tokens, 'lastUpdated', lastUpdated)
        redis.call('EXPIRE', key, math.ceil(capacity / refillRate) * 2)
        return { 1, math.floor(tokens) }
      else
        return { 0, math.floor(tokens) }
      end
    \`;

    try {
      const result = await redis.eval(luaScript, 1, key, capacity, refillRatePerSec, now) as [number, number];
      const [allowed, remainingTokens] = result;

      res.setHeader('X-RateLimit-Limit', capacity);
      res.setHeader('X-RateLimit-Remaining', remainingTokens);

      if (!allowed) {
        res.setHeader('Retry-After', Math.ceil(1 / refillRatePerSec));
        return res.status(429).json({
          error: 'Too Many Requests',
          message: 'API quota burst threshold exceeded. Please throttle requests.',
        });
      }

      return next();
    } catch (err) {
      console.error('[RateLimiter Error]', err);
      // Fail open on Redis network error to prevent catastrophic microservice outage
      return next();
    }
  };
}`,
          },
        ],
        timestamp: '2:31 PM',
      },
    ],
  },
  {
    id: 'chat_3',
    title: 'Q3 Product Marketing Launch Copy',
    model: 'nexora-pro',
    pinned: false,
    createdAt: '3 days ago',
    updatedAt: 'Yesterday',
    messagesCount: 6,
    messages: [
      {
        id: 'msg_3_1',
        sender: 'user',
        content: 'Create 3 compelling hook variations for our B2B AI workflow platform launch on LinkedIn and Product Hunt.',
        timestamp: '11:00 AM',
      },
      {
        id: 'msg_3_2',
        sender: 'assistant',
        model: 'Nexora Pro v2.5',
        tokens: 280,
        liked: null,
        content: `### Launch Hooks Matrix

#### Option 1 (The Counter-Intuitive Angle - High CTR):
> "Most companies don't have an AI problem. They have an AI *glue* problem. 
> While teams stitch together 7 disconnected tools, Nexora AI unites reasoning, coding, and workflow pipelines under one unified governance engine.
> Say goodbye to API duct-tape."

#### Option 2 (The ROI & Speed Angle):
> "We cut model inference latency by 40% and team token costs by 32% for 450+ engineering teams.
> Meet Nexora AI: The intelligent workspace engineered to move your business forward."

#### Option 3 (The Visionary & Product Hunt Pitch):
> "Intelligence isn't just about answering prompts—it's about orchestrating outcomes. 
> Introducing Nexora AI: Multi-model playground, autonomous coding copilot, and team analytics in one high-performance dashboard."`,
        timestamp: '11:01 AM',
      },
    ],
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Starter',
    tagline: 'Ideal for independent developers and early exploration.',
    priceMonthly: 0,
    priceYearly: 0,
    features: [
      '50,000 Free monthly tokens',
      'Access to Nexora Fast 3.0',
      'Single user workspace',
      'Community Discord support',
      'Standard 1-day analytics history',
      'Up to 2 active projects',
    ],
    limits: {
      tokensPerMonth: '50K',
      teamSeats: '1 Seat',
      models: 'Nexora Fast',
      support: 'Community',
      customFineTuning: false,
      sla: false,
    },
  },
  {
    id: 'pro',
    name: 'Pro Workspace',
    tagline: 'For fast-growing teams scaling autonomous AI workflows.',
    priceMonthly: 29,
    priceYearly: 24,
    isPopular: true,
    features: [
      '3,000,000 Monthly tokens included',
      'All flagship models (Pro, Vision, Coder, Fast)',
      'Up to 10 team member seats',
      'Advanced 30-day analytics & audit logs',
      'Priority inference queue & 99.9% uptime SLA',
      'Unlimited projects and API keys',
      'Integrations (GitHub, Slack, Zapier, Notion)',
    ],
    limits: {
      tokensPerMonth: '3M',
      teamSeats: '10 Seats',
      models: 'All Models',
      support: 'Priority Email & Chat',
      customFineTuning: true,
      sla: true,
    },
  },
  {
    id: 'business',
    name: 'Business Suite',
    tagline: 'Full governance, dedicated capacity, and custom fine-tuning.',
    priceMonthly: 99,
    priceYearly: 79,
    features: [
      '15,000,000 Monthly tokens included',
      'Dedicated cluster compute & zero rate limits',
      'Up to 50 team member seats with RBAC',
      'SOC2 Type II compliance & HIPAA enclaves',
      'Custom vector database embeddings storage',
      'Dedicated Customer Success Manager',
      'Custom fine-tuned domain models',
    ],
    limits: {
      tokensPerMonth: '15M',
      teamSeats: '50 Seats',
      models: 'All Models + Custom FT',
      support: '24/7 Phone & Slack Bridge',
      customFineTuning: true,
      sla: true,
    },
  },
  {
    id: 'enterprise',
    name: 'Enterprise Custom',
    tagline: 'Tailored on-premise enclaves, custom LLMs, and custom SLA.',
    priceMonthly: 499,
    priceYearly: 399,
    features: [
      'Unlimited or custom token volume contracts',
      'VPC deployment / On-premise air-gapped clusters',
      'Unlimited organization seats and SSO (SAML/Okta)',
      'Custom model weights distillation & training',
      '99.99% contractually backed latency SLA',
      'Custom security audits and DPA agreements',
    ],
    limits: {
      tokensPerMonth: 'Custom / Unlimited',
      teamSeats: 'Unlimited',
      models: 'Dedicated Custom Weights',
      support: 'Dedicated Technical Architect',
      customFineTuning: true,
      sla: true,
    },
  },
];

export const ANALYTICS_DATA = {
  dailyUsage: [
    { date: 'Aug 10', requests: 18200, tokens: 920, cost: 142.5 },
    { date: 'Aug 11', requests: 19400, tokens: 980, cost: 154.2 },
    { date: 'Aug 12', requests: 22100, tokens: 1100, cost: 168.0 },
    { date: 'Aug 13', requests: 21800, tokens: 1050, cost: 162.8 },
    { date: 'Aug 14', requests: 25400, tokens: 1240, cost: 189.4 },
    { date: 'Aug 15', requests: 23900, tokens: 1180, cost: 178.6 },
    { date: 'Aug 16', requests: 26800, tokens: 1320, cost: 204.1 },
    { date: 'Aug 17', requests: 24850, tokens: 1248, cost: 184.2 },
  ],
  modelDistribution: [
    { name: 'Nexora Pro v2.5', value: 48, tokens: '599K', color: '#2563EB' },
    { name: 'Nexora Fast 3.0', value: 28, tokens: '349K', color: '#10B981' },
    { name: 'Nexora Coder', value: 16, tokens: '199K', color: '#06B6D4' },
    { name: 'Nexora Vision X', value: 8, tokens: '99K', color: '#7C3AED' },
  ],
  hourlyLatency: [
    { time: '00:00', latency: 220 },
    { time: '03:00', latency: 190 },
    { time: '06:00', latency: 210 },
    { time: '09:00', latency: 340 },
    { time: '12:00', latency: 410 },
    { time: '15:00', latency: 380 },
    { time: '18:00', latency: 290 },
    { time: '21:00', latency: 240 },
  ],
  costBreakdown: [
    { category: 'LLM Inference', cost: 124.5, percentage: 67 },
    { category: 'Embedding & Search', cost: 28.2, percentage: 15 },
    { category: 'Vision & Image Gen', cost: 21.0, percentage: 12 },
    { category: 'Fine-Tuning Storage', cost: 10.5, percentage: 6 },
  ],
};
