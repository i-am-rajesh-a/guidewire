import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  Bot,
  User,
  HelpCircle,
  Copy,
  Check,
  RefreshCw,
  Zap
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

const PRESET_QUESTIONS = [
  'How do we structure Gosu plugins so developers can build 100% offline without Guidewire access?',
  'What Anti-Corruption Layer (ACL) pattern ensures Guidewire bundle transactions are never corrupted by AI errors?',
  'How should QA design contract tests and synthetic datasets to validate non-deterministic OCR?',
  'What are the critical Day 1-30 milestones to de-risk before any cloud dev environments are provisioned?'
];

export const AIAdvisorChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: `Hello! I am your **Guidewire AI Strategic Implementation Advisor**. 

I specialize in designing architectures, Gosu plugin abstractions, and contract-first workflows for Guidewire PolicyCenter—specifically under the constraint of **limited or delayed access to live Guidewire and AI environments**.

Ask me any architecture question, request custom Gosu plugin code, or click one of the strategic questions below!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputPrompt;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputPrompt('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: query,
          role: 'Enterprise Architect & Gosu Developer',
          systemContext:
            'Guidewire PolicyCenter 8 AI Document Automation Modules implementation with severe limited environment access constraint.'
        })
      });

      const data = await response.json();
      const assistantText = data.content || data.fallbackText || 'Strategy consultation generated.';

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: assistantText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('AI consultation error:', err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: `Unable to complete AI consultation request: ${err.message || 'Network error'}. Please verify your environment settings.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyMessage = (msgId: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(msgId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Header Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-white shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <h2 className="text-base sm:text-lg font-bold">Interactive Strategic Planning Advisor</h2>
          </div>
          <p className="text-xs text-slate-300">
            Powered by Gemini 3.7 Flash • Real-time Guidewire & AI Architecture Consultation
          </p>
        </div>
      </div>

      {/* Preset Strategy Question Chips */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-2">
        <span className="text-[10px] font-bold text-slate-900 uppercase tracking-widest block flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5 text-indigo-600" />
          Recommended Strategic Questions for Your Constraint:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {PRESET_QUESTIONS.map((q, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(q)}
              disabled={isLoading}
              className="text-left p-2.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs text-slate-800 transition flex items-center justify-between gap-2 disabled:opacity-50 cursor-pointer"
            >
              <span className="line-clamp-1 font-medium">{q}</span>
              <Zap className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden flex flex-col min-h-[480px]">
        {/* Messages Scroll Area */}
        <div className="flex-1 p-5 space-y-5 overflow-y-auto max-h-[550px]">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                {!isUser && (
                  <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-xs">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-3xl rounded-xl p-4 text-xs sm:text-sm space-y-2 relative group ${
                    isUser
                      ? 'bg-indigo-600 text-white rounded-br-none shadow-xs'
                      : 'bg-slate-50 border border-slate-200 text-slate-800 rounded-bl-none'
                  }`}
                >
                  <div className={`flex items-center justify-between text-[10px] pb-1 border-b ${isUser ? 'border-white/20 text-indigo-100' : 'border-slate-200 text-slate-500'}`}>
                    <span className="font-semibold">{isUser ? 'You' : 'Guidewire AI Advisor'}</span>
                    <span>{msg.timestamp}</span>
                  </div>

                  <div className="leading-relaxed whitespace-pre-wrap font-sans">
                    {msg.text}
                  </div>

                  {!isUser && (
                    <button
                      onClick={() => handleCopyMessage(msg.id, msg.text)}
                      className="absolute right-2 top-2 p-1.5 rounded-md bg-white border border-slate-200 text-slate-600 opacity-0 group-hover:opacity-100 transition text-[10px] shadow-xs cursor-pointer"
                      title="Copy response"
                    >
                      {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    </button>
                  )}
                </div>

                {isUser && (
                  <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-white shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 justify-start items-center text-xs text-slate-500">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white animate-pulse">
                <RefreshCw className="w-4 h-4 animate-spin" />
              </div>
              <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl rounded-bl-none text-slate-700 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-bounce" />
                <span>Formulating architecture recommendations and Gosu stubs...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-slate-50 border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask about Gosu patterns, OpenAPI specs, confidence routing, or QA test strategies..."
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              disabled={isLoading}
              className="flex-1 px-4 py-2.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-indigo-500 shadow-xs"
            />
            <button
              type="submit"
              disabled={isLoading || !inputPrompt.trim()}
              className="px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition flex items-center gap-1.5 disabled:opacity-50 shadow-xs cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Consult</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
