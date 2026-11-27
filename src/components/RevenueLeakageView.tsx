import React, { useState } from 'react';
import { useROC } from '../context/ROCContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { 
  DollarSign, 
  AlertTriangle, 
  TrendingDown, 
  Sparkles, 
  ChevronRight, 
  RefreshCw, 
  ExternalLink,
  ShieldAlert
} from 'lucide-react';

export const RevenueLeakageView: React.FC = () => {
  const { revenueLeakageStats, customers, setSelectedCustomerId, setActiveTab } = useROC();

  // Filter out the top under-licensed accounts (utilization > 105%)
  const underLicensedAccounts = [...customers]
    .filter(c => c.licenseConsumption > 105)
    .sort((a, b) => b.licenseConsumption - a.licenseConsumption)
    .slice(0, 6);

  // Recharts bar data
  const data = [
    { name: 'Potential Exp', value: revenueLeakageStats.potentialExpansion / 1000000, label: '$14.8M', color: '#6366f1' },
    { name: 'Unlicensed', value: revenueLeakageStats.unlicensedUsage / 1000000, label: '$4.2M', color: '#ef4444' },
    { name: 'Shadow Dep', value: revenueLeakageStats.shadowDeployments / 1000000, label: '$3.4M', color: '#f59e0b' },
    { name: 'Partner Chnl', value: revenueLeakageStats.partnerLeakage / 1000000, label: '$1.8M', color: '#06b6d4' },
    { name: 'Dormant Seats', value: revenueLeakageStats.dormantLicenses / 1000000, label: '$1.2M', color: '#64748b' }
  ];

  return (
    <div className="space-y-6" id="revenue-leakage-dashboard">
      {/* Header and Core Total Leakage KPI */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-sans font-bold text-slate-100 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-500 animate-pulse" />
            Revenue Leakage Operations Center
          </h2>
          <p className="text-xs text-slate-400 font-mono">Auditing unregistered user directories, shadow dev operations, and uncaptured seat values</p>
        </div>

        {/* Big Total leak indicator */}
        <div className="bg-rose-950/20 border border-rose-900/60 px-4 py-2 rounded-xl flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-rose-400 shrink-0" />
          <div>
            <span className="text-[9px] font-mono text-rose-400 uppercase tracking-widest block font-bold">Total Annual Unbilled Leakage</span>
            <span className="text-xl font-sans font-black text-rose-400">$10.7M Exposure</span>
          </div>
        </div>
      </div>

      {/* Main Stats bento grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Unlicensed seat usage */}
        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-500 uppercase">UNLICENSED USER SEATS</span>
          <div className="mt-2">
            <h3 className="text-2xl font-sans font-bold text-rose-400">${(revenueLeakageStats.unlicensedUsage / 1000000).toFixed(2)}M</h3>
            <p className="text-[10px] font-mono text-slate-500 mt-1">35 directory tenants exceeding allocations</p>
          </div>
        </div>

        {/* Shadow Deployments */}
        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-500 uppercase">SHADOW DEPLOYMENTS</span>
          <div className="mt-2">
            <h3 className="text-2xl font-sans font-bold text-amber-500">${(revenueLeakageStats.shadowDeployments / 1000000).toFixed(2)}M</h3>
            <p className="text-[10px] font-mono text-slate-500 mt-1">Unmapped AWS/Azure cluster topologies</p>
          </div>
        </div>

        {/* Dormant Seats */}
        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-500 uppercase">DORMANT SEATS LOCKS</span>
          <div className="mt-2">
            <h3 className="text-2xl font-sans font-bold text-slate-300">${(revenueLeakageStats.dormantLicenses / 1000000).toFixed(2)}M</h3>
            <p className="text-[10px] font-mono text-slate-500 mt-1">Purchased but un-activated profiles</p>
          </div>
        </div>

        {/* Partner channels leakage */}
        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
          <span className="text-[10px] font-mono text-slate-500 uppercase">PARTNER SALES BYPASS</span>
          <div className="mt-2">
            <h3 className="text-2xl font-sans font-bold text-cyan-400">${(revenueLeakageStats.partnerLeakage / 1000000).toFixed(2)}M</h3>
            <p className="text-[10px] font-mono text-slate-500 mt-1">Indirect resale and distributor gaps</p>
          </div>
        </div>
      </div>

      {/* Breakdown Map chart & AI analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recharts chart block - Left 2 Columns */}
        <div className="lg:col-span-2 bg-slate-900/20 backdrop-blur p-5 rounded-xl border border-slate-800/80 space-y-4">
          <div>
            <h4 className="text-sm font-sans font-semibold text-slate-100">Revenue Loss Gaps Analysis</h4>
            <p className="text-[11px] font-mono text-slate-500">Comparing annual leakage channels ($ Millions)</p>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} layout="vertical" margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis type="number" stroke="#64748b" fontSize={10} fontFamily="JetBrains Mono" />
                <YAxis dataKey="name" type="category" stroke="#64748b" fontSize={9} fontFamily="JetBrains Mono" width={90} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', borderRadius: '8px' }}
                  labelStyle={{ color: '#94a3b8', fontFamily: 'JetBrains Mono', fontSize: '11px' }}
                  itemStyle={{ fontFamily: 'sans-serif', fontSize: '12px' }}
                />
                <Bar dataKey="value" strokeWidth={1} radius={[0, 4, 4, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Leakage Summary - Right 1 Column */}
        <div className="bg-gradient-to-br from-slate-950 to-slate-900 p-5 rounded-xl border border-slate-800 flex flex-col justify-between shadow-lg space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-sans font-bold text-slate-200 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                Leakage Audit Briefing
              </span>
              <span className="text-[9px] font-mono text-rose-400 font-bold bg-rose-950/20 px-1.5 py-0.2 rounded border border-rose-950">
                AUDITED
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              "We have audited global Active Directories against commercial contracts. Out of 500 active customer directories, <strong>35 under-licensed directories</strong> are operating beyond licensing caps. Additionally, AWS/Azure telemetry indicates <strong>unmapped shadow Kubernetes micro-clusters</strong> actively deploying our core suites, representing <strong>$3.45M</strong> in un-invoiced infrastructure footprint."
            </p>
          </div>
          <button 
            onClick={() => setActiveTab('Opportunities')}
            className="w-full bg-rose-500 hover:bg-rose-600 text-slate-950 font-sans font-bold text-xs py-2 rounded-lg transition-all flex items-center justify-center gap-1"
          >
            Launch Remediation Campaign
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Table listing overutilizers */}
      <div className="bg-slate-900/10 border border-slate-800/60 rounded-xl overflow-hidden">
        <div className="p-3.5 bg-slate-950/60 border-b border-slate-900 flex justify-between items-center">
          <div>
            <h4 className="text-xs font-mono font-bold text-slate-400">UNDER-LICENSED ACCOUNTS LISTING (CRITICAL HIGH CONSUMPTION)</h4>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">Top directories over-allocating seat caps</p>
          </div>
          <span className="text-[10px] font-mono text-rose-400 font-bold">Total: {revenueLeakageStats.underlicensedAccounts} Accounts</span>
        </div>

        <div className="divide-y divide-slate-900">
          {underLicensedAccounts.map(cust => (
            <div 
              key={cust.id}
              className="p-3 grid grid-cols-1 md:grid-cols-12 gap-2 items-center text-xs font-sans hover:bg-slate-900/10 transition-all"
            >
              <div className="md:col-span-3">
                <div className="font-bold text-slate-200">{cust.name}</div>
                <div className="text-[9px] font-mono text-slate-500">{cust.country} • {cust.region}</div>
              </div>

              <div className="md:col-span-3 font-mono text-slate-300">
                <span className="text-slate-500 text-[10px]">Licensed Caps:</span> <strong className="text-slate-200">{cust.currentLicenses} Seats</strong>
              </div>

              <div className="md:col-span-3 font-mono">
                <span className="text-slate-500 text-[10px]">Current Consumption:</span> <strong className="text-rose-400">{cust.licenseConsumption}%</strong>
                <div className="w-24 bg-slate-950 h-1.5 rounded-full mt-1 overflow-hidden border border-slate-900">
                  <div className="bg-rose-500 h-full" style={{ width: `${Math.min(100, cust.licenseConsumption - 100)}%` }}></div>
                </div>
              </div>

              <div className="md:col-span-1.5 text-emerald-400 font-mono font-bold">
                +${Math.floor(cust.annualContractValue * 0.15).toLocaleString()} Est. Expansion
              </div>

              <div className="md:col-span-1.5 text-right">
                <button
                  onClick={() => {
                    setSelectedCustomerId(cust.id);
                    setActiveTab('Customers');
                  }}
                  className="text-[11px] font-mono text-cyan-400 hover:text-cyan-300 flex items-center justify-end gap-1 font-bold"
                >
                  Inspect twin <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
