import React, { useState } from 'react';
import { useROC } from '../context/ROCContext';
import { 
  Key, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  ArrowRight, 
  TrendingUp, 
  Clock, 
  Search,
  Eye,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { Alert } from '../types';

export const LicenseIntelligenceView: React.FC = () => {
  const { alerts, convertAlertToOpportunity, dismissAlert } = useROC();
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<'ALL' | 'Critical' | 'Warning' | 'Info'>('ALL');

  const filteredAlerts = alerts.filter(a => {
    const matchesSearch = a.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          a.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          a.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSeverity = severityFilter === 'ALL' || a.severity === severityFilter;
    return matchesSearch && matchesSeverity;
  });

  const getSeverityStyle = (severity: Alert['severity']) => {
    switch (severity) {
      case 'Critical': return 'bg-rose-950/60 text-rose-400 border-rose-800';
      case 'Warning': return 'bg-amber-950/60 text-amber-400 border-amber-800';
      case 'Info': return 'bg-cyan-950/60 text-cyan-400 border-cyan-800';
    }
  };

  const criticalCount = alerts.filter(a => a.status === 'Active' && a.severity === 'Critical').length;
  const warningCount = alerts.filter(a => a.status === 'Active' && a.severity === 'Warning').length;

  return (
    <div className="space-y-6" id="license-intelligence-view">
      {/* Header and Counters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-sans font-bold text-slate-100 flex items-center gap-2">
            <Key className="w-5 h-5 text-amber-400" />
            License Compliance Intelligence (LCI)
          </h2>
          <p className="text-xs text-slate-400 font-mono">Continuous monitoring of licensed seat boundaries & telemetry compliance</p>
        </div>

        {/* Counter Summary */}
        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="bg-rose-950 border border-rose-900 text-rose-400 px-3 py-1.5 rounded-lg font-bold">
            Critical Violations: {criticalCount}
          </div>
          <div className="bg-amber-950 border border-amber-900 text-amber-400 px-3 py-1.5 rounded-lg font-bold">
            Warnings active: {warningCount}
          </div>
        </div>
      </div>

      {/* Control Toolbar */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between bg-slate-900/20 p-3.5 rounded-xl border border-slate-800/80">
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-2.5">
            <Search className="w-4 h-4 text-slate-500" />
          </span>
          <input
            type="text"
            placeholder="Search telemetry anomalies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 text-xs text-slate-200 pl-9 pr-3 py-1.5 border border-slate-800 rounded-lg focus:outline-none focus:border-slate-700"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-2.5 inset-y-0 flex items-center text-slate-500 hover:text-slate-300">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="text-slate-500 flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Severity:
          </span>
          {['ALL', 'Critical', 'Warning', 'Info'].map(sev => (
            <button
              key={sev}
              onClick={() => setSeverityFilter(sev as any)}
              className={`px-2.5 py-1 rounded font-bold border transition-all ${
                severityFilter === sev
                  ? 'bg-slate-800 text-amber-400 border-slate-700'
                  : 'bg-slate-950 text-slate-500 border-slate-900 hover:text-slate-300'
              }`}
            >
              {sev}
            </button>
          ))}
        </div>
      </div>

      {/* Main Alert Feed list */}
      <div className="bg-slate-900/10 border border-slate-800/60 rounded-xl overflow-hidden">
        <div className="p-3 bg-slate-950/60 border-b border-slate-900 text-[10px] font-mono text-slate-500 grid grid-cols-1 md:grid-cols-12 gap-2 uppercase tracking-wider">
          <div className="md:col-span-3">Target Account</div>
          <div className="md:col-span-3">Violation Alert Type</div>
          <div className="md:col-span-3">Observed Parameter</div>
          <div className="md:col-span-1 text-center">Severity</div>
          <div className="md:col-span-2 text-right">Actions Playbook</div>
        </div>

        <div className="divide-y divide-slate-900 overflow-y-auto max-h-[420px] scrollbar-thin scrollbar-thumb-slate-800">
          {filteredAlerts.length > 0 ? (
            filteredAlerts.map(alert => (
              <div 
                key={alert.id} 
                className={`p-3.5 grid grid-cols-1 md:grid-cols-12 gap-2 items-center text-xs font-sans hover:bg-slate-900/20 transition-all ${
                  alert.status === 'Active' ? 'bg-slate-950/30' : 'opacity-60 bg-slate-950/10'
                }`}
              >
                {/* Account info */}
                <div className="md:col-span-3">
                  <div className="font-bold text-slate-200">{alert.customerName}</div>
                  <div className="text-[9px] font-mono text-slate-500">ID: {alert.customerId}</div>
                </div>

                {/* Violation type */}
                <div className="md:col-span-3 space-y-1">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold border ${getSeverityStyle(alert.severity)}`}>
                    {alert.type}
                  </span>
                  <p className="text-[11px] text-slate-400 font-sans leading-tight mt-1">{alert.description}</p>
                </div>

                {/* Parameters */}
                <div className="md:col-span-3 font-mono text-slate-300">
                  <div className="text-[10px] text-slate-500 uppercase">Limit Trigger:</div>
                  <div className="font-bold text-rose-400">{alert.triggerValue}</div>
                  <div className="text-[9px] text-slate-500 mt-0.5">
                    Stream: {new Date(alert.timestamp).toLocaleTimeString()}
                  </div>
                </div>

                {/* Severity */}
                <div className="md:col-span-1 text-center font-mono">
                  <span className={`px-1.5 py-0.2 rounded font-bold uppercase text-[9px] ${
                    alert.status === 'Active' 
                      ? 'text-rose-400 bg-rose-500/10 border border-rose-950' 
                      : 'text-slate-500 bg-slate-950 border border-slate-900'
                  }`}>
                    {alert.status}
                  </span>
                </div>

                {/* Actions */}
                <div className="md:col-span-2 text-right">
                  {alert.status === 'Active' ? (
                    <div className="flex items-center justify-end gap-2 text-[11px] font-mono font-bold">
                      <button 
                        onClick={() => dismissAlert(alert.id)}
                        className="text-slate-500 hover:text-slate-300 py-1 px-2 rounded hover:bg-slate-900"
                      >
                        Dismiss
                      </button>
                      <button 
                        onClick={() => convertAlertToOpportunity(alert.id)}
                        className="text-emerald-400 hover:text-emerald-300 py-1 px-2.5 bg-emerald-500/10 border border-emerald-950 rounded flex items-center gap-1"
                      >
                        Upsell <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <span className="text-[10px] font-mono text-slate-500 italic pr-2">
                      {alert.status === 'Converted' ? 'Converted to Opp' : 'Dismissed & Audited'}
                    </span>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-slate-500 text-xs py-14 font-mono">
              No licensing compliance alerts currently flagged.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
