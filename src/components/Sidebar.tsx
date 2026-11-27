import React from 'react';
import { useROC } from '../context/ROCContext';
import { 
  LayoutDashboard, 
  Globe, 
  Users, 
  TrendingUp, 
  Key, 
  Wrench, 
  Cpu, 
  RefreshCw, 
  DollarSign, 
  Bot, 
  Database,
  Award,
  Bell,
  Activity,
  ChevronRight,
  GraduationCap,
  BookOpen
} from 'lucide-react';

interface SidebarProps {
  onOpenCopilot: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenCopilot }) => {
  const { activeTab, setActiveTab, activeAlertsCount, notifications, onboarding } = useROC();

  const primaryNavItems = [
    { name: 'Dashboard', icon: LayoutDashboard, category: 'CORE' },
    { name: 'Mission Control', icon: Globe, category: 'CORE' },
    { name: 'Customers', icon: Users, category: 'CORE' },
    { name: 'Opportunities', icon: TrendingUp, category: 'REVENUE' },
    { name: 'License Intelligence', icon: Key, category: 'INTELLIGENCE' },
    { name: 'Support Signals', icon: Wrench, category: 'SIGNALS' },
    { name: 'Engineering Signals', icon: Cpu, category: 'SIGNALS' },
    { name: 'Renewals', icon: RefreshCw, category: 'REVENUE' },
    { name: 'Revenue Leakage', icon: DollarSign, category: 'INTELLIGENCE' },
    { name: 'AI Copilot', icon: Bot, category: 'INTELLIGENCE' },
    { name: 'CRM Integration', icon: Database, category: 'INTELLIGENCE' },
    { name: 'Analytics & Leaderboard', icon: Award, category: 'CORE' },
    
    // Learning & Onboarding Hubs
    { name: 'Onboarding Hub', icon: GraduationCap, category: 'LEARNING' },
    { name: 'Embedded Knowledge Hub', icon: BookOpen, category: 'LEARNING' }
  ];

  return (
    <aside className="w-64 bg-slate-950 border-r border-slate-800 flex flex-col h-screen overflow-hidden select-none" id="roc-sidebar">
      {/* Brand Logo Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            <Activity className="w-5 h-5 text-slate-950 stroke-[2.5]" />
          </div>
          <div>
            <span className="font-sans font-bold text-slate-100 text-sm tracking-wide">REV-OPS (ROC)</span>
            <div className="text-[9px] font-mono text-emerald-400 font-medium tracking-widest flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              COMMAND CENTER
            </div>
          </div>
        </div>
        <div className="relative">
          <Bell className="w-4 h-4 text-slate-400 cursor-pointer hover:text-slate-200" />
          {activeAlertsCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white font-mono text-[8px] px-1 rounded-full border border-slate-950 font-bold animate-pulse">
              {activeAlertsCount}
            </span>
          )}
        </div>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto py-3 px-2 space-y-4 scrollbar-thin scrollbar-thumb-slate-800">
        {/* Categories grouping */}
        {['CORE', 'REVENUE', 'INTELLIGENCE', 'SIGNALS', 'LEARNING'].map(cat => {
          const items = primaryNavItems.filter(item => item.category === cat);
          return (
            <div key={cat} className="space-y-1">
              <div className="px-3 text-[9px] font-mono font-bold text-slate-500 tracking-wider">
                {cat}
              </div>
              {items.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.name;
                
                // Show progressive milestone details if applicable
                const isDay1Locked = onboarding && onboarding.currentDayIndex === 1 && 
                  ['Opportunities', 'License Intelligence', 'Revenue Leakage', 'Analytics & Leaderboard', 'Mission Control'].includes(item.name);
                const isWeek2Locked = onboarding && onboarding.currentDayIndex === 2 && 
                  ['Mission Control'].includes(item.name);
                const isAnyLocked = isDay1Locked || isWeek2Locked;

                return (
                  <button
                    key={item.name}
                    id={`nav-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => setActiveTab(item.name)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-sans transition-all duration-150 ${
                      isActive 
                        ? 'bg-slate-800/60 border border-slate-700/80 text-emerald-400 font-medium shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]' 
                        : 'text-slate-400 hover:bg-slate-900/60 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
                      <span className={isAnyLocked ? 'text-slate-550' : ''}>{item.name}</span>
                    </div>
                    {item.name === 'AI Copilot' ? (
                      <span className="bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-mono text-[8px] font-bold px-1 py-0.2 rounded uppercase tracking-wider">
                        AI
                      </span>
                    ) : isAnyLocked ? (
                      <span className="text-[10px] text-slate-600">
                        🔒
                      </span>
                    ) : item.name === 'License Intelligence' && activeAlertsCount > 0 ? (
                      <span className="bg-rose-950 border border-rose-800 text-rose-400 font-mono text-[9px] px-1.5 py-0.1 rounded font-bold animate-pulse">
                        {activeAlertsCount}
                      </span>
                    ) : (
                      <ChevronRight className={`w-3 h-3 text-slate-600 transition-transform ${isActive ? 'rotate-90 text-emerald-400' : 'group-hover:translate-x-0.5'}`} />
                    )}
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* Streaming Bottom Logs panel (Bloomberg terminal style) */}
      <div className="p-3 border-t border-slate-900 bg-slate-950/90 text-[10px] font-mono text-slate-400 space-y-1.5 select-text">
        <div className="flex items-center justify-between text-slate-500 uppercase tracking-widest text-[8px]">
          <span>Live Streams</span>
          <span className="flex items-center gap-1">
            <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></span>
            SYS_HEALTH
          </span>
        </div>
        <div className="h-20 overflow-y-auto space-y-1.5 pr-1 scrollbar-none text-[9px] leading-tight">
          {notifications.map((note, index) => (
            <div key={index} className="border-l border-slate-800 pl-1.5 hover:border-emerald-500 transition-all">
              <span className="text-emerald-500">[{new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'})}]</span> {note}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};
