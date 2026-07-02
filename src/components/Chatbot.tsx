import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Bot, User, ChevronRight } from 'lucide-react';
import { ChatMessage } from '../types';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      text: "Cordial greetings, Madame/Monsieur. I am your Royal Concierge at the Azure Grand Hotel. How may I orchestrate your perfect Côte d'Azur escape today? I am at your service to discuss our suites, dining bookings, spa therapies, or organize luxury excursions.",
      timestamp: new Date().toISOString()
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: textToSend,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const chatHistory = [...messages, userMsg].map(m => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: chatHistory })
      });

      if (!res.ok) throw new Error("Connection failed");

      const replyData = await res.json();
      
      setMessages(prev => [...prev, {
        id: `ai-${Date.now()}`,
        role: "model",
        text: replyData.text,
        timestamp: new Date().toISOString()
      }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, {
        id: `err-${Date.now()}`,
        role: "model",
        text: "I do apologize, Madame/Monsieur. My communications are experiencing a slight wind. I invite you to explore our suites or dining tabs directly.",
        timestamp: new Date().toISOString()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const quickPrompts = [
    { label: "Available Suites", text: "What suites do you have available and what are their prices?" },
    { label: "Michelin Dining", text: "Tell me about your 3 Michelin star restaurant and signature dishes." },
    { label: "Exclusive Promos", text: "What are your active VIP promotional codes for booking?" },
    { label: "Spa Treatments", text: "What wellness therapies do you offer at your cliffside spa?" }
  ];

  // Helper to render luxury text (handles bold and bullet points)
  const formatText = (text: string) => {
    return text.split('\n').map((line, idx) => {
      let content: React.ReactNode = line;
      
      // Handle simple bullet points
      if (line.trim().startsWith('-') || line.trim().startsWith('*')) {
        const pureText = line.trim().substring(1).trim();
        content = (
          <li className="list-disc ml-4 my-1 pl-1 text-navy-100">
            {parseBold(pureText)}
          </li>
        );
      } else {
        content = <p className="mb-2 leading-relaxed">{parseBold(line)}</p>;
      }

      return <div key={idx}>{content}</div>;
    });
  };

  const parseBold = (str: string) => {
    const parts = str.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        return <strong key={i} className="text-gold-300 font-semibold">{part}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans" id="ai-concierge-chatbot">
      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 bg-navy-900 hover:bg-navy-800 text-white border border-gold-400/40 p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 group"
          aria-label="Open Concierge Chatbot"
        >
          <div className="relative">
            <MessageSquare className="h-6 w-6 text-gold-400 group-hover:rotate-6 transition-transform" />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gold-500"></span>
            </span>
          </div>
          <span className="font-serif tracking-wider text-sm pr-1 text-gold-100 uppercase hidden sm:inline">Royal Concierge</span>
        </button>
      )}

      {/* Floating Chat Panel */}
      {isOpen && (
        <div className="w-[92vw] sm:w-[420px] h-[600px] max-h-[85vh] rounded-2xl shadow-3xl overflow-hidden glass-panel border border-gold-400/30 flex flex-col transition-all duration-500 transform translate-y-0 scale-100">
          
          {/* Header */}
          <div className="bg-navy-950 px-5 py-4 border-b border-gold-400/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full border border-gold-400/30 flex items-center justify-center bg-navy-900 shadow-inner">
                <Sparkles className="h-5 w-5 text-gold-400 animate-pulse" />
              </div>
              <div>
                <h4 className="font-serif text-gold-100 font-semibold text-base tracking-wider">Azure Royal Concierge</h4>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-[10px] text-emerald-400 uppercase font-mono tracking-widest">En Service • Live AI</span>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              className="text-navy-300 hover:text-gold-400 transition-colors p-1.5 rounded-full hover:bg-navy-900/60"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Chat area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-navy-950/20" ref={scrollRef}>
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 border ${
                  m.role === 'user' 
                    ? 'bg-gold-500/10 border-gold-500/30 text-gold-300' 
                    : 'bg-navy-900 border-gold-400/20 text-gold-400'
                }`}>
                  {m.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>

                <div className={`rounded-2xl px-4 py-3 text-sm ${
                  m.role === 'user'
                    ? 'bg-gold-500/10 text-gold-100 rounded-tr-none border border-gold-400/20'
                    : 'bg-navy-900/95 text-navy-50 rounded-tl-none border border-navy-800'
                }`}>
                  {m.role === 'model' ? formatText(m.text) : <p className="leading-relaxed">{m.text}</p>}
                  <span className="block text-[9px] text-navy-400 font-mono mt-1 text-right">
                    {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3 max-w-[85%]">
                <div className="h-8 w-8 rounded-full bg-navy-900 border border-gold-400/20 flex items-center justify-center text-gold-400">
                  <Bot className="h-4 w-4 animate-bounce" />
                </div>
                <div className="bg-navy-900/90 text-navy-200 rounded-2xl rounded-tl-none px-4 py-3 text-sm border border-navy-800 flex items-center gap-1 shadow-md">
                  <span className="h-1.5 w-1.5 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="h-1.5 w-1.5 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="h-1.5 w-1.5 bg-gold-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            )}
          </div>

          {/* Quick reply tags */}
          {messages.length === 1 && (
            <div className="px-4 py-2 bg-navy-950/40 border-t border-navy-900 flex flex-wrap gap-1.5 overflow-x-auto">
              {quickPrompts.map((qp, i) => (
                <button
                  key={i}
                  onClick={() => handleSend(qp.text)}
                  className="text-[11px] text-gold-300/90 bg-navy-900/80 hover:bg-gold-500/10 hover:text-gold-100 px-2.5 py-1 rounded-full border border-gold-400/10 hover:border-gold-400/30 transition-all flex items-center gap-0.5 whitespace-nowrap"
                >
                  {qp.label}
                  <ChevronRight className="h-3 w-3" />
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 bg-navy-950 border-t border-gold-400/15 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
              placeholder="Inquire about suites, dining, spa..."
              className="flex-1 bg-navy-900 text-white text-sm rounded-xl px-4 py-2.5 border border-gold-400/10 focus:border-gold-400/30 outline-none placeholder:text-navy-400 font-sans"
            />
            <button
              onClick={() => handleSend(input)}
              disabled={!input.trim()}
              className="bg-gold-500 hover:bg-gold-600 disabled:bg-navy-800 text-navy-950 p-2.5 rounded-xl transition-all font-semibold flex items-center justify-center border border-gold-400/20 shadow-md cursor-pointer disabled:cursor-not-allowed"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
