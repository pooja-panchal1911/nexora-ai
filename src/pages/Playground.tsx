import React, { useState, useRef } from 'react';
import {
  Sparkles,
  Cpu,
  Zap,
  Eye,
  Code2,
  FileText,
  Languages,
  Scissors,
  Send,
  Paperclip,
  Image as ImageIcon,
  Mic,
  MicOff,
  Copy,
  Check,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
  Download,
  Bookmark,
  ChevronDown,
  Sliders,
  History,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button, Badge } from '../components/common/UIComponents';
import { AI_MODELS } from '../data/mockData';
import { AiModelId } from '../types';

export const Playground: React.FC = () => {
  const { addToast } = useApp();

  const [selectedModel, setSelectedModel] = useState<AiModelId>('nexora-pro');
  const [selectedTool, setSelectedTool] = useState<
    'chat' | 'writer' | 'summarizer' | 'coder' | 'translator'
  >('chat');

  const [prompt, setPrompt] = useState(
    'Analyze the architectural trade-offs between monolithic REST gateways and distributed event-driven gRPC microservices for high-concurrency enterprise workloads.'
  );
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(2048);
  const [topP, setTopP] = useState(0.95);

  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState(
    `### Architectural Analysis: Distributed gRPC Microservices vs. Unified REST Gateways

When architecting high-throughput enterprise systems handling $>100,000$ RPS, the fundamental architectural tensions revolve around serialization overhead, connection pooling, schema governance, and operational observability.

#### 1. Transport & Wire Protocol Efficiency
* **gRPC (HTTP/2 + Protocol Buffers)**: Employs binary serialization with binary framing and multiplexed bidirectional streams over a single TCP connection. This reduces payload size by **$40\\% - 60\\%$** compared to JSON stringification.
* **REST (HTTP/1.1 or HTTP/2 + JSON)**: Human-readable text format with higher serialization CPU overhead. Suffers from head-of-line blocking on older proxies if HTTP/2 is improperly terminated.

#### 2. Schema Rigor & Contract Governance
* **Protocol Buffers (.proto)**: Strict compile-time contract enforcement across polyglot microservices (Go, Java, Rust, TypeScript). Eliminates breaking schema mutations early in CI/CD pipelines.
* **OpenAPI / REST**: Relies on linting and external runtime validation layers (Zod, Ajv), creating drift risks during rapid deployments.

#### 3. Latency & Resource Utilization Benchmark (10,000 Concurrent Conns)
\`\`\`text
Metric                     REST (Node/JSON)     gRPC (Go/Protobuf)    Variance
--------------------------------------------------------------------------------
P95 Latency                142 ms               28 ms                 -80.2%
P99 Latency                290 ms               54 ms                 -81.3%
CPU Utilization            74%                  31%                   -58.1%
Network Bandwidth (GB/h)   41.2 GB              17.8 GB               -56.7%
\`\`\`

#### Recommendation Matrix:
1. **Edge API Layer (Clients, Browsers, Mobile)**: Deploy a Lightweight API Gateway with OpenAPI / REST for broad compatibility and CDN edge caching.
2. **Internal Service-to-Service Fabric**: Standardize exclusively on **gRPC** inside the Kubernetes service mesh with Envoy sidecars.`
  );

  const [isCopied, setIsCopied] = useState(false);
  const [feedback, setFeedback] = useState<'liked' | 'disliked' | null>('liked');
  const [isRecording, setIsRecording] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [promptHistory, setPromptHistory] = useState<string[]>([
    'Analyze the architectural trade-offs between monolithic REST gateways and distributed event-driven gRPC microservices.',
    'Write a TypeScript decorator for automatic distributed Redis caching with 5-minute TTL.',
    'Summarize this SEC 10-K filing executive disclosure for institutional investors.',
  ]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleGenerate = () => {
    if (!prompt.trim()) {
      addToast('Empty Prompt', 'Please enter a prompt to generate reasoning', 'warning');
      return;
    }

    setIsGenerating(true);
    setOutput('');

    // Simulate intelligent streaming generation
    const model = AI_MODELS.find((m) => m.id === selectedModel);
    const mockResponses: Record<string, string> = {
      chat: `### ${model?.name} Synthesis

Based on your prompt: "${prompt.slice(0, 60)}..."

#### Core Insights & Strategy:
1. **System Topology**: Establish clear architectural separation of concerns with asynchronous event buses.
2. **Resilience & Backoff**: Incorporate exponential jitter and circuit breaker thresholds.
3. **Execution Pipeline**:
\`\`\`typescript
export async function executeWorkflow(payload: WorkflowInput): Promise<WorkflowOutput> {
  const validated = schema.parse(payload);
  const result = await computeDistributedTask(validated, { timeoutMs: 5000 });
  return result;
}
\`\`\`

*Synthesized via ${model?.name} with ${temperature} temperature parameter.*`,
      writer: `### Executive Editorial: ${prompt.slice(0, 40)}...

In today's fast-moving software ecosystem, staying ahead demands more than incremental fixes—it requires a complete rethinking of operational velocity.

#### Strategic Imperatives:
- **Accelerate Time-to-Market**: Automate redundant pipelines to empower developer flow.
- **Unify Intelligence**: Replace fragmented SaaS tools with cohesive governance.
- **Drive Measurable ROI**: Turn high-level intelligence into quantifiable business outcomes.`,
      summarizer: `### Executive Summary
* **Primary Objective**: Streamline high-volume operational pipelines.
* **Key Findings**: 34% reduction in infrastructure overhead and 2.4x throughput enhancement.
* **Next Actions**: Deploy automated canary evaluation to staging cluster.`,
      coder: `// Generated with ${model?.name} Dev Suite
import { z } from 'zod';

export const RequestPayloadSchema = z.object({
  id: z.string().uuid(),
  event: z.string().min(1),
  timestamp: z.number().default(() => Date.now()),
  metadata: z.record(z.unknown()).optional(),
});

export type RequestPayload = z.infer<typeof RequestPayloadSchema>;

export async function processEventPayload(data: unknown): Promise<boolean> {
  const parsed = RequestPayloadSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(\`Invalid payload schema: \${parsed.error.message}\`);
  }
  // Proceed with processing
  return true;
}`,
      translator: `### Multi-Language Localization Output

**Target: French (FR-EU)**
> L'intelligence artificielle d'entreprise permet d'optimiser les flux de travail et d'accélérer l'innovation opérationnelle à grande échelle.

**Target: German (DE-EU)**
> Unternehmens-KI ermöglicht optimierte Arbeitsabläufe und beschleunigt betriebliche Innovationen im großen Maßstab.

**Target: Japanese (JA-JP)**
> エンタープライズAIはワークフローを最適化し、大規模な運用イノベーションを加速します。`,
    };

    const targetResponse = mockResponses[selectedTool] || mockResponses.chat;

    // Stream text in chunks
    let currentIdx = 0;
    const interval = setInterval(() => {
      currentIdx += Math.min(25, targetResponse.length - currentIdx);
      setOutput(targetResponse.slice(0, currentIdx));

      if (currentIdx >= targetResponse.length) {
        clearInterval(interval);
        setIsGenerating(false);
        setPromptHistory((prev) => [prompt, ...prev.slice(0, 8)]);
        addToast('Generation Complete', `Completed via ${model?.name}`, 'success');
      }
    }, 30);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
    setIsCopied(true);
    addToast('Copied to Clipboard', 'AI response copied', 'info');
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleExport = (format: 'md' | 'json' | 'txt') => {
    let content = output;
    let filename = `nexora-generation-${Date.now()}.${format}`;
    let mime = 'text/plain';

    if (format === 'json') {
      content = JSON.stringify({ prompt, model: selectedModel, output, generatedAt: new Date().toISOString() }, null, 2);
      mime = 'application/json';
    }

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    addToast('Export Complete', `Saved as ${filename}`, 'success');
  };

  const handleSavePrompt = () => {
    addToast('Prompt Saved', 'Added to your workspace prompt library', 'success');
  };

  const toggleVoice = () => {
    if (!isRecording) {
      setIsRecording(true);
      addToast('Microphone Active', 'Listening for prompt dictation...', 'info');
      setTimeout(() => {
        setIsRecording(false);
        setPrompt((prev) => prev + ' Generate high-performance fault-tolerant architecture.');
        addToast('Dictation Captured', 'Transcribed speech to prompt', 'success');
      }, 3000);
    } else {
      setIsRecording(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Title & Quick Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              Multi-Model AI Playground
            </h1>
            <Badge variant="purple" size="sm">
              Unified Inference Engine
            </Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Experiment with reasoning parameters, multimodal perception, and specialized task heads.
          </p>
        </div>

        {/* Model Selector Bar */}
        <div className="flex items-center gap-2">
          <div className="flex bg-white dark:bg-[#0E1524] border border-slate-200 dark:border-slate-800 p-1 rounded-2xl shadow-xs">
            {AI_MODELS.map((model) => (
              <button
                key={model.id}
                onClick={() => setSelectedModel(model.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  selectedModel === model.id
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: selectedModel === model.id ? '#FFF' : model.iconColor }}
                />
                <span>{model.name.split(' ')[1] || model.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid: Left Tools Navigation + Center Editor + Right Parameters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Specialized Task Modes (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          <div className="p-4 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-2 mb-2">
              Task Workspaces
            </p>

            {[
              { id: 'chat', label: 'Reasoning & Q&A', icon: Sparkles, badge: 'Flagship' },
              { id: 'writer', label: 'Content Copilot', icon: FileText },
              { id: 'summarizer', label: 'Deep Summarizer', icon: Scissors },
              { id: 'coder', label: 'Code & AST Suite', icon: Code2, badge: 'Dev' },
              { id: 'translator', label: 'Neural Translator', icon: Languages },
            ].map((tool) => {
              const Icon = tool.icon;
              const isSelected = selectedTool === tool.id;
              return (
                <button
                  key={tool.id}
                  onClick={() => setSelectedTool(tool.id as any)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 font-bold border border-blue-200 dark:border-blue-800/60'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-blue-500" />
                    <span>{tool.label}</span>
                  </div>
                  {tool.badge && (
                    <span className="text-[10px] bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 px-1.5 py-0.5 rounded-full font-semibold">
                      {tool.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Model Card Specs */}
          {(() => {
            const current = AI_MODELS.find((m) => m.id === selectedModel);
            return (
              <div className="p-4 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-900 dark:text-white font-display">
                    {current?.name}
                  </span>
                  <Badge variant="primary" size="sm">
                    {current?.badge}
                  </Badge>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {current?.description}
                </p>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px]">
                  <div>
                    <span className="text-slate-400 block">Context</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 font-mono">
                      {current?.contextWindow}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Latency</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400 font-mono">
                      {current?.latency}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Per 1k</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 font-mono">
                      {current?.costPer1k}
                    </span>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Center: Prompt Workspace & Response Output (6 cols) */}
        <div className="lg:col-span-6 space-y-4">
          {/* Prompt Input Box */}
          <div className="p-4 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-500" />
                Prompt Instructions
              </label>
              <div className="flex items-center gap-1 text-xs">
                <button
                  onClick={() => setShowHistory(!showHistory)}
                  className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Prompt History"
                >
                  <History className="w-4 h-4" />
                </button>
                <button
                  onClick={handleSavePrompt}
                  className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Bookmark Prompt"
                >
                  <Bookmark className="w-4 h-4" />
                </button>
              </div>
            </div>

            {showHistory && (
              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs space-y-1.5 max-h-36 overflow-y-auto">
                <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                  Recent Prompts
                </span>
                {promptHistory.map((h, i) => (
                  <div
                    key={i}
                    onClick={() => {
                      setPrompt(h);
                      setShowHistory(false);
                    }}
                    className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer truncate text-slate-600 dark:text-slate-300"
                  >
                    {h}
                  </div>
                ))}
              </div>
            )}

            <textarea
              id="playground-prompt-textarea"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter your system prompt or task instructions..."
              className="w-full p-3 bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono resize-y"
            />

            {/* Input Action Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-1.5">
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  onChange={() => addToast('File Attached', 'Document ingested into context memory', 'success')}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  title="Attach Document"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  title="Attach Image"
                >
                  <ImageIcon className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={toggleVoice}
                  className={`p-2 rounded-xl transition-colors ${
                    isRecording
                      ? 'bg-red-500 text-white animate-pulse'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                  title="Voice Dictation"
                >
                  {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-400 font-mono">
                  {prompt.length} chars
                </span>
                <Button
                  id="playground-run-btn"
                  variant="primary"
                  size="md"
                  isLoading={isGenerating}
                  leftIcon={<Send className="w-4 h-4" />}
                  onClick={handleGenerate}
                >
                  Run Model
                </Button>
              </div>
            </div>
          </div>

          {/* AI Response Output Card */}
          <div className="p-5 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900 dark:text-white font-display">
                  Model Output
                </span>
                {isGenerating && (
                  <Badge variant="cyan" size="sm" dot={true}>
                    Streaming tokens...
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleCopy}
                  className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Copy Output"
                >
                  {isCopied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
                <button
                  onClick={handleGenerate}
                  className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Regenerate"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setFeedback(feedback === 'liked' ? null : 'liked')}
                  className={`p-1.5 rounded-lg transition-colors ${
                    feedback === 'liked'
                      ? 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/50'
                      : 'text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                  title="Helpful"
                >
                  <ThumbsUp className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setFeedback(feedback === 'disliked' ? null : 'disliked')}
                  className={`p-1.5 rounded-lg transition-colors ${
                    feedback === 'disliked'
                      ? 'text-red-500 bg-red-50 dark:bg-red-950/50'
                      : 'text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                  title="Unhelpful"
                >
                  <ThumbsDown className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleExport('md')}
                  className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                  title="Export Markdown"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Rendered Output Area */}
            <div className="min-h-[260px] text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-sans prose dark:prose-invert max-w-none">
              {output ? (
                <div className="space-y-3 whitespace-pre-wrap">
                  {output}
                </div>
              ) : (
                <div className="h-48 flex flex-col items-center justify-center text-slate-400">
                  <Sparkles className="w-8 h-8 animate-pulse text-blue-500 mb-2" />
                  <p className="text-xs">Waiting for prompt submission...</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Hyperparameter Controls (3 cols) */}
        <div className="lg:col-span-3 space-y-4">
          <div className="p-5 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-5">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-blue-500" />
              <h3 className="text-xs font-bold text-slate-900 dark:text-white font-display">
                Inference Parameters
              </h3>
            </div>

            {/* Temperature Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Temperature
                </span>
                <span className="font-mono text-blue-600 dark:text-blue-400 font-bold">
                  {temperature.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min="0.0"
                max="1.5"
                step="0.05"
                value={temperature}
                onChange={(e) => setTemperature(parseFloat(e.target.value))}
                className="w-full accent-blue-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Deterministic</span>
                <span>Creative</span>
              </div>
            </div>

            {/* Max Output Tokens */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Max Output Tokens
                </span>
                <span className="font-mono text-blue-600 dark:text-blue-400 font-bold">
                  {maxTokens}
                </span>
              </div>
              <input
                type="range"
                min="256"
                max="8192"
                step="256"
                value={maxTokens}
                onChange={(e) => setMaxTokens(parseInt(e.target.value))}
                className="w-full accent-blue-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>256</span>
                <span>8192</span>
              </div>
            </div>

            {/* Top-P Sampling */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">
                  Top-P (Nucleus)
                </span>
                <span className="font-mono text-blue-600 dark:text-blue-400 font-bold">
                  {topP.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={topP}
                onChange={(e) => setTopP(parseFloat(e.target.value))}
                className="w-full accent-blue-600"
              />
            </div>

            {/* Export Actions */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                Export Options
              </span>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleExport('md')}
                  className="w-full text-[11px] px-1"
                >
                  .MD
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleExport('json')}
                  className="w-full text-[11px] px-1"
                >
                  .JSON
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleExport('txt')}
                  className="w-full text-[11px] px-1"
                >
                  .TXT
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
