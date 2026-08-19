import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  TrendingUp,
  TrendingDown,
  Activity,
  Layers,
  Cpu,
  DollarSign,
  ArrowRight,
  Plus,
  MessageSquare,
  PenTool,
  Image as ImageIcon,
  FolderKanban,
  CheckCircle2,
  Clock,
  Zap,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { Button, Badge, StatCounter } from '../components/common/UIComponents';
import { ANALYTICS_DATA } from '../data/mockData';

export const Dashboard: React.FC = () => {
  const {
    user,
    setCurrentScreen,
    projects,
    setSelectedProjectId,
    createNewChat,
    isDarkMode,
  } = useApp();

  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('7d');
  const [activeMetric, setActiveMetric] = useState<'requests' | 'tokens' | 'cost'>('requests');

  const chartData = ANALYTICS_DATA.dailyUsage;

  const quickActions = [
    {
      title: 'New AI Chat',
      desc: 'Conversational reasoning & code exploration',
      icon: MessageSquare,
      color: 'from-blue-600 to-indigo-600',
      action: () => {
        createNewChat();
        setCurrentScreen('chat');
      },
    },
    {
      title: 'Generate Content',
      desc: 'SEO blog posts, emails, and ad copy',
      icon: PenTool,
      color: 'from-violet-600 to-purple-600',
      action: () => setCurrentScreen('writing-assistant'),
    },
    {
      title: 'Generate Image',
      desc: 'Photorealistic, 3D & cinematic diffusion assets',
      icon: ImageIcon,
      color: 'from-cyan-600 to-teal-600',
      action: () => setCurrentScreen('image-generator'),
    },
    {
      title: 'Create Project',
      desc: 'Initialize a new collaborative AI workspace',
      icon: FolderKanban,
      color: 'from-emerald-600 to-green-600',
      action: () => setCurrentScreen('projects'),
    },
  ];

  const recentActivities = [
    {
      id: 'act_1',
      type: 'model',
      title: 'Nexora Pro v2.5 Invocation',
      desc: 'Processed 3,420 tokens for Website Copy Generator',
      time: '12 mins ago',
      icon: Cpu,
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/60',
    },
    {
      id: 'act_2',
      type: 'project',
      title: 'Project Created',
      desc: 'Customer Support AI Agent pipeline launched',
      time: '2 hours ago',
      icon: FolderKanban,
      color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/60',
    },
    {
      id: 'act_3',
      type: 'key',
      title: 'API Key Generated',
      desc: 'Production Gateway Main key initialized by Pooja',
      time: '5 hours ago',
      icon: Zap,
      color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/60',
    },
    {
      id: 'act_4',
      type: 'team',
      title: 'Team Member Joined',
      desc: 'Elena Rostova accepted workspace invite as Editor',
      time: 'Yesterday',
      icon: CheckCircle2,
      color: 'text-purple-500 bg-purple-50 dark:bg-purple-950/60',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Greeting */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
              Good morning, {user.name.split(' ')[0]} 👋
            </h1>
            <Badge variant="primary" size="sm">
              Enterprise Pro
            </Badge>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Here&apos;s what&apos;s happening with your AI workspace and autonomous pipelines today.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            id="dashboard-playground-btn"
            variant="outline"
            size="md"
            leftIcon={<Sparkles className="w-4 h-4 text-blue-500" />}
            onClick={() => setCurrentScreen('playground')}
          >
            Launch Playground
          </Button>
          <Button
            id="dashboard-new-project-btn"
            variant="primary"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setCurrentScreen('projects')}
          >
            New Project
          </Button>
        </div>
      </div>

      {/* 4 Hero Metric Cards with Animated Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: AI Requests */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="p-5 rounded-2xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              AI Requests
            </span>
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
              <StatCounter value={24850} duration={1200} />
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs">
            <span className="inline-flex items-center font-semibold text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +18.4%
            </span>
            <span className="text-slate-400">vs last week</span>
          </div>
        </motion.div>

        {/* Card 2: Tokens Used */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-5 rounded-2xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Tokens Consumed
            </span>
            <div className="p-2 rounded-xl bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
              <StatCounter value={1.248} decimals={1} suffix="M" duration={1200} />
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs">
            <span className="inline-flex items-center font-semibold text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +12.8%
            </span>
            <span className="text-slate-400">41% of 3M quota</span>
          </div>
        </motion.div>

        {/* Card 3: API Usage / Uptime */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="p-5 rounded-2xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              API Throughput
            </span>
            <div className="p-2 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-600 dark:text-cyan-400">
              <Cpu className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
              <StatCounter value={78} suffix="%" duration={1200} />
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs">
            <span className="inline-flex items-center font-semibold text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> +6.2%
            </span>
            <span className="text-slate-400">avg 180ms latency</span>
          </div>
        </motion.div>

        {/* Card 4: Monthly Cost */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-5 rounded-2xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Est. Monthly Cost
            </span>
            <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
              <StatCounter value={184.2} prefix="$" decimals={2} duration={1200} />
            </span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs">
            <span className="inline-flex items-center font-semibold text-emerald-600 dark:text-emerald-400">
              <TrendingDown className="w-3.5 h-3.5 mr-0.5" /> -8.4%
            </span>
            <span className="text-slate-400">caching savings</span>
          </div>
        </motion.div>
      </div>

      {/* Analytics & Model Distribution Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Usage Trend Chart */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
                AI Usage Overview
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Real-time inference requests and token consumption trends
              </p>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex bg-slate-100 dark:bg-slate-800/80 p-0.5 rounded-xl text-xs">
                <button
                  onClick={() => setActiveMetric('requests')}
                  className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                    activeMetric === 'requests'
                      ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                  }`}
                >
                  Requests
                </button>
                <button
                  onClick={() => setActiveMetric('tokens')}
                  className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                    activeMetric === 'tokens'
                      ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                  }`}
                >
                  Tokens
                </button>
                <button
                  onClick={() => setActiveMetric('cost')}
                  className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                    activeMetric === 'cost'
                      ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                  }`}
                >
                  Cost ($)
                </button>
              </div>

              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as any)}
                className="bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 rounded-xl px-2.5 py-1 text-xs text-slate-700 dark:text-slate-300 focus:outline-none"
              >
                <option value="7d">Last 7 Days</option>
                <option value="30d">Last 30 Days</option>
                <option value="90d">Quarter</option>
              </select>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
                <defs>
                  <linearGradient id="metricGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke={isDarkMode ? '#1E293B' : '#E2E8F0'}
                />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: isDarkMode ? '#94A3B8' : '#64748B', fontSize: 11 }}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: isDarkMode ? '#94A3B8' : '#64748B', fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDarkMode ? '#0F172A' : '#FFFFFF',
                    borderColor: isDarkMode ? '#334155' : '#CBD5E1',
                    borderRadius: '12px',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    color: isDarkMode ? '#F8FAFC' : '#0F172A',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey={activeMetric}
                  stroke="#2563EB"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#metricGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Model Workload Breakdown Pie */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
              Model Allocation
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Workload share by deployed AI model
            </p>
          </div>

          <div className="h-52 w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ANALYTICS_DATA.modelDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {ANALYTICS_DATA.modelDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDarkMode ? '#0F172A' : '#FFFFFF',
                    borderColor: isDarkMode ? '#334155' : '#CBD5E1',
                    borderRadius: '8px',
                    fontSize: '11px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 text-xs">
            {ANALYTICS_DATA.modelDistribution.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{item.name}</span>
                </div>
                <span className="text-slate-500 dark:text-slate-400 font-mono">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Action Tiles */}
      <div>
        <h2 className="text-base font-bold font-display text-slate-900 dark:text-white mb-3">
          Quick Launch Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((act) => {
            const Icon = act.icon;
            return (
              <div
                key={act.title}
                onClick={act.action}
                className="group p-5 rounded-2xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm hover:shadow-md hover:border-blue-500/50 cursor-pointer transition-all flex flex-col justify-between"
              >
                <div>
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${act.color} text-white flex items-center justify-center shadow-md mb-3 group-hover:scale-105 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {act.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {act.desc}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
                  <span>Launch</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Grid: Recent Projects & Activity Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Projects List */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
                Active Projects
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Pipelines and automated workspace workflows
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              onClick={() => setCurrentScreen('projects')}
            >
              View All
            </Button>
          </div>

          <div className="space-y-3">
            {projects.slice(0, 4).map((project) => (
              <div
                key={project.id}
                onClick={() => {
                  setSelectedProjectId(project.id);
                  setCurrentScreen('project-details');
                }}
                className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:bg-slate-50/80 dark:hover:bg-slate-850 cursor-pointer transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shrink-0">
                    <FolderKanban className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {project.name}
                      </h4>
                      <Badge variant="primary" size="sm">
                        {project.category}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 text-xs shrink-0">
                  <div className="text-right">
                    <span className="text-slate-400 block text-[10px]">Usage</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 font-mono">
                      {(project.tokensUsed / 1000).toFixed(0)}k tokens
                    </span>
                  </div>
                  <div className="flex -space-x-1.5">
                    {project.teamMembers.map((m, idx) => (
                      <img
                        key={idx}
                        src={m.avatar}
                        alt={m.name}
                        className="w-6 h-6 rounded-full ring-2 ring-white dark:ring-[#0E1524] object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Activity Stream */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
              Recent Activity
            </h2>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Live Stream
            </span>
          </div>

          <div className="space-y-4">
            {recentActivities.map((act) => {
              const Icon = act.icon;
              return (
                <div key={act.id} className="flex items-start gap-3">
                  <div className={`p-2 rounded-xl shrink-0 mt-0.5 ${act.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                      {act.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {act.desc}
                    </p>
                    <span className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {act.time}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
