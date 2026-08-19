import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  Plus,
  Search,
  Pin,
  Trash2,
  Edit2,
  Send,
  Sparkles,
  Bot,
  User,
  Copy,
  Check,
  RotateCcw,
  ThumbsUp,
  ThumbsDown,
  Paperclip,
  Mic,
  MoreVertical,
  ChevronDown,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button, Badge } from '../components/common/UIComponents';
import { AI_MODELS } from '../data/mockData';
import { AiModelId } from '../types';

export const Chat: React.FC = () => {
  const {
    chatSessions,
    currentChatId,
    setCurrentChatId,
    createNewChat,
    deleteChat,
    togglePinChat,
    renameChat,
    addMessageToChat,
    addToast,
  } = useApp();

  const [inputMessage, setInputMessage] = useState('');
  const [selectedModel, setSelectedModel] = useState<AiModelId>('nexora-pro');
  const [searchHistoryQuery, setSearchHistoryQuery] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const [editingChatId, setEditingChatId] = useState<string | null>(null);
  const [renameInput, setRenameInput] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeChat = chatSessions.find((c) => c.id === currentChatId) || chatSessions[0];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages, isStreaming]);

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputMessage.trim() || isStreaming) return;

    const userText = inputMessage;
    setInputMessage('');

    // Add user message
    addMessageToChat(activeChat.id, {
      sender: 'user',
      content: userText,
    });

    setIsStreaming(true);

    // Simulate streaming AI assistant response
    setTimeout(() => {
      const model = AI_MODELS.find((m) => m.id === selectedModel);
      let replyContent = '';

      if (userText.toLowerCase().includes('code') || userText.toLowerCase().includes('function') || userText.toLowerCase().includes('react')) {
        replyContent = `Here is a high-performance solution implemented with **TypeScript** and modern concurrency patterns:\n\n\`\`\`typescript\nimport { useState, useCallback } from 'react';\n\nexport function useDebouncedState<T>(initialValue: T, delayMs: number = 300) {\n  const [value, setValue] = useState<T>(initialValue);\n  const [debouncedValue, setDebouncedValue] = useState<T>(initialValue);\n\n  const updateValue = useCallback((newValue: T) => {\n    setValue(newValue);\n    const timer = setTimeout(() => setDebouncedValue(newValue), delayMs);\n    return () => clearTimeout(timer);\n  }, [delayMs]);\n\n  return [value, debouncedValue, updateValue] as const;\n}\n\`\`\`\n\n### Key Architectural Advantages:\n1. **Zero Memory Leaks**: Automatically handles timer cancellation on component unmount.\n2. **Type Safety**: Full generic type inference across return tuple.`;
      } else {
        replyContent = `### Strategic Synthesis & Solution\n\nAddressing your query regarding "${userText.slice(0, 50)}...":\n\n1. **Operational Alignment**: Focus on decoupling core dependencies into stateless event streams.\n2. **Token & Latency Efficiency**: Leverage **${model?.name}** for optimal compute economics ($0.005/1k).\n3. **Recommended Execution Step**: Run automated unit test coverage before production rollout.\n\nWould you like me to generate full deployment configurations or breakdown the implementation roadmap further?`;
      }

      addMessageToChat(activeChat.id, {
        sender: 'assistant',
        content: replyContent,
        model: model?.name,
      });

      setIsStreaming(false);
    }, 900);
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsgId(id);
    addToast('Copied', 'Message copied to clipboard', 'info');
    setTimeout(() => setCopiedMsgId(null), 2000);
  };

  const filteredSessions = chatSessions.filter((s) =>
    s.title.toLowerCase().includes(searchHistoryQuery.toLowerCase())
  );

  const pinnedSessions = filteredSessions.filter((s) => s.pinned);
  const recentSessions = filteredSessions.filter((s) => !s.pinned);

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col md:flex-row gap-4 bg-white dark:bg-[#0E1524] rounded-3xl border border-slate-200/90 dark:border-slate-800/80 shadow-sm overflow-hidden">
      {/* Chat History Sidebar */}
      <div className="w-full md:w-72 lg:w-80 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0 bg-slate-50/50 dark:bg-slate-900/30">
        {/* Top Action & Search */}
        <div className="p-3 border-b border-slate-200 dark:border-slate-800 space-y-2">
          <Button
            id="chat-new-conversation-btn"
            variant="primary"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => createNewChat()}
            className="w-full justify-center"
          >
            New Conversation
          </Button>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchHistoryQuery}
              onChange={(e) => setSearchHistoryQuery(e.target.value)}
              placeholder="Search chat history..."
              className="w-full pl-8 pr-3 py-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-3">
          {pinnedSessions.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 flex items-center gap-1">
                <Pin className="w-3 h-3 text-blue-500" /> Pinned
              </span>
              {pinnedSessions.map((session) => (
                <div
                  key={session.id}
                  onClick={() => setCurrentChatId(session.id)}
                  className={`group flex items-center justify-between p-2.5 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                    session.id === activeChat.id
                      ? 'bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400 font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate min-w-0">
                    <MessageSquare className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                    {editingChatId === session.id ? (
                      <input
                        type="text"
                        autoFocus
                        value={renameInput}
                        onChange={(e) => setRenameInput(e.target.value)}
                        onBlur={() => {
                          if (renameInput.trim()) renameChat(session.id, renameInput);
                          setEditingChatId(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            if (renameInput.trim()) renameChat(session.id, renameInput);
                            setEditingChatId(null);
                          }
                        }}
                        className="bg-white dark:bg-slate-900 px-1 py-0.5 rounded border border-blue-500 text-xs text-slate-900 dark:text-white"
                      />
                    ) : (
                      <span className="truncate">{session.title}</span>
                    )}
                  </div>

                  <div className="hidden group-hover:flex items-center gap-1 shrink-0">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingChatId(session.id);
                        setRenameInput(session.title);
                      }}
                      className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                      title="Rename"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePinChat(session.id);
                      }}
                      className="p-1 text-slate-400 hover:text-blue-500"
                      title="Unpin"
                    >
                      <Pin className="w-3 h-3 text-blue-500" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteChat(session.id);
                      }}
                      className="p-1 text-slate-400 hover:text-red-500"
                      title="Delete"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2">
              Recent Chats
            </span>
            {recentSessions.map((session) => (
              <div
                key={session.id}
                onClick={() => setCurrentChatId(session.id)}
                className={`group flex items-center justify-between p-2.5 rounded-xl text-xs font-medium cursor-pointer transition-colors ${
                  session.id === activeChat.id
                    ? 'bg-blue-600/10 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400 font-semibold'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-2 truncate min-w-0">
                  <MessageSquare className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  {editingChatId === session.id ? (
                    <input
                      type="text"
                      autoFocus
                      value={renameInput}
                      onChange={(e) => setRenameInput(e.target.value)}
                      onBlur={() => {
                        if (renameInput.trim()) renameChat(session.id, renameInput);
                        setEditingChatId(null);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          if (renameInput.trim()) renameChat(session.id, renameInput);
                          setEditingChatId(null);
                        }
                      }}
                      className="bg-white dark:bg-slate-900 px-1 py-0.5 rounded border border-blue-500 text-xs text-slate-900 dark:text-white"
                    />
                  ) : (
                    <span className="truncate">{session.title}</span>
                  )}
                </div>

                <div className="hidden group-hover:flex items-center gap-1 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingChatId(session.id);
                      setRenameInput(session.title);
                    }}
                    className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                    title="Rename"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      togglePinChat(session.id);
                    }}
                    className="p-1 text-slate-400 hover:text-blue-500"
                    title="Pin"
                  >
                    <Pin className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteChat(session.id);
                    }}
                    className="p-1 text-slate-400 hover:text-red-500"
                    title="Delete"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 flex flex-col min-w-0 bg-white dark:bg-[#0E1524]">
        {/* Chat Header Bar */}
        <div className="px-6 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="truncate">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                {activeChat?.title || 'Conversational Reasoning'}
              </h2>
              <span className="text-[11px] text-slate-400">
                {activeChat?.messages.length || 0} messages in thread
              </span>
            </div>
          </div>

          {/* Model Selector Pill */}
          <div className="flex items-center gap-2">
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value as AiModelId)}
              className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3 py-1 text-xs font-semibold text-slate-800 dark:text-slate-200 focus:outline-none"
            >
              {AI_MODELS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name} ({m.badge})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Messages Stream Container */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {activeChat?.messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                <Bot className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold font-display text-slate-900 dark:text-white">
                How can NEXORA help your business today?
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
                Ask deep architectural questions, draft executive memos, analyze data, or generate code.
              </p>

              {/* Starter prompts */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-6 max-w-lg w-full text-left">
                {[
                  'Explain Redis token bucket rate limiting middleware in TypeScript',
                  'Draft executive framework for enterprise AI model governance',
                  'Compare latency and cost of gRPC vs REST microservices',
                  'Write React custom hook for debounced query state',
                ].map((preset, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setInputMessage(preset);
                    }}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-xs text-slate-600 dark:text-slate-300 transition-colors text-left"
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            activeChat?.messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3.5 ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-2xl rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 text-slate-800 dark:[#788ca5]'
                  }`}
                >
                  <div className="whitespace-pre-wrap font-sans">{msg.content}</div>

                  {msg.codeBlocks &&
                    msg.codeBlocks.map((block, i) => (
                      <div
                        key={i}
                        className="mt-3 rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950 text-slate-100"
                      >
                        <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900 text-[11px] text-slate-400 font-mono">
                          <span>{block.language}</span>
                          <button
                            onClick={() => handleCopyMessage(msg.id, block.code)}
                            className="flex items-center gap-1 hover:text-white"
                          >
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </button>
                        </div>
                        <pre className="p-3 text-xs font-mono overflow-x-auto">
                          <code>{block.code}</code>
                        </pre>
                      </div>
                    ))}

                  {/* Message Footer Controls */}
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/40 dark:border-slate-700/40 text-[10px] opacity-75">
                    <span>{msg.timestamp}</span>
                    {msg.sender === 'assistant' && (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleCopyMessage(msg.id, msg.content)}
                          className="hover:opacity-100 p-0.5"
                          title="Copy message"
                        >
                          {copiedMsgId === msg.id ? (
                            <Check className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                        </button>
                        <button
                          onClick={() => addToast('Feedback Saved', 'Thank you for rating', 'success')}
                          className="hover:opacity-100 p-0.5"
                          title="Helpful"
                        >
                          <ThumbsUp className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))
          )}

          {isStreaming && (
            <div className="flex gap-3.5 justify-start items-center">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-850 border border-slate-200/80 dark:border-slate-800 text-xs text-slate-500 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span>NEXORA AI is formulating response...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
          <form
            onSubmit={handleSendMessage}
            className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-1.5 shadow-sm"
          >
            <button
              type="button"
              onClick={() => addToast('Attach File', 'Select document to append to chat context', 'info')}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800"
              title="Attach File"
            >
              <Paperclip className="w-4 h-4" />
            </button>

            <input
              id="chat-message-input"
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Ask anything or provide instructions... (Press Enter to send)"
              className="flex-1 bg-transparent px-2 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
            />

            <Button
              id="chat-send-message-btn"
              type="submit"
              variant="primary"
              size="sm"
              disabled={!inputMessage.trim() || isStreaming}
              rightIcon={<Send className="w-3.5 h-3.5" />}
            >
              Send
            </Button>
          </form>
          <div className="flex items-center justify-between px-2 pt-1.5 text-[10px] text-slate-400">
            <span>Powered by {AI_MODELS.find((m) => m.id === selectedModel)?.name}</span>
            <span>Tokens are billed according to tier</span>
          </div>
        </div>
      </div>
    </div>
  );
};
