import React, { useState } from 'react';
import {
  Key,
  Plus,
  Copy,
  Check,
  Eye,
  EyeOff,
  Trash2,
  ShieldCheck,
  Terminal,
  Clock,
  AlertTriangle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button, Badge, Modal } from '../components/common/UIComponents';
import { ApiKey } from '../types';

export const ApiKeys: React.FC = () => {
  const { apiKeys, addApiKey, revokeApiKey, addToast } = useApp();

  const [visibleKeyId, setVisibleKeyId] = useState<string | null>(null);
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);

  // Create Key Modal
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [keyName, setKeyName] = useState('');
  const [keyPermissions, setKeyPermissions] = useState<ApiKey['permissions']>('Full Access');
  const [keyExpiry, setKeyExpiry] = useState<string>('Never');

  // Code snippets tab
  const [activeCodeLang, setActiveCodeLang] = useState<'node' | 'python' | 'curl'>('node');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyName.trim()) return;

    const randomSuffix = Math.random().toString(36).substring(2, 10);
    const keyVal = `nx_live_${Math.random().toString(36).substring(2, 15)}_${randomSuffix}`;

    addApiKey({
      name: keyName,
      key: keyVal,
      created: 'Just now',
      lastUsed: 'Never',
      permissions: keyPermissions,
    });

    setKeyName('');
    setIsCreateOpen(false);
    addToast('API Key Generated', `Key "${keyName}" generated. Store it securely!`, 'success');
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKeyId(id);
    addToast('Copied', 'API Key copied to clipboard', 'info');
    setTimeout(() => setCopiedKeyId(null), 2000);
  };

  const codeSnippets = {
    node: `import { NexoraClient } from '@nexora/ai';

const nexora = new NexoraClient({
  apiKey: process.env.NEXORA_API_KEY, // nx_live_...
});

const response = await nexora.reasoning.generate({
  model: 'nexora-pro-v2.5',
  prompt: 'Synthesize architecture breakdown',
  temperature: 0.7,
});

console.log(response.output);`,
    python: `from nexora import NexoraClient
import os

client = NexoraClient(api_key=os.environ.get("NEXORA_API_KEY"))

response = client.reasoning.generate(
    model="nexora-pro-v2.5",
    prompt="Synthesize architecture breakdown",
    temperature=0.7
)

print(response.output)`,
    curl: `curl https://api.nexora.ai/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer nx_live_YOUR_KEY_HERE" \\
  -d '{
    "model": "nexora-pro-v2.5",
    "messages": [{"role": "user", "content": "Synthesize architecture breakdown"}]
  }'`,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              API Keys & Secret Credentials
            </h1>
            <Badge variant="emerald" size="sm">
              Production Gateway
            </Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Authenticate machine-to-machine requests to the NEXORA AI inference proxy securely.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            id="api-keys-create-btn"
            variant="primary"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setIsCreateOpen(true)}
          >
            Generate New Key
          </Button>
        </div>
      </div>

      {/* Security Warning Notice */}
      <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 flex items-start gap-3 text-xs text-amber-800 dark:text-amber-300">
        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
        <p>
          Do not expose your secret API keys in browser-side code or public client repositories. Always route requests through your authenticated backend gateway.
        </p>
      </div>

      {/* API Keys Table */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
        <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">
          Active Workspace Keys
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400">
                <th className="pb-3 font-semibold">Key Identifier</th>
                <th className="pb-3 font-semibold">Secret Key Token</th>
                <th className="pb-3 font-semibold">Scope</th>
                <th className="pb-3 font-semibold">Last Invocated</th>
                <th className="pb-3 font-semibold">Created</th>
                <th className="pb-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {apiKeys.map((k) => {
                const isRevealed = visibleKeyId === k.id;
                const displayKey = isRevealed
                  ? k.key
                  : `${k.key.slice(0, 10)}••••••••••••••••${k.key.slice(-4)}`;

                return (
                  <tr key={k.id} className="hover:bg-slate-50 dark:hover:bg-slate-850">
                    <td className="py-3.5 font-bold text-slate-900 dark:text-white">
                      {k.name}
                    </td>

                    <td className="py-3.5 font-mono text-slate-600 dark:text-slate-300">
                      <div className="flex items-center gap-2">
                        <span>{displayKey}</span>
                        <button
                          onClick={() => setVisibleKeyId(isRevealed ? null : k.id)}
                          className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                          title={isRevealed ? 'Hide secret' : 'Reveal secret'}
                        >
                          {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </td>

                    <td className="py-3.5">
                      <Badge variant="primary" size="sm">
                        {k.permissions}
                      </Badge>
                    </td>

                    <td className="py-3.5 font-mono text-slate-500 dark:text-slate-400 text-[11px]">
                      {k.lastUsed}
                    </td>

                    <td className="py-3.5 font-mono text-slate-500 dark:text-slate-400 text-[11px]">
                      {k.created}
                    </td>

                    <td className="py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleCopy(k.id, k.key)}
                          className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                          title="Copy Key"
                        >
                          {copiedKeyId === k.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                        <button
                          onClick={() => revokeApiKey(k.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                          title="Revoke Key"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Integration Code Quickstart */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-blue-500" />
            <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">
              Integration Code Quickstart
            </h3>
          </div>

          <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl text-xs">
            <button
              onClick={() => setActiveCodeLang('node')}
              className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                activeCodeLang === 'node'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs font-semibold'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              TypeScript / Node
            </button>
            <button
              onClick={() => setActiveCodeLang('python')}
              className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                activeCodeLang === 'python'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs font-semibold'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Python SDK
            </button>
            <button
              onClick={() => setActiveCodeLang('curl')}
              className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                activeCodeLang === 'curl'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-400 shadow-2xs font-semibold'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              cURL
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-slate-950 p-4 font-mono text-xs text-emerald-400 overflow-x-auto border border-slate-800">
          <pre>
            <code>{codeSnippets[activeCodeLang]}</code>
          </pre>
        </div>
      </div>

      {/* Create Key Modal */}
      <Modal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Generate Secret API Key"
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Key Name / Description
            </label>
            <input
              type="text"
              required
              value={keyName}
              onChange={(e) => setKeyName(e.target.value)}
              placeholder="e.g. Staging Kubernetes Worker Gateway"
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Permission Scope
              </label>
              <select
                value={keyPermissions}
                onChange={(e) => setKeyPermissions(e.target.value as any)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl p-2 text-xs text-slate-700 dark:text-slate-300"
              >
                <option value="Full Access">Full Access (Read + Write + Models)</option>
                <option value="Read Only">Read Only (Telemetry & Stats)</option>
                <option value="Model Restricted">Model Restricted (Inference Only)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Key Expiration
              </label>
              <select
                value={keyExpiry}
                onChange={(e) => setKeyExpiry(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl p-2 text-xs text-slate-700 dark:text-slate-300"
              >
                <option value="Never">Never Expire</option>
                <option value="30d">30 Days</option>
                <option value="90d">90 Days</option>
                <option value="1y">1 Year</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Button type="button" variant="outline" size="md" onClick={() => setIsCreateOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="md">
              Create Key
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
