import React, { useState } from 'react';
import {
  HelpCircle,
  Search,
  BookOpen,
  Terminal,
  Layers,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Mail,
  Send,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button, Badge } from '../components/common/UIComponents';

export const HelpCenter: React.FC = () => {
  const { addToast } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Support ticket form
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketPriority, setTicketPriority] = useState('Standard');
  const [isSubmittingTicket, setIsSubmittingTicket] = useState(false);

  const guideCards = [
    {
      title: 'Quickstart SDK Guide',
      desc: 'Connect your TypeScript/Python backend in under 3 minutes.',
      icon: Terminal,
      color: 'from-blue-600 to-indigo-600',
    },
    {
      title: 'Prompt Engineering Playbook',
      desc: 'Techniques for chain-of-thought, tree-of-thought & few-shot prompts.',
      icon: Sparkles,
      color: 'from-violet-600 to-purple-600',
    },
    {
      title: 'Model Routing & Caching',
      desc: 'Optimize token expenditures with edge caching strategies.',
      icon: Layers,
      color: 'from-cyan-600 to-teal-600',
    },
    {
      title: 'Enterprise SOC2 & Security',
      desc: 'Data isolation, zero-retention policies, and VPC peering.',
      icon: BookOpen,
      color: 'from-emerald-600 to-green-600',
    },
  ];

  const faqs = [
    {
      q: 'How does NEXORA calculate token consumption and billing?',
      a: 'Tokens are measured in standard 1,000 token units ($0.005 to $0.02 depending on the engine). When prompt caching is utilized, repeated context windows are discounted up to 75%.',
    },
    {
      q: 'Are my private enterprise prompts used to train foundational AI models?',
      a: 'No. NEXORA enforces strict zero-retention enterprise agreements. Your prompts, embeddings, and completions remain fully isolated to your workspace tenant.',
    },
    {
      q: 'Can we configure custom rate limits and token budgets for individual team seats?',
      a: 'Yes. Administrators can set granular monthly token ceilings under the Team & Permissions tab to prevent accidental compute overruns.',
    },
    {
      q: 'How do we request a custom dedicated fine-tuning pipeline?',
      a: 'Enterprise plan holders can submit fine-tuning datasets directly via the API or reach out through our dedicated technical architect channel.',
    },
  ];

  const handleSendTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketMessage.trim()) return;

    setIsSubmittingTicket(true);
    setTimeout(() => {
      setIsSubmittingTicket(false);
      setTicketSubject('');
      setTicketMessage('');
      addToast('Ticket Submitted', 'Priority enterprise support ticket logged. Expected response < 2h', 'success');
    }, 800);
  };

  const filteredFaqs = faqs.filter(
    (f) =>
      f.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header & Hero Search */}
      <div className="text-center max-w-2xl mx-auto space-y-4 py-4">
        <Badge variant="primary" size="sm">
          Knowledge Base & Support
        </Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 dark:text-white tracking-tight">
          How can we help you succeed?
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Search developer documentation, architectural best practices, and enterprise SLA guides.
        </p>

        <div className="relative max-w-lg mx-auto mt-4">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search guides, SDK endpoints, billing questions..."
            className="w-full pl-11 pr-4 py-3 bg-white dark:bg-[#0E1524] border border-slate-200 dark:border-slate-800 rounded-2xl text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Guide Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {guideCards.map((g) => {
          const Icon = g.icon;
          return (
            <div
              key={g.title}
              onClick={() => addToast('Documentation', `Opened ${g.title}`, 'info')}
              className="group p-5 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm hover:shadow-md hover:border-blue-500/50 cursor-pointer transition-all flex flex-col justify-between"
            >
              <div>
                <div className={`w-10 h-10 rounded-2xl bg-gradient-to-br ${g.color} text-white flex items-center justify-center shadow-sm mb-3 group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white font-display group-hover:text-blue-500 transition-colors">
                  {g.title}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {g.desc}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1 text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                <span>Read guide</span>
                <ExternalLink className="w-3 h-3" />
              </div>
            </div>
          );
        })}
      </div>

      {/* FAQ Accordion Section */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
        <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3 pt-2">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-850 transition-colors"
                >
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="p-4 pt-0 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/40">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Contact Support Ticket Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1524] border border-slate-200/90 dark:border-slate-800/80 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5 text-blue-500" />
          <h2 className="text-base font-bold font-display text-slate-900 dark:text-white">
            Open a Support Ticket
          </h2>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Need custom architecture assistance or encountering an issue? Our engineering team responds 24/7.
        </p>

        <form onSubmit={handleSendTicket} className="space-y-4 pt-2 max-w-xl">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Issue Subject
            </label>
            <input
              type="text"
              required
              value={ticketSubject}
              onChange={(e) => setTicketSubject(e.target.value)}
              placeholder="e.g. Model inference latency spikes on gRPC gateway"
              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Priority Tier
              </label>
              <select
                value={ticketPriority}
                onChange={(e) => setTicketPriority(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl p-2 text-xs text-slate-700 dark:text-slate-300"
              >
                <option value="Standard">Standard (Within 24h)</option>
                <option value="High">High Priority (Within 4h)</option>
                <option value="Urgent">Critical Production Outage (Immediate)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Description & Logs
            </label>
            <textarea
              rows={4}
              required
              value={ticketMessage}
              onChange={(e) => setTicketMessage(e.target.value)}
              placeholder="Provide steps to reproduce or stack traces..."
              className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono resize-none"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={isSubmittingTicket}
            rightIcon={<Send className="w-3.5 h-3.5" />}
          >
            Submit Priority Ticket
          </Button>
        </form>
      </div>
    </div>
  );
};
