import React, { useState } from 'react';
import {
  PenTool,
  Sparkles,
  FileText,
  Copy,
  Check,
  RotateCcw,
  Maximize2,
  Minimize2,
  Wand2,
  Share2,
  Languages,
  CheckCircle2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button, Badge } from '../components/common/UIComponents';

export const WritingAssistant: React.FC = () => {
  const { addToast } = useApp();

  const [template, setTemplate] = useState<
    'blog' | 'social' | 'email' | 'product' | 'landing' | 'ad'
  >('landing');
  const [tone, setTone] = useState<'Professional' | 'Persuasive' | 'Bold' | 'Technical'>('Persuasive');
  const [length, setLength] = useState<'Short' | 'Medium' | 'Long'>('Medium');
  const [creativity, setCreativity] = useState<'Balanced' | 'High' | 'Precise'>('High');

  const [topic, setTopic] = useState('Enterprise autonomous AI workflow orchestration platform for engineering leaders');
  const [audience, setAudience] = useState('CTOs, VP of Engineering, AI Operations Directors');
  const [keywords, setKeywords] = useState('token optimization, latency, SOC2, autonomous pipelines');

  const [isGenerating, setIsGenerating] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const [editorContent, setEditorContent] = useState(`## Accelerate Engineering Velocity with Unified AI Orchestration

Tired of stitching fragmented model APIs, battling unexpected token cost spikes, and wrestling with compliance blindspots? 

**NEXORA AI** is the enterprise-grade AI governance and execution workspace built specifically for high-growth engineering teams.

### Why Leading CTOs Switch to NEXORA:
* **Unified Multi-Model Gateway**: Seamlessly switch between reasoning, coding, and diffusion models with zero vendor lock-in.
* **40% Lower Inference Latency**: Edge-optimized caching and intelligent token routing shave critical milliseconds off user-facing microservices.
* **SOC2 Type II & Zero Retention**: Your private enterprise prompts never train foundational models. Period.

> "NEXORA enabled us to deploy 6 autonomous production AI pipelines in less than 3 weeks while cutting our monthly token spend by 32%."
> — *Alex Rivera, VP of Infrastructure*

### Ready to elevate your intelligence stack?
[Start 14-Day Enterprise Trial →](https://nexora.ai)`);

  const handleGenerate = (actionType: 'generate' | 'improve' | 'shorten' | 'expand' = 'generate') => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);

      if (actionType === 'shorten') {
        setEditorContent(`## NEXORA AI: Unified Enterprise AI Workspace

Deploy autonomous AI agents, optimize token spend, and ensure strict SOC2 governance with zero vendor lock-in.

* **40% Faster Latency** via intelligent model caching.
* **Zero Data Retention** for maximum compliance.
* **Autonomous Workflows** across code, copywriting, and visual assets.

[Get Started Free →](https://nexora.ai)`);
        addToast('Content Shortened', 'Condensed into punchy copy', 'success');
      } else if (actionType === 'expand') {
        setEditorContent(`## The Definitive Guide to Enterprise AI Orchestration in 2026

Modern engineering organizations face a dual challenge: delivering transformative AI capabilities at record speed while maintaining rigorous security, low latency SLAs, and predictable budget controls.

### 1. The Fragmented Tooling Bottleneck
When individual developer teams purchase disjointed LLM API keys, visibility evaporates. Security compliance weakens, and compute expenditures spiral uncontrollably.

### 2. The NEXORA Solution
NEXORA AI unifies reasoning, code generation, multimodal perception, and usage telemetry into a single, high-performance control plane.

#### Key Architectural Pillars:
- **Intelligent Tiered Routing**: Direct simple text classification to sub-cent low-latency models while reserving flagship reasoning engines for multi-hop synthesis.
- **Stateless Zero-Retention Gateway**: Complete enterprise isolation with private tenant enclaves.
- **Collaborative Project Workspaces**: Shared prompt libraries, team RBAC, and centralized billing audit logs.`);
        addToast('Content Expanded', 'Added in-depth architectural breakdown', 'success');
      } else {
        addToast('Copy Generated', `Generated ${template.toUpperCase()} copy with ${tone} tone`, 'success');
      }
    }, 1000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(editorContent);
    setIsCopied(true);
    addToast('Copied to Clipboard', 'Text copied successfully', 'info');
    setTimeout(() => setIsCopied(false), 2000);
  };

  const templatesList = [
    { id: 'landing', label: 'Landing Page Copy', desc: 'High-converting hero & feature sections' },
    { id: 'blog', label: 'SEO Blog Post', desc: 'In-depth thought leadership articles' },
    { id: 'social', label: 'Social Media Post', desc: 'LinkedIn, Twitter & Product Hunt hooks' },
    { id: 'email', label: 'Sales & Cold Email', desc: 'Personalized outbound sequences' },
    { id: 'product', label: 'Product Description', desc: 'Feature benefit matrices & briefs' },
    { id: 'ad', label: 'Ad Copy (PPC / Social)', desc: 'High CTR headline and body variations' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              AI Writing Copilot
            </h1>
            <Badge variant="purple" size="sm">
              Conversion Optimized
            </Badge>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Generate editorial content, high-converting SaaS landing pages, and campaign copy in seconds.
          </p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Inputs (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-5 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Choose Content Template
              </label>
              <div className="grid grid-cols-2 gap-2">
                {templatesList.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTemplate(t.id as any)}
                    className={`p-3 rounded-2xl text-left border transition-all ${
                      template === t.id
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 shadow-2xs'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <p className="text-xs font-bold truncate">{t.label}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{t.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs */}
            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Product / Topic Overview
                </label>
                <textarea
                  rows={2}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="What are you writing about?"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Target Audience
                </label>
                <input
                  type="text"
                  value={audience}
                  onChange={(e) => setAudience(e.target.value)}
                  placeholder="e.g. Enterprise Engineering Leaders"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Keywords / Key Value Propositions
                </label>
                <input
                  type="text"
                  value={keywords}
                  onChange={(e) => setKeywords(e.target.value)}
                  placeholder="e.g. latency, security, SOC2, automation"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Controls */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Tone
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl p-1.5 text-xs text-slate-700 dark:text-slate-300"
                >
                  <option value="Professional">Professional</option>
                  <option value="Persuasive">Persuasive</option>
                  <option value="Bold">Bold</option>
                  <option value="Technical">Technical</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Length
                </label>
                <select
                  value={length}
                  onChange={(e) => setLength(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl p-1.5 text-xs text-slate-700 dark:text-slate-300"
                >
                  <option value="Short">Short</option>
                  <option value="Medium">Medium</option>
                  <option value="Long">Long</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1">
                  Creativity
                </label>
                <select
                  value={creativity}
                  onChange={(e) => setCreativity(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl p-1.5 text-xs text-slate-700 dark:text-slate-300"
                >
                  <option value="Precise">Precise</option>
                  <option value="Balanced">Balanced</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>

            <Button
              id="writing-generate-btn"
              variant="primary"
              size="lg"
              isLoading={isGenerating}
              leftIcon={<Sparkles className="w-4 h-4" />}
              onClick={() => handleGenerate('generate')}
              className="w-full"
            >
              Generate Copy
            </Button>
          </div>
        </div>

        {/* Right Editor Output (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-5 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
            {/* Editor Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-1.5">
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<Wand2 className="w-3.5 h-3.5" />}
                  onClick={() => handleGenerate('generate')}
                >
                  Rewrite
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<Minimize2 className="w-3.5 h-3.5" />}
                  onClick={() => handleGenerate('shorten')}
                >
                  Shorten
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<Maximize2 className="w-3.5 h-3.5" />}
                  onClick={() => handleGenerate('expand')}
                >
                  Expand
                </Button>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={isCopied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  onClick={handleCopy}
                >
                  {isCopied ? 'Copied' : 'Copy'}
                </Button>
              </div>
            </div>

            {/* Editable Content */}
            <textarea
              rows={16}
              value={editorContent}
              onChange={(e) => setEditorContent(e.target.value)}
              className="w-full p-4 bg-slate-50 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-sans leading-relaxed resize-y"
            />

            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
              <span>{editorContent.split(/\s+/).filter(Boolean).length} words • {editorContent.length} characters</span>
              <span>Target: {tone} Tone • {length} Format</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
