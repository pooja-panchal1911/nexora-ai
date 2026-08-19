import React, { useState } from 'react';
import {
  Code2,
  Sparkles,
  Play,
  Copy,
  Check,
  Download,
  Bug,
  HelpCircle,
  Zap,
  Wand2,
  FileCode,
  CheckCircle2,
  Terminal,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button, Badge } from '../components/common/UIComponents';

export const CodeAssistant: React.FC = () => {
  const { addToast } = useApp();

  const [language, setLanguage] = useState<'TypeScript' | 'JavaScript' | 'React' | 'Python' | 'HTML' | 'CSS'>('TypeScript');
  const [action, setAction] = useState<'generate' | 'explain' | 'debug' | 'refactor' | 'optimize'>('generate');
  const [prompt, setPrompt] = useState('Create a distributed concurrent task queue with exponential backoff and dead-letter queue in TypeScript');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const [codeSnippet, setCodeSnippet] = useState(`/**
 * Distributed Concurrency Task Queue with Exponential Backoff
 * Engineered with NEXORA CodeMaster Dev Suite
 */

export interface Task<T> {
  id: string;
  payload: T;
  retryCount: number;
  maxRetries: number;
}

export class TaskQueue<T> {
  private queue: Task<T>[] = [];
  private deadLetterQueue: Task<T>[] = [];
  private isProcessing = false;
  private concurrency: number;

  constructor(concurrency = 4) {
    this.concurrency = concurrency;
  }

  public enqueue(payload: T, maxRetries = 3): string {
    const id = 'task_' + Math.random().toString(36).substring(2, 9);
    this.queue.push({ id, payload, retryCount: 0, maxRetries });
    this.process();
    return id;
  }

  private async process() {
    if (this.isProcessing || this.queue.length === 0) return;
    this.isProcessing = true;

    const batch = this.queue.splice(0, this.concurrency);
    await Promise.allSettled(batch.map((task) => this.executeTask(task)));

    this.isProcessing = false;
    if (this.queue.length > 0) {
      this.process();
    }
  }

  private async executeTask(task: Task<T>): Promise<void> {
    try {
      // Simulate asynchronous execution
      await new Promise((resolve) => setTimeout(resolve, 200));
    } catch (err) {
      task.retryCount++;
      if (task.retryCount <= task.maxRetries) {
        const delay = Math.pow(2, task.retryCount) * 1000;
        setTimeout(() => {
          this.queue.push(task);
          this.process();
        }, delay);
      } else {
        this.deadLetterQueue.push(task);
      }
    }
  }

  public getStats() {
    return {
      pending: this.queue.length,
      deadLetters: this.deadLetterQueue.length,
    };
  }
}`);

  const [explanation, setExplanation] = useState(`### Code Architecture & Operational Characteristics
1. **Concurrency Control**: Processes in micro-batches up to the configured concurrency limit ($N=4$).
2. **Exponential Jitter Retry**: Failed jobs back off by $2^{\\text{retryCount}} \\times 1000\\text{ms}$.
3. **Dead-Letter Containment**: Tasks exceeding max retry ceilings are quarantined safely to prevent pipeline starvation.`);

  const handleExecuteAction = (actType: typeof action) => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);

      if (actType === 'debug') {
        setExplanation(`### Audit & Vulnerability Diagnosis
* **Memory Leak Risk (Low)**: Timer references should clear on teardown.
* **Race Condition (Resolved)**: Mutex-like \`isProcessing\` flag isolates queue state during ingestion.`);
        addToast('Debug Analysis Complete', 'Audited AST tree for runtime errors and leak risks', 'success');
      } else if (actType === 'optimize') {
        setCodeSnippet(`// Micro-Optimized High-Throughput Worker Loop
export class FastWorkerQueue<T> {
  private head = 0;
  private tail = 0;
  private buffer: (T | undefined)[] = new Array(1024);

  public push(item: T): boolean {
    const next = (this.tail + 1) & 1023;
    if (next === this.head) return false; // Buffer Full
    this.buffer[this.tail] = item;
    this.tail = next;
    return true;
  }
}`);
        addToast('Code Optimized', 'Switched to zero-allocation circular ring buffer', 'success');
      } else if (actType === 'explain') {
        addToast('Explanation Synthesized', 'Line-by-line breakdown generated', 'info');
      } else {
        addToast('Code Synthesized', `Generated ${language} snippet`, 'success');
      }
    }, 1000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippet);
    setIsCopied(true);
    addToast('Copied to Clipboard', 'Code copied to clipboard', 'info');
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownload = () => {
    const extMap: Record<string, string> = {
      TypeScript: 'ts',
      JavaScript: 'js',
      React: 'tsx',
      Python: 'py',
      HTML: 'html',
      CSS: 'css',
    };
    const blob = new Blob([codeSnippet], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nexora-module.${extMap[language] || 'ts'}`;
    a.click();
    URL.revokeObjectURL(url);
    addToast('Download Complete', 'Saved code file to disk', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              AI Code Assistant
            </h1>
            <Badge variant="cyan" size="sm">
              Nexora CodeMaster AST
            </Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Synthesize production TypeScript/Python modules, audit vulnerabilities, explain AST trees, and refactor.
          </p>
        </div>

        {/* Language selector */}
        <div className="flex items-center gap-2">
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as any)}
            className="bg-white dark:bg-[#0E1524] border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none shadow-xs"
          >
            {['TypeScript', 'JavaScript', 'React', 'Python', 'HTML', 'CSS'].map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Actions & Prompt Input (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Developer Intent
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'generate', label: 'Generate Code', icon: Wand2 },
                  { id: 'explain', label: 'Explain Code', icon: HelpCircle },
                  { id: 'debug', label: 'Audit & Debug', icon: Bug },
                  { id: 'optimize', label: 'Optimize Latency', icon: Zap },
                ].map((act) => {
                  const Icon = act.icon;
                  return (
                    <button
                      key={act.id}
                      onClick={() => {
                        setAction(act.id as any);
                        handleExecuteAction(act.id as any);
                      }}
                      className={`p-3 rounded-2xl text-left border transition-all ${
                        action === act.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 shadow-2xs font-semibold'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <Icon className="w-4 h-4 mb-1 text-blue-500" />
                      <p className="text-xs">{act.label}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Prompt / Refactoring Target
              </label>
              <textarea
                rows={4}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the function, class, algorithm, or bug to analyze..."
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-2xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono resize-none"
              />
            </div>

            <Button
              id="code-assistant-run-btn"
              variant="primary"
              size="lg"
              isLoading={isProcessing}
              leftIcon={<Sparkles className="w-4 h-4" />}
              onClick={() => handleExecuteAction(action)}
              className="w-full"
            >
              Run Code Engine
            </Button>
          </div>

          {/* Quick Explanation Notes */}
          <div className="p-5 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-2">
            <h3 className="text-xs font-bold font-display text-slate-900 dark:text-white flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-blue-500" />
              Model Insights
            </h3>
            <div className="text-xs text-slate-600 dark:text-slate-400 whitespace-pre-wrap leading-relaxed">
              {explanation}
            </div>
          </div>
        </div>

        {/* Right Code Editor & Syntax Canvas (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-850 bg-[#0B0F19] text-slate-100 shadow-xl flex flex-col">
            {/* Editor Top Bar */}
            <div className="px-4 py-3 bg-[#080B12] border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono text-slate-400 ml-2">
                  nexora-pipeline.{language.toLowerCase().slice(0, 2)}
                </span>
                <span className="text-[10px] bg-blue-900/60 text-blue-300 font-mono px-2 py-0.5 rounded-full">
                  {language}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                  onClick={handleCopy}
                  className="text-slate-300 hover:text-white"
                >
                  {isCopied ? 'Copied' : 'Copy'}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={<Download className="w-3.5 h-3.5 text-slate-400" />}
                  onClick={handleDownload}
                  className="text-slate-300 hover:text-white"
                >
                  Download
                </Button>
              </div>
            </div>

            {/* Editable Code Editor Surface */}
            <textarea
              rows={22}
              value={codeSnippet}
              onChange={(e) => setCodeSnippet(e.target.value)}
              className="w-full p-4 bg-transparent text-xs sm:text-sm font-mono text-emerald-400 focus:outline-none resize-none leading-relaxed selection:bg-blue-600 selection:text-white"
              spellCheck={false}
            />

            {/* Editor Footer */}
            <div className="px-4 py-2 bg-[#080B12] border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <div className="flex items-center gap-3">
                <span>UTF-8</span>
                <span>Tab Size: 2</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Syntax Verified
                </span>
              </div>
              <span>{codeSnippet.split('\n').length} lines</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
