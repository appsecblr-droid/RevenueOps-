import React from 'react';
import { useROC } from '../context/ROCContext';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart, 
  Bar, 
  Cell, 
  PieChart, 
  Pie 
} from 'recharts';
import { 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  DollarSign, 
  ArrowUpRight, 
  Map, 
  ChevronRight,
  ShieldAlert,
  Zap,
  Globe,
  Sparkles,
  Activity
} from 'lucide-react';

import { ContextualHelp } from './AIOOnboardingWidgets';

export const DashboardView: React.FC = () => {
  const { 
    customers, 
    opportunities, 
    alerts, 
    totalRevenue, 
    expansionRevenue, 
    upsellPipeline, 
    revenueLeakageTotal,
    convertAlertToOpportunity,
    dismissAlert,
    setSelectedCustomerId,
    setActiveTab
  } = useROC();

  // Filter out top high-urgency alerts
  const activeAlerts = alerts.filter(a => a.status === 'Active').slice(0, 5);

  // Math totals
  const openOpportunities = opportunities.filter(o => o.status === 'Open' || o.status === 'In Progress');
  const largestOpportunity = [...opportunities]
    .sort((a, b) => b.estimatedRevenue - a.estimatedRevenue)[0];

  // 1. Data for Recharts Area Trend
  const opportunityTrendData = [
    { name: 'Jan', value: 12.4, target: 11.5 },
    { name: 'Feb', value: 15.1, target: 13.0 },
    { name: 'Mar', value: 18.2, target: 15.0 },
    { name: 'Apr', value: 22.8, target: 18.0 },
    { name: 'May', value: 25.4, target: 21.0 },
    { name: 'Jun', value: upsellPipeline / 1000000, target: 24.5 }
  ];

  // 2. Data for Pipeline Funnel
  const funnelData = [
    { stage: 'Telemetry Leads', count: 1240, value: '$45.2M', rate: '100%' },
    { stage: 'AI Qualified', count: 820, value: '$32.1M', rate: '66%' },
    { stage: 'Demo/POC', count: 410, value: '$18.4M', rate: '33%' },
    { stage: 'Contract Sent', count: 180, value: '$8.2M', rate: '14%' },
    { stage: 'Closed Won', count: 95, value: '$4.2M', rate: '7.6%' }
  ];

  // 3. Data for Region breakdown
  const regionBreakdown = [
    { name: 'AMER', value: 45, color: '#3b82f6' }, // blue
    { name: 'EMEA', value: 28, color: '#10b981' }, // emerald
    { name: 'APAC', value: 18, color: '#06b6d4' }, // cyan
    { name: 'LATAM', value: 9, color: '#f59e0b' }   // amber
  ];

  // Top Customers by ACV
  const topCustomers = [...customers]
    .sort((a, b) => b.annualContractValue - a.annualContractValue)
    .slice(0, 5);

  return (
    <div className="space-y-6" id="dashboard-view-container">
      {/* Top Floating Ticker */}
      <div className="bg-slate-950/60 backdrop-blur border border-slate-800/80 px-4 py-1.5 rounded-lg flex items-center justify-between overflow-hidden">
        <div className="text-[10px] font-mono text-emerald-400 font-bold tracking-widest flex items-center gap-2 flex-shrink-0">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
          ROC SIGNAL NETWORK ACTIVE:
        </div>
        <div className="flex items-center gap-8 overflow-x-auto whitespace-nowrap scrollbar-none text-[11px] font-mono pl-4 text-slate-300">
          <div>AMER ACV: <span className="text-emerald-400 font-bold">$84.2M</span> <span className="text-emerald-500 font-bold text-[9px]">(+14.2%)</span></div>
          <div>EMEA ACV: <span className="text-emerald-400 font-bold">$51.0M</span> <span className="text-emerald-500 font-bold text-[9px]">(+8.5%)</span></div>
          <div>APAC ACV: <span className="text-emerald-400 font-bold">$34.5M</span> <span className="text-cyan-400 font-bold text-[9px]">(+22.1%)</span></div>
          <div>LATAM ACV: <span className="text-emerald-400 font-bold">$14.8M</span> <span className="text-amber-400 font-bold text-[9px]">(+5.4%)</span></div>
          <div>ACTIVE TOPOLOGY STREAM: <span className="text-cyan-400">20,412 containers/sec</span></div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Annual Contract Value */}
        <div className="bg-slate-900/40 backdrop-blur p-4 rounded-xl border border-slate-800 flex flex-col justify-between hover:border-slate-700/80 transition-all duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="text-xs font-mono text-slate-400">TOTAL SYSTEM ARR</span>
              <ContextualHelp 
                widgetId="total-arr"
                title="Total Annual Recurring Revenue (ARR)"
                business="Represents the aggregated annualized contract value of active licenses in our portfolio."
                technical="Computed daily by scanning linked customer agreements and matching active licensing seats."
                commercial="Every 1% ARR expansion increases regional bonuses. Target renewal confidence is set at 95%."
                scenario="Titanium Corp upgraded to standard Sentinel SKU, adding $450k in high-margin SaaS recurring revenue."
                playbook="SaaS ARR Acceleration Playbook"
              />
            </div>
            <div className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-sans font-bold text-slate-50 tracking-tight">
              ${(totalRevenue / 1000000).toFixed(1)}M
            </h3>
            <div className="flex items-center gap-1.5 mt-1 text-[10px] font-mono text-emerald-400">
              <TrendingUp className="w-3 h-3" />
              <span>+18.4% vs baseline Q1</span>
            </div>
          </div>
        </div>

        {/* Expansion Revenue Closed */}
        <div className="bg-slate-900/40 backdrop-blur p-4 rounded-xl border border-slate-800 flex flex-col justify-between hover:border-slate-700/80 transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400">EXPANSION ACV CLOSED</span>
            <div className="p-1.5 bg-cyan-500/10 text-cyan-400 rounded-lg">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-sans font-bold text-slate-50 tracking-tight">
              ${(expansionRevenue / 1000000).toFixed(1)}M
            </h3>
            <div className="flex items-center gap-1.5 mt-1 text-[10px] font-mono text-cyan-400">
              <CheckCircle className="w-3 h-3" />
              <span>92% of target quota hit</span>
            </div>
          </div>
        </div>

        {/* Upsell Pipeline Detected */}
        <div className="bg-slate-900/40 backdrop-blur p-4 rounded-xl border border-slate-800 flex flex-col justify-between hover:border-slate-700/80 transition-all duration-200">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-400">ACTIVE TELEMETRY PIPE</span>
            <div className="p-1.5 bg-amber-500/10 text-amber-400 rounded-lg">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-sans font-bold text-slate-50 tracking-tight">
              ${(upsellPipeline / 1000000).toFixed(1)}M
            </h3>
            <div className="flex items-center gap-1.5 mt-1 text-[10px] font-mono text-slate-400">
              <span>{openOpportunities.length} opportunities detected</span>
            </div>
          </div>
        </div>

        {/* Active Leakage Threat */}
        <div className="bg-slate-900/40 backdrop-blur p-4 rounded-xl border border-slate-800 flex flex-col justify-between hover:border-slate-700/80 transition-all duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <span className="text-xs font-mono text-slate-400">REVENUE LEAKAGE VALUE</span>
              <ContextualHelp 
                widgetId="rev-leakage"
                title="Unbilled Capacity (Revenue Leakage)"
                business="Revenue Leakage flags active connected infrastructure nodes consuming un-contracted core software services."
                technical="Logs connected daemon counts and flags when utilization spikes surpass purchased quotas by over 10%."
                commercial="Pitch an upgrade SKU immediately to align usage metrics without aggressive compliance audit logs."
                scenario="Zenith Logistics operated 115% above quota, translating to a $240k unbilled commercial expand signal."
                playbook="Commercial Quota Recovery Playbook"
              />
            </div>
            <div className="p-1.5 bg-rose-500/10 text-rose-400 rounded-lg">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2">
            <h3 className="text-2xl font-sans font-bold text-rose-400 tracking-tight">
              ${(revenueLeakageTotal / 1000000).toFixed(1)}M
            </h3>
            <div className="flex items-center gap-1.5 mt-1 text-[10px] font-mono text-rose-500">
              <span>Unbilled compliance seats</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Charts & Briefing Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns for Charts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Revenue Opportunity Trend & Region breakdown */}
          <div className="bg-slate-900/20 backdrop-blur border border-slate-800/80 p-5 rounded-xl space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-sans font-semibold text-slate-100 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  Expansion Revenue Opportunity Velocity
                </h4>
                <p className="text-[11px] font-mono text-slate-500">Actual vs target expansion ARR pipelines ($ Millions)</p>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded"></span>
                  <span className="text-slate-400">Actual</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-slate-700 rounded"></span>
                  <span className="text-slate-500">Baseline</span>
                </div>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={opportunityTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="actualColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={10} fontFamily="JetBrains Mono" />
                  <YAxis stroke="#64748b" fontSize={10} fontFamily="JetBrains Mono" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', borderRadius: '8px' }}
                    labelStyle={{ color: '#94a3b8', fontFamily: 'JetBrains Mono', fontSize: '11px' }}
                    itemStyle={{ color: '#10b981', fontFamily: 'sans-serif', fontSize: '12px' }}
                  />
                  <Area type="monotone" dataKey="value" stroke="#10b981" fillOpacity={1} fill="url(#actualColor)" strokeWidth={2} />
                  <Area type="monotone" dataKey="target" stroke="#475569" fillOpacity={0} strokeDasharray="4 4" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pipeline Funnel Analysis & Top Customers bento */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Sales Pipeline Funnel */}
            <div className="bg-slate-900/20 backdrop-blur border border-slate-800/80 p-5 rounded-xl space-y-4">
              <div>
                <h4 className="text-sm font-sans font-semibold text-slate-100">AI-Assisted Commercial Funnel</h4>
                <p className="text-[11px] font-mono text-slate-500">Continuous telemetry conversion rates</p>
              </div>
              <div className="space-y-3.5">
                {funnelData.map((f, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">{f.stage}</span>
                      <div className="space-x-2 text-slate-500">
                        <span className="text-emerald-400 font-bold">{f.count}</span>
                        <span>•</span>
                        <span className="text-slate-300">{f.value}</span>
                      </div>
                    </div>
                    <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800/60">
                      <div 
                        className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-full rounded-full" 
                        style={{ width: f.rate }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Revenue Customer list */}
            <div className="bg-slate-900/20 backdrop-blur border border-slate-800/80 p-5 rounded-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-sans font-semibold text-slate-100">Top Strategic Contracts</h4>
                  <p className="text-[11px] font-mono text-slate-500">Highest current ARR customers</p>
                </div>
                <button 
                  onClick={() => setActiveTab('Customers')}
                  className="text-xs font-mono text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                >
                  View All <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="space-y-3">
                {topCustomers.map((cust, idx) => (
                  <div 
                    key={cust.id} 
                    onClick={() => {
                      setSelectedCustomerId(cust.id);
                      setActiveTab('Customers');
                    }}
                    className="flex items-center justify-between p-2 rounded-lg bg-slate-950/40 border border-slate-800/40 hover:border-slate-700/80 cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded bg-slate-800 flex items-center justify-center font-mono text-xs font-bold text-cyan-400">
                        {cust.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="text-xs font-sans text-slate-200 font-medium truncate max-w-[120px]">{cust.name}</div>
                        <div className="text-[9px] font-mono text-slate-500">{cust.industry} • {cust.region}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-mono text-emerald-400 font-bold">${(cust.annualContractValue / 1000).toFixed(0)}k</div>
                      <div className="text-[9px] font-mono text-slate-400">Score: {cust.healthScore}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Column for Copilot summary and alerts */}
        <div className="space-y-6">
          {/* AI Executive Summary Generated by AI */}
          <div className="bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800 p-5 rounded-xl space-y-4 shadow-[0_4px_25px_rgba(0,0,0,0.5)]">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-sans font-bold text-slate-50 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                ROC Copilot Executive Briefing
              </h4>
              <span className="bg-emerald-950 text-emerald-400 font-mono text-[9px] px-1.5 py-0.5 rounded border border-emerald-800 font-bold">
                REAL-TIME AI
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              "We have evaluated <strong>500 active directories</strong> across all regional domains. Real-time telemetry identified <strong>$14.8M</strong> in unbilled licensing overflow. Out of these, <strong>35 customer tenants</strong> are over-allocating seats by 15%+. APAC regional container volumes expanded by <strong>+22%</strong>, marking the fastest opportunity funnel of the quarter."
            </p>
            <div className="border-t border-slate-800 pt-3 flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-500">Score Model Accuracy: 98.4%</span>
              <button 
                onClick={() => setActiveTab('AI Copilot')}
                className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-mono text-[10px] font-bold px-2.5 py-1 rounded transition-all"
              >
                Launch Co-Pilot
              </button>
            </div>
          </div>

          {/* Scrolling alert feed */}
          <div className="bg-slate-900/20 backdrop-blur border border-slate-800 p-5 rounded-xl space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-sans font-semibold text-slate-100 flex items-center gap-1.5">
                <ShieldAlert className="w-4.5 h-4.5 text-rose-500 animate-pulse" />
                Critical Threat Alerts
              </h4>
              <span className="text-[10px] font-mono text-slate-500">Live feed</span>
            </div>
            <div className="space-y-3.5 h-64 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
              {activeAlerts.map(alert => (
                <div 
                  key={alert.id}
                  className="p-3 rounded-lg bg-slate-950 border border-slate-800/80 hover:border-slate-700 space-y-2 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="bg-rose-950 text-rose-400 font-mono text-[8px] font-bold px-1.5 py-0.2 rounded border border-rose-900/80">
                      {alert.type}
                    </span>
                    <span className="text-[9px] font-mono text-slate-500">
                      {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-sans leading-tight">
                    <strong>{alert.customerName}</strong>: {alert.description}
                  </p>
                  <div className="flex items-center justify-between pt-1.5 border-t border-slate-900/60 text-[10px] font-mono">
                    <span className="text-rose-400 font-bold">Limit: {alert.triggerValue}</span>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => dismissAlert(alert.id)}
                        className="text-slate-500 hover:text-slate-300"
                      >
                        Dismiss
                      </button>
                      <button 
                        onClick={() => convertAlertToOpportunity(alert.id)}
                        className="text-emerald-400 hover:text-emerald-300 font-bold"
                      >
                        Create Opp
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Largest active Opportunity detail */}
          {largestOpportunity && (
            <div className="bg-slate-900/40 backdrop-blur border border-slate-800/60 p-4 rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest flex items-center gap-1">
                  <Zap className="w-3 h-3 text-amber-400" />
                  Largest Opportunity
                </span>
                <span className="text-emerald-400 text-xs font-mono font-bold">
                  ${(largestOpportunity.estimatedRevenue / 1000000).toFixed(2)}M
                </span>
              </div>
              <h5 className="text-xs font-sans font-bold text-slate-200">
                {largestOpportunity.customerName} - {largestOpportunity.recommendedSKU}
              </h5>
              <p className="text-[11px] text-slate-400 line-clamp-2">
                {largestOpportunity.businessImpact}
              </p>
              <div className="pt-2 flex justify-end">
                <button 
                  onClick={() => setActiveTab('Opportunities')}
                  className="text-[10px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-0.5"
                >
                  View Playbook <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
