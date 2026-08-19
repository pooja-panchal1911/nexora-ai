import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  Moon,
  Sun,
  Shield,
  Cpu,
  Bell,
  Trash2,
  CheckCircle2,
  Sliders,
  Globe,
  Lock,
  Smartphone,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button, Badge } from '../components/common/UIComponents';

export const Settings: React.FC = () => {
  const { isDarkMode, toggleTheme, addToast } = useApp();

  const [activeTab, setActiveTab] = useState<
    'general' | 'appearance' | 'models' | 'notifications' | 'security' | 'danger'
  >('general');

  // General Settings State
  const [workspaceName, setWorkspaceName] = useState('NEXORA AI Enterprise Workspace');
  const [timezone, setTimezone] = useState('America/Los_Angeles (PST)');
  const [language, setLanguage] = useState('English (US)');

  // Model Defaults State
  const [defaultModel, setDefaultModel] = useState('nexora-pro');
  const [defaultTemp, setDefaultTemp] = useState(0.7);
  const [contentSafety, setContentSafety] = useState('Strict Enterprise');

  // Notification toggles
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [tokenThresholdAlerts, setTokenThresholdAlerts] = useState(true);
  const [marketingUpdates, setMarketingUpdates] = useState(false);

  // Security
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  const handleSave = () => {
    addToast('Preferences Saved', 'Workspace configuration updated successfully', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              Workspace Settings
            </h1>
            <Badge variant="primary" size="sm">
              Configuration
            </Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Configure system defaults, inference constraints, security policies, and theme modes.
          </p>
        </div>

        <Button variant="primary" size="md" onClick={handleSave}>
          Save All Changes
        </Button>
      </div>

      {/* Settings Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-1 overflow-x-auto">
        {[
          { id: 'general', label: 'General', icon: Globe },
          { id: 'appearance', label: 'Appearance', icon: Sun },
          { id: 'models', label: 'AI Model Engine', icon: Cpu },
          { id: 'notifications', label: 'Notifications', icon: Bell },
          { id: 'security', label: 'Security & 2FA', icon: Shield },
          { id: 'danger', label: 'Danger Zone', icon: Trash2 },
        ].map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="max-w-3xl">
        {activeTab === 'general' && (
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
            <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
              General Organization Settings
            </h2>

            <div className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Workspace Display Name
                </label>
                <input
                  type="text"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    System Timezone
                  </label>
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl p-2 text-xs text-slate-700 dark:text-slate-300"
                  >
                    <option value="America/Los_Angeles (PST)">America/Los_Angeles (PST / UTC-8)</option>
                    <option value="America/New_York (EST)">America/New_York (EST / UTC-5)</option>
                    <option value="Europe/London (GMT)">Europe/London (GMT / UTC+0)</option>
                    <option value="Asia/Tokyo (JST)">Asia/Tokyo (JST / UTC+9)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Default Interface Language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl p-2 text-xs text-slate-700 dark:text-slate-300"
                  >
                    <option value="English (US)">English (United States)</option>
                    <option value="German (DE)">German (Deutsch)</option>
                    <option value="French (FR)">French (Français)</option>
                    <option value="Japanese (JA)">Japanese (日本語)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'appearance' && (
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
            <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
              Interface Theme & Visual Mode
            </h2>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div
                onClick={() => {
                  if (isDarkMode) toggleTheme();
                }}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  !isDarkMode
                    ? 'border-blue-500 bg-blue-50/50 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900'
                }`}
              >
                <Sun className="w-5 h-5 text-amber-500 mb-2" />
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Light Mode</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">High-contrast daytime clarity</p>
              </div>

              <div
                onClick={() => {
                  if (!isDarkMode) toggleTheme();
                }}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  isDarkMode
                    ? 'border-blue-500 bg-blue-950/40 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900'
                }`}
              >
                <Moon className="w-5 h-5 text-blue-400 mb-2" />
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">Dark Mode</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">Deep luxury OLED eye protection</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'models' && (
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
            <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
              Default Inference Parameters
            </h2>

            <div className="space-y-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Default Reasoning Model
                </label>
                <select
                  value={defaultModel}
                  onChange={(e) => setDefaultModel(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl p-2 text-xs text-slate-700 dark:text-slate-300"
                >
                  <option value="nexora-pro">Nexora Pro v2.5 (High-Context Flagship)</option>
                  <option value="nexora-fast">Nexora Fast v1.4 (Sub-100ms Micro)</option>
                  <option value="nexora-coder">Nexora CodeMaster (AST Syntax Specialized)</option>
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Global Default Temperature ({defaultTemp})
                  </span>
                </div>
                <input
                  type="range"
                  min="0.0"
                  max="1.2"
                  step="0.05"
                  value={defaultTemp}
                  onChange={(e) => setDefaultTemp(parseFloat(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Content Governance Policy
                </label>
                <select
                  value={contentSafety}
                  onChange={(e) => setContentSafety(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl p-2 text-xs text-slate-700 dark:text-slate-300"
                >
                  <option value="Strict Enterprise">Strict Enterprise (PII Sanitization + Zero Retention)</option>
                  <option value="Standard">Standard Compliance</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notifications' && (
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
            <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
              Notification Channels
            </h2>

            <div className="space-y-3 pt-2">
              <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer">
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Email Digest & Alerts</p>
                  <p className="text-[11px] text-slate-500">Send critical errors and weekly usage summaries</p>
                </div>
                <input
                  type="checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer">
                <div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white">Token Quota Ceiling (80% & 95%)</p>
                  <p className="text-[11px] text-slate-500">Real-time alerts when monthly compute reaches threshold</p>
                </div>
                <input
                  type="checkbox"
                  checked={tokenThresholdAlerts}
                  onChange={(e) => setTokenThresholdAlerts(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600"
                />
              </label>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
            <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
              Authentication & Enterprise Security
            </h2>

            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white">Two-Factor Authentication (2FA)</h4>
                    <p className="text-[11px] text-slate-500">Require TOTP hardware token on login</p>
                  </div>
                </div>
                <Button
                  variant={twoFactorEnabled ? 'outline' : 'primary'}
                  size="sm"
                  onClick={() => {
                    setTwoFactorEnabled(!twoFactorEnabled);
                    addToast('Security Updated', twoFactorEnabled ? '2FA disabled' : '2FA activated', 'info');
                  }}
                >
                  {twoFactorEnabled ? 'Configured (Active)' : 'Enable 2FA'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'danger' && (
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-red-200 dark:border-red-950/80 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
              <AlertTriangle className="w-5 h-5" />
              <h2 className="text-base font-bold font-display">Danger Zone</h2>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Irreversible actions that purge model datasets, API keys, and workspace resources.
            </p>

            <div className="pt-3 border-t border-red-100 dark:border-red-900/40 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Delete Workspace</p>
                <p className="text-[11px] text-slate-500">Purges all telemetry, projects, and active team seats</p>
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={() => addToast('Action Blocked', 'Contact enterprise support to delete primary workspace', 'warning')}
              >
                Delete Workspace
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
