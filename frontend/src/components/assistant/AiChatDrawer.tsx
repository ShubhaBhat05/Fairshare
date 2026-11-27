import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Send, X, Bot, User as UserIcon, Trash2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface AiChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeGroupId?: string;
}

export const AiChatDrawer: React.FC<AiChatDrawerProps> = ({
  isOpen,
  onClose,
  activeGroupId,
}) => {
  const { aiMessages, isAiThinking, sendAiQuery, clearAiChat, currentUser, groups } = useApp();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const activeGroup = groups.find((g) => g.id === activeGroupId);

  const suggestedPrompts = [
    'Who owes me money?',
    'What do I owe?',
    'How much did we spend on food?',
    'What payments are pending?',
    'Show biggest expenses',
    activeGroup ? `Summary for ${activeGroup.name}` : 'Goa Trip spending summary',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [isOpen, aiMessages, isAiThinking]);

  if (!isOpen) return null;

  const handleSend = (text: string) => {
    const query = text.trim();
    if (!query) return;
    setInput('');
    sendAiQuery(query, activeGroupId);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-lg bg-white shadow-2xl h-full flex flex-col z-10 border-l border-slate-200 animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-purple-800 bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 text-white flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center text-white shadow-xs">
              <Sparkles className="w-5 h-5 animate-pulse text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-base tracking-tight">AI Expense Assistant</h3>
                <span className="text-[10px] uppercase font-black tracking-wider px-2 py-0.5 rounded-full bg-emerald-400 text-slate-950 shadow-2xs">
                  Active Model
                </span>
              </div>
              <p className="text-xs text-purple-100 font-medium mt-0.5">
                {activeGroup ? `Scoped to: ${activeGroup.name}` : `Conversational financial ledger queries`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={clearAiChat}
              title="Clear conversation"
              className="p-2 rounded-xl text-purple-100 hover:text-white hover:bg-white/20 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-purple-100 hover:text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-50/70">
          {aiMessages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-md shadow-purple-600/25">
                    <Bot className="w-5 h-5" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-blue-600 text-white rounded-tr-xs shadow-md shadow-blue-600/20 font-medium'
                      : 'bg-white text-slate-900 border-2 border-slate-200 rounded-tl-xs shadow-md font-medium'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>

                  {/* Structured data rendering per Module 11 */}
                  {msg.relatedData && (
                    <div className="mt-3.5 pt-3 border-t-2 border-slate-100 space-y-2">
                      {msg.relatedData.breakdown && (
                        <div className="bg-slate-50 rounded-xl p-3 border-2 border-slate-200 divide-y divide-slate-100 text-xs">
                          {msg.relatedData.breakdown.map((item, idx) => (
                            <div key={idx} className="flex justify-between py-1.5 font-bold">
                              <span className="text-slate-600">{item.label}</span>
                              <span className="font-black text-slate-950 font-mono">{item.value}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {msg.relatedData.actions && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {msg.relatedData.actions.map((act, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                onClose();
                                if (act.actionType === 'NAVIGATE') {
                                  navigate(act.payload);
                                }
                              }}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-200 transition-colors shadow-2xs"
                            >
                              {act.label}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <span
                    className={`block text-[10px] font-bold mt-2 ${
                      isUser ? 'text-blue-100 text-right' : 'text-slate-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 mt-0.5 overflow-hidden ring-2 ring-blue-500/30">
                    {currentUser.avatar ? (
                      <img src={currentUser.avatar} alt={currentUser.name} className="w-full h-full object-cover" />
                    ) : (
                      <UserIcon className="w-4 h-4" />
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {isAiThinking && (
            <div className="flex gap-3 items-center text-xs text-purple-700 font-bold">
              <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 animate-spin text-purple-600" />
              </div>
              <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-xs border-2 border-purple-200 shadow-md flex items-center gap-2">
                <span className="inline-block w-2 h-2 bg-purple-600 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="inline-block w-2 h-2 bg-purple-600 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="inline-block w-2 h-2 bg-purple-600 rounded-full animate-bounce"></span>
                <span className="text-slate-800 ml-1 text-xs font-black">Reading authorized ledger records...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts Carousel */}
        <div className="px-4 py-2.5 bg-white border-t border-slate-200 flex gap-2 overflow-x-auto no-scrollbar">
          {suggestedPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="text-xs whitespace-nowrap bg-blue-50 hover:bg-blue-100 text-blue-900 px-3.5 py-1.5 rounded-full transition-colors font-bold border border-blue-200 shrink-0"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3.5 sm:p-4 bg-white border-t-2 border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about expenses, who owes whom..."
              className="flex-1 bg-slate-50 border-2 border-slate-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 font-semibold placeholder:text-slate-400 focus:outline-hidden focus:border-purple-600"
            />
            <button
              type="submit"
              disabled={!input.trim() || isAiThinking}
              className="p-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all shrink-0 shadow-md shadow-purple-600/25"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
          <p className="text-[11px] font-medium text-center text-slate-500 mt-2">
            Protected by backend RBAC. Only authorized group records are queried.
          </p>
        </div>
      </div>
    </div>
  );
};
