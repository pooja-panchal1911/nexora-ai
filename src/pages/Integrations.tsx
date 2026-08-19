import React, { useState } from 'react';
import {
  Layers,
  Search,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Settings as SettingsIcon,
  Plus,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button, Badge, Modal } from '../components/common/UIComponents';
import { Integration } from '../types';

export const Integrations: React.FC = () => {
  const { integrations, toggleIntegration, addToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [configModalIntegration, setConfigModalIntegration] = useState<Integration | null>(null);
  const [webhookUrl, setWebhookUrl] = useState('https://api.yourdomain.com/webhooks/nexora');

  const categories = ['All', 'Developer', 'Communication', 'Productivity', 'Design'];

  const filteredIntegrations = integrations.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleToggle = (item: Integration) => {
    toggleIntegration(item.id);
    if (!item.connected) {
      addToast('Integration Connected', `${item.name} connected successfully`, 'success');
    } else {
      addToast('Integration Disconnected', `${item.name} unlinked`, 'info');
    }
  };

  const handleSaveConfig = () => {
    setConfigModalIntegration(null);
    addToast('Configuration Saved', 'Webhook endpoints updated', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              Integrations & Connectors
            </h1>
            <Badge variant="cyan" size="sm">
              {integrations.filter((i) => i.connected).length} Active
            </Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Connect NEXORA AI models directly into your GitHub repos, Slack channels, Linear issues, and IDEs.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="p-4 rounded-2xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search integrations..."
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredIntegrations.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 flex items-center justify-center p-2.5 shadow-2xs">
                  <img src={item.icon} alt={item.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                </div>
                <Badge
                  variant={item.connected ? 'emerald' : 'slate'}
                  size="sm"
                  dot={item.connected}
                >
                  {item.connected ? 'Connected' : 'Not Connected'}
                </Badge>
              </div>

              <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                {item.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                {item.description}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              {item.connected ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<SettingsIcon className="w-3.5 h-3.5" />}
                    onClick={() => setConfigModalIntegration(item)}
                  >
                    Configure
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleToggle(item)}
                  >
                    Disconnect
                  </Button>
                </>
              ) : (
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<Plus className="w-3.5 h-3.5" />}
                  onClick={() => handleToggle(item)}
                  className="w-full justify-center"
                >
                  Connect Service
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Configuration Modal */}
      {configModalIntegration && (
        <Modal
          isOpen={!!configModalIntegration}
          onClose={() => setConfigModalIntegration(null)}
          title={`Configure ${configModalIntegration.name} Integration`}
        >
          <div className="space-y-4">
            <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs text-blue-700 dark:text-blue-300">
              Sync autonomous events and stream token payloads directly to your infrastructure.
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Target Webhook URL
              </label>
              <input
                type="text"
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Event Subscriptions
              </label>
              <div className="space-y-2 text-xs">
                {['model.completion.success', 'quota.threshold.exceeded', 'project.created'].map((evt) => (
                  <label key={evt} className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="rounded text-blue-600" />
                    <span className="font-mono text-slate-700 dark:text-slate-300">{evt}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <Button variant="outline" size="md" onClick={() => setConfigModalIntegration(null)}>
                Cancel
              </Button>
              <Button variant="primary" size="md" onClick={handleSaveConfig}>
                Save Settings
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
