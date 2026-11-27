import React, { useState, useRef, useEffect } from 'react';
import { useROC } from '../context/ROCContext';
import { 
  Bot, 
  Send, 
  Sparkles, 
  MessageSquare, 
  ChevronRight, 
  User, 
  CornerDownLeft,
  X,
  RefreshCw,
  Terminal
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'USER' | 'COPILOT';
  text: string;
  timestamp: string;
}

export const CopilotView: React.FC = () => {
  const { runCopilotQuery } = useROC();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-init',
      sender: 'COPILOT',
      text: "### ROC AI Copilot Online.\n\nI am connected to the core RevOps data network containing **500 customer twin configurations**, **20,000 active telemetry streams**, and **5,000 alert metrics**.\n\nSelect a canned query below or type your custom research prompt to isolate commercial expansion ARR.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const samplePrompts = [
    { label: '🎯 Accounts likely to buy', query: 'Show customers likely to buy this quarter.' },
    { label: '⚠️ Seat capacity breaches', query: 'Which customers exceeded licensed capacity?' },
    { label: '🌏 Largest APAC expansion', query: 'What is the largest expansion opportunity in APAC?' },
    { label: '🛠️ Support signals upsell', query: 'Summarize Support cases indicating upsell.' },
    { label: '📈 Q4 revenue prediction', query: 'Predict next quarter revenue.' },
    { label: '💼 AE pipeline audit', query: 'Which AEs have no pipeline?' }
  ];

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      sender: 'USER',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI thinking and response
    setTimeout(() => {
      const responseText = runCopilotQuery(textToSend);
      const aiMsg: ChatMessage = {
        id: `msg-ai-${Date.now()}`,
        sender: 'COPILOT',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1000);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[650px]" id="copilot-workspace">
      
      {/* Quick Prompts Sidebar - 1 Column */}
      <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-4 flex flex-col justify-between h-full">
        <div className="space-y-4">
          <div>
            <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Copilot Playbooks
            </h3>
            <p className="text-[10px] text-slate-500 font-mono mt-1">One-click GTM queries matching pipeline telemetry</p>
          </div>

          <div className="space-y-2">
            {samplePrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p.query)}
                className="w-full text-left p-2.5 rounded-lg bg-slate-900/60 border border-slate-850 hover:border-slate-700/80 hover:bg-slate-900 text-xs font-sans text-slate-300 transition-all flex items-center justify-between"
              >
                <span>{p.label}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
              </button>
            ))}
          </div>
        </div>

        {/* HUD calibration */}
        <div className="p-3 bg-slate-950/80 border border-slate-900 rounded-lg text-[9px] font-mono text-slate-500 leading-normal">
          <div className="flex items-center gap-1 text-emerald-400 font-bold mb-1">
            <Terminal className="w-3 h-3 text-emerald-400" />
            SYS_COPILOT_ONLINE
          </div>
          LLM Model: Gemini 2.5 Pro<br/>
          Context Window: 32,000 telemetry units<br/>
          API Latency: 145ms
        </div>
      </div>

      {/* Main Chat Deck - 3 Columns */}
      <div className="lg:col-span-3 bg-slate-950 border border-slate-800 rounded-xl flex flex-col h-full overflow-hidden shadow-lg">
        {/* Chat Header */}
        <div className="p-4 bg-slate-950/80 border-b border-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center shadow-[0_0_12px_rgba(34,211,238,0.2)]">
              <Bot className="w-5 h-5 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-sm font-sans font-bold text-slate-100 flex items-center gap-1.5">
                RevOps Automated Copilot (ROC AI)
              </h3>
              <span className="text-[9px] font-mono text-emerald-400 flex items-center gap-1 font-bold">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                CONNECTED TO AUDIT TELEMETRY
              </span>
            </div>
          </div>

          <button 
            onClick={() => setMessages([
              {
                id: 'msg-init',
                sender: 'COPILOT',
                text: "### ROC AI Copilot Online.\n\nI am connected to the core RevOps data network containing **500 customer twin configurations**, **20,000 active telemetry streams**, and **5,000 alert metrics**.\n\nSelect a canned query below or type your custom research prompt to isolate commercial expansion ARR.",
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
              }
            ])}
            className="text-[10px] font-mono text-slate-500 hover:text-slate-300 flex items-center gap-1"
          >
            Clear History
          </button>
        </div>

        {/* Message Panel Scroll area */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin scrollbar-thumb-slate-800 select-text">
          {messages.map(msg => (
            <div 
              key={msg.id}
              className={`flex gap-3 max-w-[85%] ${
                msg.sender === 'USER' ? 'ml-auto flex-row-reverse' : ''
              }`}
            >
              {/* Avatar indicator */}
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                msg.sender === 'USER' 
                  ? 'bg-slate-900 border-slate-800 text-slate-400' 
                  : 'bg-gradient-to-tr from-cyan-500 to-blue-500 border-transparent text-slate-950'
              }`}>
                {msg.sender === 'USER' ? <User className="w-4 h-4" /> : <Bot className="w-4.5 h-4.5 stroke-[2.5]" />}
              </div>

              {/* Message text bubble */}
              <div className={`p-3.5 rounded-xl border ${
                msg.sender === 'USER'
                  ? 'bg-slate-900/40 border-slate-800 text-slate-200 rounded-tr-none'
                  : 'bg-slate-950 border-slate-900 text-slate-300 rounded-tl-none whitespace-pre-wrap leading-relaxed font-sans text-xs'
              }`}>
                {/* Simple parse for markdown titles */}
                {msg.text.split('\n').map((line, lIdx) => {
                  if (line.startsWith('### ')) {
                    return <h4 key={lIdx} className="font-sans font-bold text-slate-100 text-sm mt-2 mb-1.5">{line.replace('### ', '')}</h4>;
                  }
                  if (line.startsWith('* ')) {
                    return <li key={lIdx} className="ml-4 list-disc text-slate-300 mt-0.5">{line.replace('* ', '')}</li>;
                  }
                  if (line.startsWith('- ')) {
                    return <li key={lIdx} className="ml-4 list-square text-slate-300 mt-0.5">{line.replace('- ', '')}</li>;
                  }
                  return <p key={lIdx} className="mt-1 leading-normal text-slate-300">{line}</p>;
                })}
                <span className="block text-[8px] font-mono text-slate-500 mt-2 text-right uppercase">
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center text-slate-950 shrink-0">
                <Bot className="w-4.5 h-4.5 stroke-[2.5]" />
              </div>
              <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-900 text-slate-400 text-xs rounded-tl-none flex items-center gap-1.5">
                <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                <span>AI Agent is scanning telemetry model...</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-slate-950 border-t border-slate-900">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="relative flex items-center"
          >
            <input
              type="text"
              placeholder="Type customer lookup query (e.g. 'Show accounts likely to buy this quarter')..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full bg-slate-900 text-slate-200 pl-4 pr-16 py-3 text-xs border border-slate-800 rounded-xl focus:outline-none focus:border-slate-700"
            />
            <div className="absolute right-2 inset-y-0 flex items-center gap-2">
              <button
                type="submit"
                className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-sans font-bold p-1.5 rounded-lg transition-all"
              >
                <CornerDownLeft className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
