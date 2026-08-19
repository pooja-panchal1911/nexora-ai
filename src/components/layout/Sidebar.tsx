import React from 'react';
import {
  LayoutDashboard,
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
  Bell,
  Settings,
  User,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Zap,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Logo } from '../common/Logo';
import { ScreenId } from '../../types';

interface NavItem {
  id: ScreenId;
  label: string;
  icon: React.ElementType;
  badge?: string;
}

export const Sidebar: React.FC = () => {
  const {
    currentScreen,
    setCurrentScreen,
    isSidebarCollapsed,
    setIsSidebarCollapsed,
    user,
    logout,
    notifications,
    setIsMobileNavOpen,
  } = useApp();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const coreTools: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'playground', label: 'AI Playground', icon: Sparkles, badge: 'v2.5' },
    { id: 'chat', label: 'AI Chat', icon: MessageSquare },
    { id: 'image-generator', label: 'Image Studio', icon: ImageIcon },
    { id: 'writing-assistant', label: 'Writing Copilot', icon: PenTool },
    { id: 'code-assistant', label: 'Code Assistant', icon: Code2 },
  ];

  const managementTools: NavItem[] = [
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'billing', label: 'Billing & Plans', icon: CreditCard },
    { id: 'integrations', label: 'Integrations', icon: Layers },
    { id: 'api-keys', label: 'API Keys', icon: Key },
  ];

  const systemTools: NavItem[] = [
    {
      id: 'notifications',
      label: 'Notifications',
      icon: Bell,
      badge: unreadCount > 0 ? `${unreadCount}` : undefined,
    },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'help-center', label: 'Help & Docs', icon: HelpCircle },
  ];

  const handleNavClick = (id: ScreenId) => {
    setCurrentScreen(id);
    setIsMobileNavOpen(false);
  };

  const renderNavGroup = (title: string, items: NavItem[]) => (
    <div className="space-y-1">
      {!isSidebarCollapsed && (
        <p className="px-3 text-[11px] font-semibold tracking-wider text-slate-600 dark:text-slate-400 uppercase mb-1.5 transition-colors">
          {title}
        </p>
      )}
      {items.map((item) => {
        const Icon = item.icon;
        const isActive =
          currentScreen === item.id ||
          (item.id === 'projects' && currentScreen === 'project-details');

        return (
          <button
            key={item.id}
            id={`nav-item-${item.id}`}
            onClick={() => handleNavClick(item.id)}
            title={isSidebarCollapsed ? item.label : undefined}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-150 relative group ${
              isActive
                ? 'bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400 font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800/60'
            }`}
          >
            <Icon
              className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${
                isActive ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500 dark:text-slate-400'
              }`}
            />
            {!isSidebarCollapsed && (
              <span className="truncate flex-1 text-left">{item.label}</span>
            )}
            {!isSidebarCollapsed && item.badge && (
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                  item.id === 'notifications'
                    ? 'bg-red-500 text-white'
                    : 'bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300'
                }`}
              >
                {item.badge}
              </span>
            )}
            {isActive && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-blue-600 dark:bg-blue-400 rounded-r-full" />
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <aside
      id="nexora-sidebar"
      className={`h-screen sticky top-0 bg-white dark:bg-[#0B0F19] border-r border-slate-200 dark:border-slate-800/80 flex flex-col justify-between transition-all duration-300 z-30 ${
        isSidebarCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div>
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-slate-800/80">
          <Logo
            size={isSidebarCollapsed ? 'sm' : 'md'}
            showWordmark={!isSidebarCollapsed}
            onClick={() => handleNavClick('dashboard')}
          />
          <button
            id="sidebar-collapse-toggle-btn"
            onClick={() => setIsSidebarCollapsed((prev) => !prev)}
            className="hidden lg:flex p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
            title={isSidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label="Toggle sidebar collapse"
          >
            {isSidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Navigation Sections */}
        <div className="p-3 space-y-5 overflow-y-auto max-h-[calc(100vh-175px)]">
          {renderNavGroup('AI Engine', coreTools)}
          {renderNavGroup('Workspace', managementTools)}
          {renderNavGroup('Preferences', systemTools)}
        </div>
      </div>

      {/* Footer Area with Token Meter & Profile */}
      <div className="p-3 border-t border-slate-200 dark:border-slate-800/80 space-y-2 bg-slate-50/50 dark:bg-slate-900/30">
        {!isSidebarCollapsed && (
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-transparent border border-blue-500/20 text-xs">
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-blue-500 fill-blue-500" />
                Pro Quota
              </span>
              <span className="text-[11px] text-blue-600 dark:text-blue-400 font-bold">
                {Math.round((user.tokensUsedThisMonth / user.tokenMonthlyQuota) * 100)}%
              </span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all"
                style={{
                  width: `${(user.tokensUsedThisMonth / user.tokenMonthlyQuota) * 100}%`,
                }}
              />
            </div>
            <div className="flex items-center justify-between mt-1 text-[10px] text-slate-600 dark:text-slate-400 font-medium">
              <span>1.25M used</span>
              <span>3M total</span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors">
          <button
            onClick={() => handleNavClick('profile')}
            className="flex items-center gap-2.5 min-w-0 text-left"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-500/30 shrink-0"
              referrerPolicy="no-referrer"
            />
            {!isSidebarCollapsed && (
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                  {user.name}
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                  {user.role}
                </p>
              </div>
            )}
          </button>

          {!isSidebarCollapsed && (
            <button
              id="sidebar-logout-btn"
              onClick={logout}
              className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors shrink-0"
              title="Logout"
              aria-label="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};
