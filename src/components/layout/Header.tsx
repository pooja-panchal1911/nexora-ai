import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Bell,
  Sun,
  Moon,
  HelpCircle,
  Menu,
  Sparkles,
  User,
  Settings,
  CreditCard,
  LogOut,
  Check,
  Zap,
  Plus,
  ArrowRight,
  Monitor,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Button, Badge } from '../common/UIComponents';

export const Header: React.FC = () => {
  const {
    currentScreen,
    setCurrentScreen,
    theme,
    setTheme,
    user,
    logout,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    setIsCommandPaletteOpen,
    setIsMobileNavOpen,
    createNewChat,
    addToast,
  } = useApp();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);
  const themeMenuRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target as Node)) {
        setIsThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getPageTitle = () => {
    const map: Record<string, { title: string; subtitle: string }> = {
      dashboard: { title: 'Dashboard', subtitle: 'Overview & workspace health' },
      playground: { title: 'AI Playground', subtitle: 'Multi-model reasoning canvas' },
      chat: { title: 'AI Chat', subtitle: 'Conversational assistant' },
      'image-generator': { title: 'Image Studio', subtitle: 'Generative visual assets' },
      'writing-assistant': { title: 'Writing Copilot', subtitle: 'Campaign & copy generation' },
      'code-assistant': { title: 'Code Assistant', subtitle: 'Developer intelligence suite' },
      projects: { title: 'Projects', subtitle: 'Workspaces & pipelines' },
      'project-details': { title: 'Project Details', subtitle: 'Deep dive & analytics' },
      analytics: { title: 'Analytics', subtitle: 'Token telemetry & costs' },
      team: { title: 'Team Management', subtitle: 'Seats, roles & permissions' },
      billing: { title: 'Billing & Plans', subtitle: 'Invoices & subscription' },
      integrations: { title: 'Integrations', subtitle: 'Connected services & webhooks' },
      'api-keys': { title: 'API Keys', subtitle: 'Production credentials & secrets' },
      notifications: { title: 'Notifications', subtitle: 'System & workspace alerts' },
      settings: { title: 'Settings', subtitle: 'Configuration & preferences' },
      profile: { title: 'User Profile', subtitle: 'Personal credentials & bio' },
      'help-center': { title: 'Help & Docs', subtitle: 'Guides, FAQs & support' },
    };
    return map[currentScreen] || { title: 'NEXORA AI', subtitle: 'Intelligence workspace' };
  };

  const { title, subtitle } = getPageTitle();

  return (
    <header
      id="nexora-top-header"
      className="h-16 sticky top-0 z-20 bg-white/80 dark:bg-[#0B0F19]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 px-4 sm:px-6 flex items-center justify-between gap-4 transition-colors"
    >
      {/* Left: Mobile Toggle & Breadcrumbs */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          id="mobile-menu-toggle-btn"
          onClick={() => setIsMobileNavOpen(true)}
          className="lg:hidden p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label="Open mobile menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:flex flex-col min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-base font-bold font-display text-slate-900 dark:text-white truncate">
              {title}
            </h1>
            <span className="text-xs text-slate-400 dark:text-slate-500 hidden md:inline">/</span>
            <span className="text-xs text-slate-500 dark:text-slate-400 hidden md:inline truncate">
              {subtitle}
            </span>
          </div>
        </div>
      </div>

      {/* Center: Command Palette Trigger */}
      <div className="flex-1 max-w-md mx-2">
        <button
          id="global-search-trigger"
          onClick={() => setIsCommandPaletteOpen(true)}
          className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800/80 dark:hover:bg-slate-800 border border-slate-200/80 dark:border-slate-700/60 text-slate-500 dark:text-slate-400 text-xs transition-colors"
        >
          <div className="flex items-center gap-2 truncate">
            <Search className="w-4 h-4 shrink-0 text-slate-400" />
            <span className="truncate">Search AI tools, projects, docs...</span>
          </div>
          <div className="hidden sm:flex items-center gap-1 font-mono text-[10px] bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-slate-500 shadow-2xs shrink-0">
            <span>⌘</span>
            <span>K</span>
          </div>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Quick Action Button */}
        <Button
          id="header-quick-action-btn"
          size="sm"
          variant="primary"
          leftIcon={<Plus className="w-3.5 h-3.5" />}
          onClick={() => {
            createNewChat();
            setCurrentScreen('chat');
            addToast('New AI Chat', 'Created a fresh chat session', 'info');
          }}
          className="hidden md:inline-flex"
        >
          New Chat
        </Button>

        {/* Theme Switcher Dropdown */}
        <div className="relative" ref={themeMenuRef}>
          <button
            id="theme-dropdown-btn"
            onClick={() => setIsThemeMenuOpen(!isThemeMenuOpen)}
            className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Theme preferences"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Moon className="w-4 h-4 text-blue-400" />
            ) : theme === 'light' ? (
              <Sun className="w-4 h-4 text-amber-500" />
            ) : (
              <Monitor className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {isThemeMenuOpen && (
            <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 py-1 z-30 text-xs">
              <button
                onClick={() => {
                  setTheme('light');
                  setIsThemeMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 ${
                  theme === 'light' ? 'text-blue-600 font-semibold' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Sun className="w-3.5 h-3.5 text-amber-500" /> Light
                </span>
                {theme === 'light' && <Check className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => {
                  setTheme('dark');
                  setIsThemeMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 ${
                  theme === 'dark' ? 'text-blue-400 font-semibold' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Moon className="w-3.5 h-3.5 text-blue-400" /> Dark
                </span>
                {theme === 'dark' && <Check className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => {
                  setTheme('system');
                  setIsThemeMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 ${
                  theme === 'system' ? 'text-blue-500 font-semibold' : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Monitor className="w-3.5 h-3.5 text-slate-400" /> System
                </span>
                {theme === 'system' && <Check className="w-3.5 h-3.5" />}
              </button>
            </div>
          )}
        </div>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            id="notifications-bell-btn"
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="relative p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Notifications"
            aria-label="View notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-[#0B0F19]" />
            )}
          </button>

          {isNotifOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-3 z-30">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <Badge variant="danger" size="sm">
                      {unreadCount} new
                    </Badge>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsAsRead}
                    className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="space-y-1.5 max-h-72 overflow-y-auto">
                {notifications.slice(0, 4).map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => {
                      markNotificationAsRead(notif.id);
                      if (notif.actionUrl) {
                        setCurrentScreen(notif.actionUrl as any);
                        setIsNotifOpen(false);
                      }
                    }}
                    className={`p-2.5 rounded-xl cursor-pointer transition-colors text-xs flex items-start gap-2.5 ${
                      notif.read
                        ? 'opacity-70 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                        : 'bg-blue-50/70 dark:bg-blue-950/30 hover:bg-blue-100/50'
                    }`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                        notif.read ? 'bg-slate-300 dark:bg-slate-600' : 'bg-blue-600'
                      }`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-900 dark:text-white truncate">
                        {notif.title}
                      </p>
                      <p className="text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-2">
                        {notif.message}
                      </p>
                      <span className="text-[10px] text-slate-400 mt-1 block">
                        {notif.timestamp}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 mt-2 border-t border-slate-100 dark:border-slate-800 text-center">
                <button
                  onClick={() => {
                    setCurrentScreen('notifications');
                    setIsNotifOpen(false);
                  }}
                  className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                >
                  View all notifications <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Help Center quick button */}
        <button
          id="help-center-header-btn"
          onClick={() => setCurrentScreen('help-center')}
          className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors hidden sm:inline-flex"
          title="Help & Documentation"
          aria-label="Help and Documentation"
        >
          <HelpCircle className="w-4 h-4" />
        </button>

        {/* User Avatar Menu */}
        <div className="relative" ref={userMenuRef}>
          <button
            id="user-profile-header-btn"
            onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="User account menu"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-500/40"
              referrerPolicy="no-referrer"
            />
          </button>

          {isUserMenuOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-2 z-30 text-xs">
              <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                <p className="font-bold text-slate-900 dark:text-white truncate">
                  {user.name}
                </p>
                <p className="text-slate-500 dark:text-slate-400 truncate text-[11px]">
                  {user.email}
                </p>
                <div className="mt-1.5">
                  <Badge variant="primary" size="sm">
                    {user.tier} Plan
                  </Badge>
                </div>
              </div>

              <button
                onClick={() => {
                  setCurrentScreen('profile');
                  setIsUserMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-left"
              >
                <User className="w-4 h-4 text-slate-400" />
                <span>My Profile</span>
              </button>

              <button
                onClick={() => {
                  setCurrentScreen('settings');
                  setIsUserMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-left"
              >
                <Settings className="w-4 h-4 text-slate-400" />
                <span>Settings</span>
              </button>

              <button
                onClick={() => {
                  setCurrentScreen('billing');
                  setIsUserMenuOpen(false);
                }}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-left"
              >
                <CreditCard className="w-4 h-4 text-slate-400" />
                <span>Billing & Upgrades</span>
              </button>

              <div className="border-t border-slate-100 dark:border-slate-800 mt-1 pt-1">
                <button
                  id="user-menu-logout-btn"
                  onClick={() => {
                    setIsUserMenuOpen(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 text-left font-medium"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
