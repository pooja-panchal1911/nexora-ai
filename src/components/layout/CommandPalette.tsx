import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Sparkles,
  MessageSquare,
  Image as ImageIcon,
  PenTool,
  Code2,
  FolderKanban,
  BarChart3,
  Users,
  CreditCard,
  Layers,
  Key,
  Settings,
  User,
  HelpCircle,
  ArrowRight,
  Command,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ScreenId } from '../../types';

interface CommandItem {
  id: string;
  title: string;
  category: 'Navigation' | 'Actions' | 'Projects' | 'AI Tools';
  icon: React.ElementType;
  screen?: ScreenId;
  action?: () => void;
  keywords: string[];
}

export const CommandPalette: React.FC = () => {
  const {
    isCommandPaletteOpen,
    setIsCommandPaletteOpen,
    setCurrentScreen,
    projects,
    setSelectedProjectId,
    createNewChat,
    setTheme,
    theme,
    addToast,
  } = useApp();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isCommandPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isCommandPaletteOpen]);

  const items: CommandItem[] = [
    // AI Tools
    {
      id: 'cmd-playground',
      title: 'Open Multi-Model AI Playground',
      category: 'AI Tools',
      icon: Sparkles,
      screen: 'playground',
      keywords: ['playground', 'gemini', 'gpt', 'models', 'prompt', 'run'],
    },
    {
      id: 'cmd-chat-new',
      title: 'Start New AI Conversation',
      category: 'AI Tools',
      icon: MessageSquare,
      action: () => {
        createNewChat();
        setCurrentScreen('chat');
      },
      keywords: ['chat', 'new chat', 'conversation', 'assistant', 'ask'],
    },
    {
      id: 'cmd-image-gen',
      title: 'Open AI Image Studio',
      category: 'AI Tools',
      icon: ImageIcon,
      screen: 'image-generator',
      keywords: ['image', 'photo', 'render', 'diffusion', 'art', 'graphics'],
    },
    {
      id: 'cmd-writing',
      title: 'Launch Writing Copilot',
      category: 'AI Tools',
      icon: PenTool,
      screen: 'writing-assistant',
      keywords: ['write', 'blog', 'email', 'copywriting', 'seo', 'content'],
    },
    {
      id: 'cmd-code',
      title: 'Open AI Code Assistant',
      category: 'AI Tools',
      icon: Code2,
      screen: 'code-assistant',
      keywords: ['code', 'debug', 'typescript', 'python', 'react', 'refactor'],
    },

    // Navigation
    {
      id: 'cmd-dashboard',
      title: 'Go to Main Dashboard',
      category: 'Navigation',
      icon: Sparkles,
      screen: 'dashboard',
      keywords: ['dashboard', 'home', 'overview', 'stats', 'metrics'],
    },
    {
      id: 'cmd-analytics',
      title: 'View Detailed Usage Analytics',
      category: 'Navigation',
      icon: BarChart3,
      screen: 'analytics',
      keywords: ['analytics', 'tokens', 'cost', 'latency', 'chart', 'graphs'],
    },
    {
      id: 'cmd-projects',
      title: 'View All Projects',
      category: 'Navigation',
      icon: FolderKanban,
      screen: 'projects',
      keywords: ['projects', 'workspace', 'pipelines'],
    },
    {
      id: 'cmd-team',
      title: 'Manage Team & Permissions',
      category: 'Navigation',
      icon: Users,
      screen: 'team',
      keywords: ['team', 'members', 'invite', 'rbac', 'roles'],
    },
    {
      id: 'cmd-billing',
      title: 'Billing & Plan Upgrade',
      category: 'Navigation',
      icon: CreditCard,
      screen: 'billing',
      keywords: ['billing', 'invoice', 'plan', 'pricing', 'pro', 'upgrade'],
    },
    {
      id: 'cmd-integrations',
      title: 'Explore Integrations & Webhooks',
      category: 'Navigation',
      icon: Layers,
      screen: 'integrations',
      keywords: ['integrations', 'github', 'slack', 'notion', 'zapier'],
    },
    {
      id: 'cmd-api-keys',
      title: 'Manage API Secret Keys',
      category: 'Navigation',
      icon: Key,
      screen: 'api-keys',
      keywords: ['api', 'keys', 'secrets', 'bearer', 'tokens', 'jwt'],
    },
    {
      id: 'cmd-settings',
      title: 'Workspace Settings',
      category: 'Navigation',
      icon: Settings,
      screen: 'settings',
      keywords: ['settings', 'preferences', 'security', 'theme'],
    },
    {
      id: 'cmd-profile',
      title: 'View Personal Profile',
      category: 'Navigation',
      icon: User,
      screen: 'profile',
      keywords: ['profile', 'avatar', 'account', 'bio'],
    },
    {
      id: 'cmd-help',
      title: 'Documentation & Help Center',
      category: 'Navigation',
      icon: HelpCircle,
      screen: 'help-center',
      keywords: ['help', 'docs', 'support', 'faq', 'guide'],
    },

    // Actions
    {
      id: 'cmd-theme-toggle',
      title: `Switch Theme (Currently ${theme})`,
      category: 'Actions',
      icon: Zap,
      action: () => {
        const nextTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(nextTheme);
        addToast('Theme Updated', `Switched to ${nextTheme} mode`, 'info');
      },
      keywords: ['theme', 'dark mode', 'light mode', 'switch'],
    },

    // Dynamic Project Links
    ...projects.map((p) => ({
      id: `cmd-proj-${p.id}`,
      title: `Project: ${p.name}`,
      category: 'Projects' as const,
      icon: FolderKanban,
      action: () => {
        setSelectedProjectId(p.id);
        setCurrentScreen('project-details');
      },
      keywords: ['project', p.name.toLowerCase(), p.category.toLowerCase()],
    })),
  ];

  const filteredItems = items.filter((item) => {
    if (!query) return true;
    const lower = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(lower) ||
      item.category.toLowerCase().includes(lower) ||
      item.keywords.some((k) => k.includes(lower))
    );
  });

  const handleSelect = (item: CommandItem) => {
    setIsCommandPaletteOpen(false);
    if (item.action) {
      item.action();
    } else if (item.screen) {
      setCurrentScreen(item.screen);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        handleSelect(filteredItems[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      setIsCommandPaletteOpen(false);
    }
  };

  return (
    <AnimatePresence>
      {isCommandPaletteOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCommandPaletteOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.15 }}
            className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-10"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search commands, AI tools, projects, settings... (Use ↑↓ to navigate)"
                className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
                <Command className="w-3 h-3" />
                <span>ESC</span>
              </div>
            </div>

            {/* Results List */}
            <div className="max-h-[380px] overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <div className="py-12 text-center text-slate-500 dark:text-slate-400">
                  <p className="text-sm font-medium">No commands or tools found for &quot;{query}&quot;</p>
                  <p className="text-xs mt-1 text-slate-400">Try searching for &quot;chat&quot;, &quot;image&quot;, &quot;tokens&quot;, or &quot;project&quot;</p>
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredItems.map((item, idx) => {
                    const Icon = item.icon;
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelect(item)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-colors text-left ${
                          isSelected
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className={`p-1.5 rounded-lg ${
                              isSelected
                                ? 'bg-white/20 text-white'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="truncate">
                            <span className="font-medium">{item.title}</span>
                            <span
                              className={`ml-2 text-xs font-normal opacity-70 ${
                                isSelected ? 'text-blue-100' : 'text-slate-400'
                              }`}
                            >
                              ({item.category})
                            </span>
                          </div>
                        </div>
                        {isSelected && <ArrowRight className="w-4 h-4 shrink-0 text-white" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-3">
                <span>Navigate: <kbd className="font-semibold text-slate-700 dark:text-slate-300">↑↓</kbd></span>
                <span>Select: <kbd className="font-semibold text-slate-700 dark:text-slate-300">Enter</kbd></span>
                <span>Close: <kbd className="font-semibold text-slate-700 dark:text-slate-300">Esc</kbd></span>
              </div>
              <span className="font-semibold text-blue-600 dark:text-blue-400 font-display">NEXORA AI Command</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
