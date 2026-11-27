import React, { useState } from 'react';
import { useROC } from '../context/ROCContext';
import { 
  RefreshCw, 
  Search, 
  AlertTriangle, 
  CheckCircle2, 
  Calendar, 
  DollarSign, 
  ChevronRight, 
  Eye,
  Sliders,
  Sparkles
} from 'lucide-react';
import { Opportunity } from '../types';

export const RenewalsView: React.FC = () => {
  const { opportunities, customers, setSelectedCustomerId, setActiveTab } = useROC();
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState<'ALL' | 'RISKY' | 'HEALTHY'>('ALL');

  // Filter renewals
  const renewalOpps = opportunities.filter(o => o.id.startsWith('OPP-REN'));

  const filteredRenewals = renewalOpps.filter(o => {
    const cust = customers.find(c => c.id === o.customerId);
    const matchesSearch = o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          o.title.toLowerCase().includes(searchQuery.toLowerCase());
    
    const isRisky = (cust?.riskScore || 0) > 60;
    
    if (riskFilter === 'RISKY') {
      return matchesSearch && isRisky;
    } else if (riskFilter === 'HEALTHY') {
      return matchesSearch && !isRisky;
    }
    return matchesSearch;
  });

  const totalRenewalsARR = renewalOpps.reduce((sum, o) => sum + o.estimatedRevenue, 0);
  const atRiskARR = renewalOpps.reduce((sum, o) => {
    const cust = customers.find(c => c.id === o.customerId);
    return (cust?.riskScore || 0) > 60 ? sum + o.estimatedRevenue : sum;
  }, 0);

  return (
    <div className="space-y-6" id="renewals-lifecycle-workspace">
      {/* Header and Counters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-sans font-bold text-slate-100 flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-emerald-400" />
            Active Subscription Renewals Pipeline
          </h2>
          <p className="text-xs text-slate-400 font-mono">Managing annual contract expirations, relationship friction, and retention metrics</p>
        </div>

        {/* ARR Exposure counters */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <div>
              <div className="text-[9px] text-slate-500 uppercase">Total Expirations ARR</div>
              <div className="text-sm font-sans font-bold text-slate-200">${(totalRenewalsARR / 1000000).toFixed(1)}M</div>
            </div>
          </div>

          <div className="bg-rose-950/40 border border-rose-900/60 p-2.5 rounded-xl flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400" />
            <div>
              <div className="text-[9px] text-rose-400 uppercase">At-Risk Renewals ARR</div>
              <div className="text-sm font-sans font-bold text-rose-400">${(atRiskARR / 1000000).toFixed(1)}M</div>
            </div>
          </div>
        </div>
      </div>

      {/* Control Filter Bar */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between bg-slate-900/20 p-3.5 rounded-xl border border-slate-800/80">
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-2.5">
            <Search className="w-4 h-4 text-slate-500" />
          </span>
          <input
            type="text"
            placeholder="Search account renewals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 text-xs text-slate-200 pl-9 pr-3 py-1.5 border border-slate-800 rounded-lg focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-500 flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5" />
            Risk Filter:
          </span>
          {['ALL', 'RISKY', 'HEALTHY'].map(filter => (
            <button
              key={filter}
              onClick={() => setRiskFilter(filter as any)}
              className={`px-3 py-1 rounded font-bold border transition-all ${
                riskFilter === filter
                  ? 'bg-slate-800 text-emerald-400 border-slate-700'
                  : 'bg-slate-950 text-slate-500 border-slate-900 hover:text-slate-300'
              }`}
            >
              {filter === 'RISKY' ? '⚠️ At Risk' : filter === 'HEALTHY' ? '✅ Stable' : 'All'}
            </button>
          ))}
        </div>
      </div>

      {/* Renewal Pipeline List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {filteredRenewals.map(opp => {
          const cust = customers.find(c => c.id === opp.customerId);
          const isAtRisk = (cust?.riskScore || 0) > 60;
          
          return (
            <div 
              key={opp.id}
              className={`bg-slate-900/40 backdrop-blur p-4 rounded-xl border flex flex-col justify-between space-y-4 hover:border-slate-700 transition-all ${
                isAtRisk ? 'border-rose-950 hover:border-rose-900 bg-rose-950/5' : 'border-slate-800'
              }`}
            >
              <div className="space-y-2">
                {/* Expiration date header */}
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-slate-500 uppercase flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    Expires: {opp.expectedCloseDate}
                  </span>
                  <span className={`px-1.5 py-0.2 rounded font-bold uppercase ${
                    isAtRisk ? 'text-rose-400 bg-rose-500/10 border border-rose-950' : 'text-emerald-400 bg-emerald-500/10 border border-emerald-950'
                  }`}>
                    {isAtRisk ? 'At Risk' : 'Healthy'}
                  </span>
                </div>

                {/* Account info */}
                <div>
                  <h3 className="text-xs font-mono text-slate-400">{opp.id}</h3>
                  <h4 className="text-sm font-sans font-bold text-slate-200 mt-0.5 truncate">{opp.customerName}</h4>
                </div>

                {/* Health parameters */}
                <div className="p-2.5 bg-slate-950 rounded-lg grid grid-cols-2 gap-2 text-center text-xs font-mono border border-slate-900">
                  <div>
                    <div className="text-[8px] text-slate-500 uppercase">Health Rating</div>
                    <div className={`font-bold mt-0.5 ${isAtRisk ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {cust?.healthScore}/100
                    </div>
                  </div>
                  <div>
                    <div className="text-[8px] text-slate-500 uppercase">Renewal Exposure</div>
                    <div className="text-emerald-400 font-bold mt-0.5">
                      ${(opp.estimatedRevenue / 1000).toFixed(0)}k ACV
                    </div>
                  </div>
                </div>

                {/* Copilot Suggested Mitigation Plan */}
                <div className="space-y-1 bg-slate-950/30 p-3 rounded-lg border border-slate-900 text-xs">
                  <div className="text-[9px] font-mono text-cyan-400 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    SUGGESTED MITIGATION PLAN:
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans leading-normal">
                    {opp.supportingEvidence[1] || `Schedule relationship alignment review with executive contacts prior to deadline.`}
                  </p>
                </div>
              </div>

              {/* View Twin trigger */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-900/60">
                <span className="text-[10px] font-mono text-slate-500">Rep: {opp.suggestedSalesOwner}</span>
                <button
                  onClick={() => {
                    setSelectedCustomerId(opp.customerId);
                    setActiveTab('Customers');
                  }}
                  className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                >
                  View twin parameters <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
