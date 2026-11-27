import React, { useState } from 'react';
import { useROC } from '../context/ROCContext';
import { 
  TrendingUp, 
  Search, 
  CheckCircle, 
  TrendingDown, 
  Clock, 
  AlertTriangle, 
  ShieldCheck, 
  ArrowUpRight, 
  User, 
  Copy, 
  Briefcase, 
  Layers, 
  Check,
  Send,
  Sparkles,
  RefreshCw,
  Database
} from 'lucide-react';
import { Opportunity } from '../types';

export const OpportunitiesView: React.FC = () => {
  const { 
    opportunities, 
    syncOpportunityToCRM, 
    updateOpportunityStatus, 
    addNotification 
  } = useROC();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOppId, setSelectedOppId] = useState<string | null>(null);
  const [activeTabFilter, setActiveTabFilter] = useState<'ALL' | 'EXP' | 'REN' | 'CLOSED'>('ALL');
  const [copiedPitch, setCopiedPitch] = useState(false);
  const [pitchRecipient, setPitchRecipient] = useState('');
  const [customPitchSubject, setCustomPitchSubject] = useState('');

  // Filtering opportunities
  const filteredOpp = opportunities.filter(o => {
    // Search query
    const matchesSearch = o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          o.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          o.recommendedSKU.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Tab filters
    if (activeTabFilter === 'EXP') {
      return matchesSearch && o.id.startsWith('OPP-EXP') && o.status !== 'Closed Won' && o.status !== 'Closed Lost';
    } else if (activeTabFilter === 'REN') {
      return matchesSearch && o.id.startsWith('OPP-REN') && o.status !== 'Closed Won' && o.status !== 'Closed Lost';
    } else if (activeTabFilter === 'CLOSED') {
      return matchesSearch && (o.status === 'Closed Won' || o.status === 'Closed Lost');
    }
    return matchesSearch; // ALL
  });

  // Current selected opportunity (default to first)
  const currentId = selectedOppId || (filteredOpp[0]?.id) || 'OPP-EXP-1000';
  const selectedOpp = opportunities.find(o => o.id === currentId) || opportunities[0];

  const handleCopyPitch = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPitch(true);
    addNotification(`Copied AI sales pitch for ${selectedOpp?.customerName} to clipboard.`);
    setTimeout(() => setCopiedPitch(false), 2000);
  };

  const getUrgencyBadge = (urgency: Opportunity['urgency']) => {
    switch (urgency) {
      case 'Immediate': return 'bg-rose-950/80 text-rose-400 border-rose-900';
      case 'High': return 'bg-amber-950/80 text-amber-400 border-amber-900';
      case 'Medium': return 'bg-cyan-950/80 text-cyan-400 border-cyan-900';
      case 'Low': return 'bg-slate-900 text-slate-400 border-slate-800';
    }
  };

  const getStatusBadge = (status: Opportunity['status']) => {
    switch (status) {
      case 'Open': return 'bg-sky-950 text-sky-400 border-sky-900';
      case 'In Progress': return 'bg-purple-950 text-purple-400 border-purple-900';
      case 'Syncing to Salesforce': return 'bg-amber-950 text-amber-400 border-amber-900 animate-pulse';
      case 'Closed Won': return 'bg-emerald-950 text-emerald-400 border-emerald-900';
      case 'Closed Lost': return 'bg-rose-950 text-rose-400 border-rose-900';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6" id="opportunities-intelligence-engine">
      {/* List Panel - 1 Column */}
      <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-4 flex flex-col h-[650px]">
        {/* Sub Navigation Category for Opps */}
        <div className="flex items-center justify-between border-b border-slate-900 pb-2 mb-3">
          <div className="flex items-center bg-slate-900/60 p-0.5 rounded border border-slate-800 text-[10px] font-mono font-bold">
            {[
              { id: 'ALL', label: 'All' },
              { id: 'EXP', label: 'Expansion' },
              { id: 'REN', label: 'Renewals' },
              { id: 'CLOSED', label: 'Closed' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTabFilter(tab.id as any);
                  setSelectedOppId(null); // Reset select to let first load
                }}
                className={`px-2 py-0.5 rounded transition-all ${
                  activeTabFilter === tab.id 
                    ? 'bg-slate-800 text-emerald-400' 
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <span className="text-[10px] font-mono text-slate-500">Qty: {filteredOpp.length}</span>
        </div>

        {/* Search Field */}
        <div className="relative mb-3.5">
          <span className="absolute inset-y-0 left-0 flex items-center pl-2.5">
            <Search className="w-3.5 h-3.5 text-slate-500" />
          </span>
          <input
            type="text"
            placeholder="Search targets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 text-[11px] text-slate-200 pl-8 pr-3 py-1.5 border border-slate-800 rounded-lg focus:outline-none focus:border-slate-700"
          />
        </div>

        {/* Scrolling Opportunities list */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin scrollbar-thumb-slate-800">
          {filteredOpp.length > 0 ? (
            filteredOpp.map(opp => (
              <div
                key={opp.id}
                onClick={() => setSelectedOppId(opp.id)}
                className={`p-3 rounded-lg border cursor-pointer transition-all ${
                  selectedOpp?.id === opp.id
                    ? 'bg-slate-900/80 border-slate-700/80 shadow-[0_2px_10px_rgba(0,0,0,0.5)]'
                    : 'bg-slate-950/20 border-slate-900/60 hover:bg-slate-900/30 hover:border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[9px] font-mono text-slate-500 truncate max-w-[120px]">{opp.id}</span>
                  <span className={`text-[8px] font-mono font-bold px-1.5 py-0.2 rounded border uppercase tracking-wider ${getUrgencyBadge(opp.urgency)}`}>
                    {opp.urgency}
                  </span>
                </div>
                <h4 className="text-xs font-sans font-bold text-slate-200 mt-1 truncate">{opp.customerName}</h4>
                <p className="text-[10px] font-sans text-slate-400 truncate mt-0.5">{opp.title}</p>
                <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-slate-900/40 text-[10px] font-mono">
                  <span className="text-emerald-400 font-bold">${(opp.estimatedRevenue / 1000).toFixed(0)}k ACV</span>
                  <span className="text-slate-500 font-bold">Conf: {opp.confidenceScore}%</span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-slate-500 text-xs py-10 font-mono">
              No matching opportunity leads discovered.
            </div>
          )}
        </div>
      </div>

      {/* Opportunity Playbook Workspace - 3 Columns */}
      <div className="lg:col-span-3 bg-slate-950 border border-slate-800 rounded-xl h-[650px] flex flex-col overflow-hidden">
        {selectedOpp ? (
          <>
            {/* Playbook Header */}
            <div className="p-5 border-b border-slate-900 bg-slate-950/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-sans font-bold text-slate-100">{selectedOpp.title}</h3>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold border uppercase tracking-wider ${getStatusBadge(selectedOpp.status)}`}>
                      {selectedOpp.status}
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-slate-400 mt-0.5">
                    Account: <strong className="text-slate-200 font-sans">{selectedOpp.customerName}</strong> | Recommended SKU: <strong className="text-cyan-400 font-mono">{selectedOpp.recommendedSKU}</strong>
                  </p>
                </div>
              </div>

              {/* Sync Actions */}
              <div className="flex items-center gap-2">
                {selectedOpp.status === 'Open' || selectedOpp.status === 'In Progress' ? (
                  <button
                    onClick={() => syncOpportunityToCRM(selectedOpp.id)}
                    className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-xs font-sans font-bold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shadow-[0_2px_10px_rgba(16,185,129,0.2)]"
                  >
                    <Database className="w-4 h-4" />
                    Sync to Salesforce
                  </button>
                ) : selectedOpp.status === 'Syncing to Salesforce' ? (
                  <button className="bg-amber-950 text-amber-400 text-xs font-mono font-bold px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 border border-amber-800 cursor-not-allowed">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Syncing...
                  </button>
                ) : (
                  <div className="text-xs font-mono font-bold text-slate-500 border border-slate-900 px-3 py-1.5 rounded-lg bg-slate-950/40">
                    Synced to CRM (Closed State)
                  </div>
                )}
              </div>
            </div>

            {/* Playbook Body Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-slate-800">
              {/* Financial KPIs Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">ESTIMATED REVENUE VALUE</span>
                  <div className="mt-1">
                    <div className="text-2xl font-sans font-black text-emerald-400">
                      ${selectedOpp.estimatedRevenue.toLocaleString()}
                    </div>
                    <p className="text-[9px] font-mono text-slate-400 mt-1">Incremental expansion contract value</p>
                  </div>
                </div>

                <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">AI CLOSING PROBABILITY</span>
                  <div className="mt-1">
                    <div className="text-2xl font-sans font-black text-cyan-400">
                      {selectedOpp.confidenceScore}% Confidence
                    </div>
                    <p className="text-[9px] font-mono text-slate-400 mt-1">Calculated via historical buyer patterns</p>
                  </div>
                </div>

                <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">TARGET CLOSE TIMELINE</span>
                  <div className="mt-1">
                    <div className="text-2xl font-sans font-black text-slate-200">
                      {selectedOpp.expectedCloseDate}
                    </div>
                    <p className="text-[9px] font-mono text-slate-400 mt-1">Expected date of signature execution</p>
                  </div>
                </div>
              </div>

              {/* Business Impact block */}
              <div className="bg-slate-900/20 p-4 rounded-xl border border-slate-800/80 space-y-2">
                <h4 className="text-xs font-mono font-bold text-slate-400">EXPANSION BUSINESS VALUE PROPOSITION</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  {selectedOpp.businessImpact}
                </p>
              </div>

              {/* Supporting Telemetry Evidence */}
              <div className="bg-slate-900/20 p-4 rounded-xl border border-slate-800/80 space-y-3">
                <h4 className="text-xs font-mono font-bold text-slate-400">SUPPORTING TELEMETRY EVIDENCE LOGS</h4>
                <ul className="space-y-1.5">
                  {selectedOpp.supportingEvidence.map((ev, idx) => (
                    <li key={idx} className="bg-slate-950 border border-slate-900 p-2.5 rounded-lg flex items-start gap-2.5 text-xs font-sans text-slate-300 leading-normal">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shrink-0 mt-2"></div>
                      <span>{ev}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Account Ownership & Sales Team Assignees */}
              <div className="bg-slate-900/20 p-4 rounded-xl border border-slate-800/80 space-y-3">
                <h4 className="text-xs font-mono font-bold text-slate-400">ROC WORKSPACE SALESTEAM ASSIGNEES</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-3 bg-slate-950 border border-slate-900 rounded-lg flex items-center gap-2.5">
                    <div className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-full">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[9px] font-mono text-slate-500 uppercase">Account Owner</div>
                      <div className="text-xs font-sans font-bold text-slate-200 truncate">{selectedOpp.suggestedSalesOwner}</div>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950 border border-slate-900 rounded-lg flex items-center gap-2.5">
                    <div className="p-1.5 bg-cyan-500/10 text-cyan-400 rounded-full">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[9px] font-mono text-slate-500 uppercase">Sales Engineer</div>
                      <div className="text-xs font-sans font-bold text-slate-200 truncate">{selectedOpp.suggestedSalesEngineer}</div>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950 border border-slate-900 rounded-lg flex items-center gap-2.5">
                    <div className="p-1.5 bg-indigo-500/10 text-indigo-400 rounded-full">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[9px] font-mono text-slate-500 uppercase">CSM Advocate</div>
                      <div className="text-xs font-sans font-bold text-slate-200 truncate">{selectedOpp.suggestedCSM}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Action items and Workshops */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-900/20 border border-slate-800 rounded-xl space-y-3">
                  <h4 className="text-xs font-mono font-bold text-slate-400">RECOMMENDED ACTION STRATEGY</h4>
                  <div className="p-3 bg-slate-950 rounded-lg text-xs font-sans text-slate-200 leading-normal border border-slate-900">
                    <strong>Action:</strong> {selectedOpp.recommendedNextAction}
                  </div>
                </div>

                <div className="p-4 bg-slate-900/20 border border-slate-800 rounded-xl space-y-3">
                  <h4 className="text-xs font-mono font-bold text-slate-400">DEMO & WORKSHOP MATERIAL</h4>
                  <div className="text-xs font-sans text-slate-300 space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full"></div>
                      <span className="text-slate-400">Demo Code:</span> <strong className="text-slate-200">{selectedOpp.suggestedDemo}</strong>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full"></div>
                      <span className="text-slate-400">Workshop:</span> <strong className="text-slate-200">{selectedOpp.recommendedWorkshop}</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Outreach Box (AI Pitch Copy/Send) */}
              <div className="bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800/80 p-5 rounded-xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-900 pb-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4.5 h-4.5 text-cyan-400 animate-pulse" />
                    <h4 className="text-sm font-sans font-bold text-slate-50">AI Copilot Outbound Pitch Writer</h4>
                  </div>
                  <span className="text-[9px] font-mono text-slate-500 uppercase">Drafted via Gemini 2.5 Pro</span>
                </div>
                
                <div className="relative">
                  <textarea
                    readOnly
                    value={selectedOpp.aiGeneratedSalesPitch}
                    rows={8}
                    className="w-full bg-slate-950 border border-slate-900/80 p-3 rounded-lg text-xs font-mono text-slate-300 leading-relaxed focus:outline-none scrollbar-thin select-text"
                  />
                  <button
                    onClick={() => handleCopyPitch(selectedOpp.aiGeneratedSalesPitch)}
                    className="absolute bottom-3 right-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-slate-100 p-2 rounded-lg transition-all flex items-center gap-1 font-sans text-xs font-bold"
                  >
                    {copiedPitch ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-500" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy Pitch
                      </>
                    )}
                  </button>
                </div>

                {/* Email Outbox Simulation */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                  <div>
                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">RECIPIENT CONTACT</label>
                    <input 
                      type="email" 
                      placeholder="e.g. cio@client.com"
                      value={pitchRecipient}
                      onChange={(e) => setPitchRecipient(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800/80 px-3 py-1.5 rounded-lg text-slate-200 focus:outline-none focus:border-slate-700 font-mono text-xs" 
                    />
                  </div>
                  <div className="flex flex-col justify-end">
                    <button
                      onClick={() => {
                        if (!pitchRecipient) {
                          addNotification("Error: Please input recipient email address first.");
                          return;
                        }
                        addNotification(`Email outbound pitch sent successfully to ${pitchRecipient}!`);
                        setPitchRecipient('');
                      }}
                      className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-sans font-bold text-xs py-2 rounded-lg transition-all flex items-center justify-center gap-1.5"
                    >
                      <Send className="w-4 h-4 stroke-[2.5]" />
                      Launch Custom Pitch Mail
                    </button>
                  </div>
                </div>
              </div>

              {/* Close/Status Adjustment Playbook */}
              <div className="border-t border-slate-900 pt-4 flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-500">MANAGE COMMERCIAL LIFE-CYCLE STATE:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateOpportunityStatus(selectedOpp.id, 'Closed Won')}
                    className="bg-emerald-950 hover:bg-emerald-900 border border-emerald-800 text-emerald-400 px-3 py-1.5 rounded-lg font-sans font-bold text-xs transition-all"
                  >
                    Mark Closed Won
                  </button>
                  <button
                    onClick={() => updateOpportunityStatus(selectedOpp.id, 'Closed Lost')}
                    className="bg-rose-950 hover:bg-rose-900 border border-rose-800 text-rose-400 px-3 py-1.5 rounded-lg font-sans font-bold text-xs transition-all"
                  >
                    Mark Closed Churn
                  </button>
                </div>
              </div>
            </div>
          </>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-500">
              <TrendingUp className="w-12 h-12 text-slate-700 animate-pulse" />
              <h4 className="text-sm font-sans font-bold text-slate-400 mt-2">Opportunity Playbook Ready</h4>
              <p className="text-xs text-slate-500 mt-1">Select an expansion lead card on the left to load operational blueprints.</p>
            </div>
          )}
        </div>
      </div>
  );
};
