import React from 'react';
import { useROC } from '../context/ROCContext';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart, 
  Bar, 
  Cell
} from 'recharts';
import { 
  Award, 
  Trophy, 
  Zap, 
  Star, 
  Target, 
  PieChart, 
  Briefcase, 
  ChevronRight,
  TrendingUp,
  Activity
} from 'lucide-react';

export const AnalyticsLeaderboardView: React.FC = () => {
  const { leaderboard } = useROC();

  // Recharts Chart Data
  const forecastAccuracyData = [
    { name: 'Q1-25', Accuracy: 94.2, WinRate: 31 },
    { name: 'Q2-25', Accuracy: 95.8, WinRate: 33 },
    { name: 'Q3-25', Accuracy: 96.5, WinRate: 35 },
    { name: 'Q4-25', Accuracy: 98.4, WinRate: 38 }
  ];

  const industryExpansionData = [
    { name: 'Cybersec', value: 45, color: '#10b981' },
    { name: 'Fintech', value: 38, color: '#3b82f6' },
    { name: 'Defense', value: 28, color: '#f59e0b' },
    { name: 'Healthcare', value: 24, color: '#06b6d4' },
    { name: 'Logistics', value: 18, color: '#6366f1' }
  ];

  const badges = [
    { title: 'President Club', desc: 'Closed $3M+ expansion ARR', color: 'border-yellow-600 text-yellow-500 bg-yellow-950/20' },
    { title: 'Telemetry Scout', desc: 'Identified 15+ container bursts', color: 'border-cyan-600 text-cyan-400 bg-cyan-950/20' },
    { title: 'Technical Closer', desc: 'Completed 40+ proof-of-concepts', color: 'border-emerald-600 text-emerald-400 bg-emerald-950/20' },
    { title: 'Adoption Guru', desc: 'Secured 95%+ renewal rates', color: 'border-indigo-600 text-indigo-400 bg-indigo-950/20' }
  ];

  return (
    <div className="space-y-6" id="analytics-gamification-board">
      {/* Header and SVM Overview */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-sans font-bold text-slate-100 flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-400" />
            Executive Analytics & Gamification Leaderboard
          </h2>
          <p className="text-xs text-slate-400 font-mono">Auditing revenue model accuracies, win-rates, and performance badges</p>
        </div>
      </div>

      {/* Analytics KPIs Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Forecast Accuracy */}
        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-400 uppercase">FORECAST ACCURACY</span>
          <div className="mt-2">
            <h3 className="text-2xl font-sans font-black text-slate-100">98.4%</h3>
            <p className="text-[10px] font-mono text-emerald-400 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              +1.2% over Q3 accuracy margin
            </p>
          </div>
        </div>

        {/* Win Rate */}
        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-400 uppercase">WIN RATE RATIO</span>
          <div className="mt-2">
            <h3 className="text-2xl font-sans font-black text-slate-100">38.2%</h3>
            <p className="text-[10px] font-mono text-slate-400 mt-1">Average pipeline win conversion</p>
          </div>
        </div>

        {/* Average Deal Size */}
        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-400 uppercase">AVERAGE EXPANSION SIZE</span>
          <div className="mt-2">
            <h3 className="text-2xl font-sans font-black text-emerald-400">$340k ACV</h3>
            <p className="text-[10px] font-mono text-slate-400 mt-1">SaaS upsell contract standard</p>
          </div>
        </div>

        {/* Total Active Badges */}
        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-400 uppercase">TELEMETRY BADGES AWARDED</span>
          <div className="mt-2">
            <h3 className="text-2xl font-sans font-black text-cyan-400">142 Medals</h3>
            <p className="text-[10px] font-mono text-slate-400 mt-1">Awarded to telemetry contributors</p>
          </div>
        </div>
      </div>

      {/* Middle Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recharts Chart 1 */}
        <div className="bg-slate-900/20 backdrop-blur p-5 rounded-xl border border-slate-800/80 space-y-4">
          <div>
            <h4 className="text-sm font-sans font-semibold text-slate-100 flex items-center gap-1.5">
              <Target className="w-4.5 h-4.5 text-cyan-400" />
              SaaS Win Rate & Forecast Accuracy Trends
            </h4>
            <p className="text-[11px] font-mono text-slate-500">Historical quarterly forecast modeling (%)</p>
          </div>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={forecastAccuracyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} fontFamily="JetBrains Mono" />
                <YAxis stroke="#64748b" fontSize={10} fontFamily="JetBrains Mono" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', borderRadius: '8px' }}
                  labelStyle={{ color: '#94a3b8', fontFamily: 'JetBrains Mono', fontSize: '11px' }}
                />
                <Line type="monotone" dataKey="Accuracy" name="Forecast Model Accuracy" stroke="#06b6d4" strokeWidth={2.5} />
                <Line type="monotone" dataKey="WinRate" name="Deal Win Rate" stroke="#10b981" strokeWidth={2} strokeDasharray="3 3" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recharts Chart 2 */}
        <div className="bg-slate-900/20 backdrop-blur p-5 rounded-xl border border-slate-800/80 space-y-4">
          <div>
            <h4 className="text-sm font-sans font-semibold text-slate-100 flex items-center gap-1.5">
              <PieChart className="w-4.5 h-4.5 text-emerald-400" />
              Expansion Margin by Industry Verticals
            </h4>
            <p className="text-[11px] font-mono text-slate-500">Sectors exhibiting highest container scaling rates ($ Millions)</p>
          </div>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={industryExpansionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={10} fontFamily="JetBrains Mono" />
                <YAxis stroke="#64748b" fontSize={10} fontFamily="JetBrains Mono" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', borderRadius: '8px' }}
                  labelStyle={{ color: '#94a3b8', fontFamily: 'JetBrains Mono', fontSize: '11px' }}
                />
                <Bar dataKey="value" strokeWidth={1} radius={[4, 4, 0, 0]}>
                  {industryExpansionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Section: Gamification Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leaderboard list - 2 Columns */}
        <div className="lg:col-span-2 bg-slate-900/10 border border-slate-800/60 rounded-xl overflow-hidden p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3">
            <div>
              <h4 className="text-sm font-sans font-semibold text-slate-100 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-400" />
                RevOps Gamification Leaderboard
              </h4>
              <p className="text-[11px] font-mono text-slate-500">Sales Representatives & Engineers ranked by quarterly expansion points</p>
            </div>
            <span className="bg-amber-950 text-amber-400 border border-amber-900 text-[9px] font-mono px-2 py-0.5 rounded font-bold">
              Q4 CRITERIA
            </span>
          </div>

          <div className="space-y-3.5">
            {leaderboard.map((member, idx) => (
              <div 
                key={member.id}
                className="p-3 bg-slate-950/40 border border-slate-850 rounded-lg flex items-center justify-between hover:border-slate-700 transition-all"
              >
                <div className="flex items-center gap-3">
                  {/* Rank */}
                  <span className="w-5 text-center font-mono font-bold text-slate-500 text-sm">
                    #{idx + 1}
                  </span>
                  {/* Avatar */}
                  <img 
                    src={member.avatar} 
                    alt={member.name} 
                    className="w-9 h-9 rounded-full border border-slate-800 shrink-0 object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-sans font-bold text-slate-100">{member.name}</span>
                      <span className="bg-slate-900 text-slate-500 border border-slate-850 text-[8px] font-mono px-1 rounded uppercase">
                        {member.role}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {member.achievements.map(ach => (
                        <span key={ach} className="text-[8px] font-mono font-bold text-slate-400 border border-slate-900 bg-slate-950 px-1 py-0.1 rounded">
                          {ach}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xs font-mono text-emerald-400 font-bold">{member.metricValue}</div>
                  <span className="text-[9px] font-mono text-slate-500 font-bold">
                    Score: {member.score} pts
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievement Medals list - 1 Column */}
        <div className="bg-slate-900/10 border border-slate-800/60 rounded-xl p-5 flex flex-col justify-between shadow-lg">
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-sans font-semibold text-slate-100 flex items-center gap-1.5">
                <Star className="w-4.5 h-4.5 text-amber-400 animate-spin-slow" />
                Quarterly Achievement Badges
              </h4>
              <p className="text-[11px] font-mono text-slate-500">Unlocks available for finding and logging signals</p>
            </div>

            <div className="space-y-3.5">
              {badges.map((badge, idx) => (
                <div key={idx} className={`p-3 border rounded-lg flex items-start gap-2.5 ${badge.color}`}>
                  <Zap className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-xs font-sans font-bold">{badge.title}</h5>
                    <p className="text-[11px] text-slate-400 font-sans leading-tight mt-0.5">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[9px] text-slate-500 font-mono border-t border-slate-900 pt-3">
            Leaderboard resets automatically on Q1 boundaries.
          </div>
        </div>
      </div>
    </div>
  );
};
