import React, { useState } from 'react';
import { useROC } from '../context/ROCContext';
import { 
  Search, 
  MapPin, 
  Activity, 
  Server, 
  Cpu, 
  Layers, 
  Users, 
  RefreshCw, 
  Mail, 
  User, 
  CheckCircle, 
  FileText, 
  AlertTriangle, 
  ShieldCheck, 
  ChevronRight,
  Sparkles,
  Database
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';
import { Customer } from '../types';

export const CustomersView: React.FC = () => {
  const { 
    customers, 
    selectedCustomerId, 
    setSelectedCustomerId, 
    supportTickets, 
    engineeringTelemetry, 
    alerts 
  } = useROC();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeSubTab, setActiveSubTab] = useState<'OVERVIEW' | 'ARCH' | 'COMMERCIAL' | 'TIMELINE'>('OVERVIEW');

  // Filter 500 customers list
  const filteredCustomers = customers.filter(cust => 
    cust.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cust.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cust.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cust.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Selected customer (defaults to first marquee if none is selected)
  const currentId = selectedCustomerId || 'CUST-1000';
  const selectedCustomer = customers.find(c => c.id === currentId) || customers[0];

  const getScoreColor = (score: number, type: 'health' | 'risk' | 'expansion') => {
    if (type === 'health') {
      return score > 75 ? 'text-emerald-400' : score > 50 ? 'text-amber-400' : 'text-rose-400';
    } else if (type === 'risk') {
      return score > 65 ? 'text-rose-400' : score > 35 ? 'text-amber-400' : 'text-emerald-400';
    } else {
      return score > 75 ? 'text-cyan-400' : 'text-slate-400';
    }
  };

  const getScoreBg = (score: number, type: 'health' | 'risk' | 'expansion') => {
    if (type === 'health') {
      return score > 75 ? 'bg-emerald-500/10 border-emerald-950 text-emerald-400' : score > 50 ? 'bg-amber-500/10 border-amber-950 text-amber-400' : 'bg-rose-500/10 border-rose-950 text-rose-400';
    } else if (type === 'risk') {
      return score > 65 ? 'bg-rose-500/10 border-rose-950 text-rose-400' : score > 35 ? 'bg-amber-500/10 border-amber-950 text-amber-400' : 'bg-emerald-500/10 border-emerald-950 text-emerald-400';
    } else {
      return score > 75 ? 'bg-cyan-500/10 border-cyan-950 text-cyan-400' : 'bg-slate-950 border-slate-900 text-slate-400';
    }
  };

  // Compile full timeline for the selected customer from tickets, alerts, telemetry
  const customerTickets = supportTickets.filter(t => t.customerId === selectedCustomer?.id);
  const customerTelemetry = engineeringTelemetry.filter(e => e.customerId === selectedCustomer?.id);
  const customerAlerts = alerts.filter(a => a.customerId === selectedCustomer?.id);

  const timelineItems = [
    ...customerTickets.map(t => ({
      id: t.id,
      type: 'TICKET' as const,
      title: `Support Ticket Created: ${t.subject}`,
      desc: `Category: ${t.category} | Priority: ${t.priority} | Status: ${t.status}`,
      date: t.date,
      color: t.priority === 'High' ? 'border-rose-500 text-rose-400' : 'border-slate-700 text-slate-300'
    })),
    ...customerTelemetry.map(e => ({
      id: e.id,
      type: 'TELEMETRY' as const,
      title: `Engineering Telemetry: ${e.metricName}`,
      desc: `Metric: ${e.value} | Category: ${e.category}`,
      date: e.timestamp.split('T')[0],
      color: 'border-cyan-500 text-cyan-400'
    })),
    ...customerAlerts.map(a => ({
      id: a.id,
      type: 'ALERT' as const,
      title: `Security System Alert: ${a.type}`,
      desc: `Description: ${a.description} | Status: ${a.status}`,
      date: a.timestamp.split('T')[0],
      color: a.severity === 'Critical' ? 'border-rose-600 text-rose-500 animate-pulse' : 'border-amber-500 text-amber-400'
    }))
  ].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6" id="customers-view-twin">
      {/* Search Sidebar - 1 Column */}
      <div className="bg-slate-950/40 border border-slate-800 rounded-xl p-4 flex flex-col h-[650px]">
        {/* Search Input */}
        <div className="relative mb-3.5">
          <span className="absolute inset-y-0 left-0 flex items-center pl-2.5">
            <Search className="w-4 h-4 text-slate-500" />
          </span>
          <input
            type="text"
            placeholder="Search 500 customers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 text-xs text-slate-200 pl-9 pr-3 py-2 border border-slate-800 rounded-lg focus:outline-none focus:border-slate-700 font-sans"
          />
        </div>

        {/* Scrolling Customer List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin scrollbar-thumb-slate-800">
          {filteredCustomers.length > 0 ? (
            filteredCustomers.map(cust => (
              <div
                key={cust.id}
                onClick={() => setSelectedCustomerId(cust.id)}
                className={`p-3 rounded-lg border cursor-pointer transition-all ${
                  selectedCustomer?.id === cust.id
                    ? 'bg-slate-900/80 border-slate-700/80 shadow-[0_2px_10px_rgba(0,0,0,0.5)]'
                    : 'bg-slate-950/20 border-slate-900/60 hover:bg-slate-900/30 hover:border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-500">{cust.id}</span>
                  <span className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border ${getScoreBg(cust.healthScore, 'health')}`}>
                    H: {cust.healthScore}
                  </span>
                </div>
                <h4 className="text-xs font-sans font-bold text-slate-200 mt-1 truncate">{cust.name}</h4>
                <div className="flex items-center justify-between mt-1.5 text-[9px] font-mono text-slate-400">
                  <span>{cust.industry}</span>
                  <span className="text-emerald-400 font-bold">${(cust.annualContractValue / 1000).toFixed(0)}k ACV</span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-slate-500 text-xs py-10">No customer matches search parameters.</div>
          )}
        </div>
      </div>

      {/* Profile Detail Twin view - 3 Columns */}
      <div className="lg:col-span-3 bg-slate-950 border border-slate-800 rounded-xl h-[650px] flex flex-col overflow-hidden">
        {selectedCustomer ? (
          <>
            {/* Header Block */}
            <div className="p-5 border-b border-slate-900 bg-slate-950/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center text-slate-950 font-sans font-black text-lg shadow-md">
                  {selectedCustomer.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-sans font-bold text-slate-50">{selectedCustomer.name}</h3>
                    <span className="bg-slate-800/80 text-slate-400 text-[10px] font-mono px-2 py-0.5 rounded uppercase border border-slate-700">
                      ID: {selectedCustomer.id}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-mono flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    {selectedCustomer.country} • {selectedCustomer.region} | Sector: <strong className="text-slate-300 font-sans">{selectedCustomer.industry}</strong>
                  </p>
                </div>
              </div>

              {/* Sub tabs navigation */}
              <div className="flex items-center bg-slate-900 border border-slate-800/80 p-0.5 rounded-lg text-xs font-mono font-bold">
                {[
                  { id: 'OVERVIEW', label: 'Twin Overview' },
                  { id: 'ARCH', label: 'Architecture' },
                  { id: 'COMMERCIAL', label: 'Contracts' },
                  { id: 'TIMELINE', label: 'Activity Logs' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveSubTab(tab.id as any)}
                    className={`px-3 py-1 rounded-md transition-all ${
                      activeSubTab === tab.id 
                        ? 'bg-slate-800 text-emerald-400 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]' 
                        : 'text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Profile Content Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6 scrollbar-thin scrollbar-thumb-slate-800">
              {/* SUB TAB: OVERVIEW */}
              {activeSubTab === 'OVERVIEW' && (
                <div className="space-y-6 animate-fadeIn">
                  {/* Scores Bento and AI Summary */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {/* Health Score */}
                    <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                      <span className="text-[10px] font-mono text-slate-500">HEALTH SCORE</span>
                      <div className="mt-2 text-center">
                        <div className={`text-3xl font-sans font-black ${getScoreColor(selectedCustomer.healthScore, 'health')}`}>
                          {selectedCustomer.healthScore}/100
                        </div>
                        <p className="text-[9px] font-mono text-slate-500 mt-1">Weighted SLA performance</p>
                      </div>
                    </div>

                    {/* Expansion Score */}
                    <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                      <span className="text-[10px] font-mono text-slate-500">EXPANSION INTENT</span>
                      <div className="mt-2 text-center">
                        <div className={`text-3xl font-sans font-black ${getScoreColor(selectedCustomer.expansionScore, 'expansion')}`}>
                          {selectedCustomer.expansionScore}/100
                        </div>
                        <p className="text-[9px] font-mono text-slate-500 mt-1">Container expansion vectors</p>
                      </div>
                    </div>

                    {/* Risk score */}
                    <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                      <span className="text-[10px] font-mono text-slate-500">CHURN RISK SCORE</span>
                      <div className="mt-2 text-center">
                        <div className={`text-3xl font-sans font-black ${getScoreColor(selectedCustomer.riskScore, 'risk')}`}>
                          {selectedCustomer.riskScore}/100
                        </div>
                        <p className="text-[9px] font-mono text-slate-500 mt-1">Pending support escalations</p>
                      </div>
                    </div>

                    {/* Revenue Score */}
                    <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                      <span className="text-[10px] font-mono text-slate-500">REVENUE EXPOSURE</span>
                      <div className="mt-2 text-center">
                        <div className="text-3xl font-sans font-black text-emerald-400">
                          ${(selectedCustomer.annualContractValue / 1000).toFixed(0)}k
                        </div>
                        <p className="text-[9px] font-mono text-slate-500 mt-1">Contract Value ARR</p>
                      </div>
                    </div>
                  </div>

                  {/* AI Copilot Digital Twin Summary */}
                  <div className="bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800 p-4 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-sans font-bold text-slate-200 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                        AI Agent Twin Assessment
                      </span>
                      <span className="text-[9px] font-mono text-slate-500">LLM generated</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">
                      "{selectedCustomer.aiSummary}"
                    </p>
                    <div className="text-[9px] font-mono text-emerald-400 pt-1">
                      Target SKU Strategy: Upgrade client to custom Enterprise bundles to cover high cluster growth.
                    </div>
                  </div>

                  {/* products and Roadmap requests */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-900/20 p-4 rounded-xl border border-slate-800/80 space-y-3">
                      <h4 className="text-xs font-mono font-bold text-slate-400">LICENSED PORTFOLIO</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedCustomer.productsOwned.map(prod => (
                          <span key={prod} className="bg-slate-950 border border-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-md flex items-center gap-1.5 font-sans">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                            {prod}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-slate-900/20 p-4 rounded-xl border border-slate-800/80 space-y-3">
                      <h4 className="text-xs font-mono font-bold text-slate-400">PRODUCT ROADMAP DEMAND</h4>
                      <ul className="space-y-1.5 text-xs font-sans text-slate-300">
                        {selectedCustomer.productRoadmapRequests.map((req, idx) => (
                          <li key={idx} className="flex items-start gap-1.5">
                            <ChevronRight className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Recharts Chart - Usage & Capacity History */}
                  <div className="bg-slate-900/20 p-4 rounded-xl border border-slate-800/80 space-y-3">
                    <h4 className="text-xs font-mono font-bold text-slate-400">TELEMETRY USAGE HISTORY (6 MONTHS)</h4>
                    <div className="h-56">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={selectedCustomer.usageHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                          <XAxis dataKey="month" stroke="#64748b" fontSize={10} fontFamily="JetBrains Mono" />
                          <YAxis yAxisId="left" stroke="#64748b" fontSize={10} fontFamily="JetBrains Mono" />
                          <YAxis yAxisId="right" orientation="right" stroke="#64748b" fontSize={10} fontFamily="JetBrains Mono" />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', borderRadius: '8px' }}
                            labelStyle={{ color: '#94a3b8', fontFamily: 'JetBrains Mono', fontSize: '11px' }}
                          />
                          <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'sans-serif' }} />
                          <Line yAxisId="left" type="monotone" dataKey="activeUsers" name="Active Seat Usage" stroke="#10b981" strokeWidth={2} activeDot={{ r: 6 }} />
                          <Line yAxisId="right" type="monotone" dataKey="apiUsage" name="API Output Callrate" stroke="#06b6d4" strokeWidth={2} strokeDasharray="5 5" />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB TAB: ARCHITECTURE */}
              {activeSubTab === 'ARCH' && (
                <div className="space-y-6 animate-fadeIn">
                  {/* Deployment type and main telemetry nodes */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/20 text-center space-y-1">
                      <span className="text-[10px] font-mono text-slate-500">ARCHITECTURAL TOPOLOGY</span>
                      <div className="text-lg font-sans font-bold text-cyan-400">
                        {selectedCustomer.deploymentArchitecture}
                      </div>
                      <p className="text-[9px] font-mono text-slate-500">Multi-tenant framework</p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/20 text-center space-y-1">
                      <span className="text-[10px] font-mono text-slate-500">INSTALLED VESIONS</span>
                      <div className="text-lg font-sans font-bold text-slate-200">
                        {selectedCustomer.installedVersions.join(' / ')}
                      </div>
                      <p className="text-[9px] font-mono text-slate-500">Core software boundaries</p>
                    </div>

                    <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/20 text-center space-y-1">
                      <span className="text-[10px] font-mono text-slate-500">ACTIVE DEVELOPERS</span>
                      <div className="text-lg font-sans font-bold text-emerald-400">
                        {selectedCustomer.developersCount} Users
                      </div>
                      <p className="text-[9px] font-mono text-slate-500">SAML authenticated seats</p>
                    </div>
                  </div>

                  {/* Infrastructure Details */}
                  <div className="bg-slate-900/20 p-5 rounded-xl border border-slate-800/80 space-y-4">
                    <h4 className="text-xs font-mono font-bold text-slate-400">TELEMETRY INFRASTRUCTURE NODE GRAPH</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Servers */}
                      <div className="p-4 bg-slate-950 border border-slate-900 rounded-lg flex items-center gap-3">
                        <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
                          <Server className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-sans text-slate-400">Servers Engaged</div>
                          <div className="text-base font-mono font-bold text-slate-100">
                            {selectedCustomer.infrastructure.servers} Virtual Units
                          </div>
                        </div>
                      </div>

                      {/* Containers */}
                      <div className="p-4 bg-slate-950 border border-slate-900 rounded-lg flex items-center gap-3">
                        <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-lg">
                          <Cpu className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-sans text-slate-400">Containers Spun</div>
                          <div className="text-base font-mono font-bold text-slate-100">
                            {selectedCustomer.infrastructure.containers.toLocaleString()} Pods
                          </div>
                        </div>
                      </div>

                      {/* Clusters */}
                      <div className="p-4 bg-slate-950 border border-slate-900 rounded-lg flex items-center gap-3">
                        <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg">
                          <Layers className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-sans text-slate-400">K8s Clusters</div>
                          <div className="text-base font-mono font-bold text-slate-100">
                            {selectedCustomer.infrastructure.clusters} Core Clusters
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* business Units */}
                  <div className="bg-slate-900/20 p-4 rounded-xl border border-slate-800/80 space-y-3">
                    <h4 className="text-xs font-mono font-bold text-slate-400">INTEGRATED BUSINESS DEPARTMENTS</h4>
                    <div className="flex flex-wrap gap-2 text-xs font-mono">
                      {selectedCustomer.businessUnits.map(bu => (
                        <span key={bu} className="bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-900 text-slate-400">
                          {bu}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SUB TAB: COMMERCIAL */}
              {activeSubTab === 'COMMERCIAL' && (
                <div className="space-y-6 animate-fadeIn">
                  {/* License utilization details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-900/20 p-4 rounded-xl border border-slate-800/80 space-y-4">
                      <h4 className="text-xs font-mono font-bold text-slate-400">CONTRACT SEAT BREAKDOWNS</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">Purchased Seat Licenses:</span>
                          <span className="text-slate-200 font-mono font-bold">{selectedCustomer.currentLicenses} Seats</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">Consumption Ratio:</span>
                          <span className={`font-mono font-bold ${selectedCustomer.licenseConsumption > 105 ? 'text-rose-400 animate-pulse' : 'text-slate-200'}`}>
                            {selectedCustomer.licenseConsumption}%
                          </span>
                        </div>
                        <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
                          <div 
                            className={`h-full rounded-full ${selectedCustomer.licenseConsumption > 105 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                            style={{ width: `${Math.min(130, selectedCustomer.licenseConsumption)}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-900/20 p-4 rounded-xl border border-slate-800/80 space-y-4 flex flex-col justify-between">
                      <h4 className="text-xs font-mono font-bold text-slate-400">RENEWAL BOUNDARIES</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">Renewal Horizon:</span>
                          <span className="text-slate-200 font-mono font-bold">{selectedCustomer.renewalsDate}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-slate-400">Total Contract ARR:</span>
                          <span className="text-emerald-400 font-mono font-bold">${selectedCustomer.annualContractValue.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono border-t border-slate-900 pt-2 uppercase tracking-widest flex items-center gap-1">
                        <RefreshCw className="w-3 h-3 text-slate-500" />
                        Next review: within 30 days of contract expiration
                      </div>
                    </div>
                  </div>

                  {/* Executive Contacts */}
                  <div className="bg-slate-900/20 p-5 rounded-xl border border-slate-800/80 space-y-4">
                    <h4 className="text-xs font-mono font-bold text-slate-400">C-SUITE PARTNERSHIP CONTACTS</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedCustomer.executiveContacts.map((contact, idx) => (
                        <div key={idx} className="p-3 bg-slate-950 border border-slate-900 rounded-lg flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="p-1.5 bg-slate-900 rounded-full text-slate-400">
                              <User className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-sans font-bold text-slate-200">{contact.name}</div>
                              <div className="text-[10px] font-mono text-slate-500">{contact.role}</div>
                            </div>
                          </div>
                          <a 
                            href={`mailto:${contact.email}`} 
                            className="p-1.5 hover:bg-slate-900 rounded-full text-cyan-400 hover:text-cyan-300 transition-all"
                          >
                            <Mail className="w-4 h-4" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* SUB TAB: TIMELINE */}
              {activeSubTab === 'TIMELINE' && (
                <div className="space-y-4 animate-fadeIn">
                  <h4 className="text-xs font-mono font-bold text-slate-400">INTEGRATED SLA HISTORY TIMELINE</h4>
                  {timelineItems.length > 0 ? (
                    <div className="relative border-l border-slate-800 pl-4 space-y-6">
                      {timelineItems.map((item, index) => (
                        <div key={index} className="relative">
                          {/* Dot marker */}
                          <span className="absolute -left-[21px] top-1 bg-slate-950 w-2.5 h-2.5 rounded-full border-2 border-slate-700"></span>
                          
                          <div className={`p-3 bg-slate-900/10 border rounded-lg space-y-1 hover:border-slate-700 transition-all ${item.color}`}>
                            <div className="flex items-center justify-between">
                              <span className="bg-slate-950 text-[8px] font-mono px-1.5 py-0.2 rounded border border-slate-800 text-slate-400 font-bold tracking-widest">
                                {item.type}
                              </span>
                              <span className="text-[10px] font-mono text-slate-500">{item.date}</span>
                            </div>
                            <h5 className="text-xs font-sans font-bold text-slate-100">{item.title}</h5>
                            <p className="text-[11px] font-sans text-slate-400">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center text-slate-600 text-xs py-10 font-mono">
                      No tickets or telemetry anomalies registered for this customer twin.
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center text-slate-500">
            <Activity className="w-12 h-12 text-slate-700 animate-pulse" />
            <h4 className="text-sm font-sans font-bold text-slate-400 mt-2">Load Customer Twin</h4>
            <p className="text-xs text-slate-500 mt-1">Select an account in the left panel to load its visual twin parameters.</p>
          </div>
        )}
      </div>
    </div>
  );
};
