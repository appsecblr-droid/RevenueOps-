import React, { useState } from 'react';
import { useROC } from '../context/ROCContext';
import { 
  Wrench, 
  Cpu, 
  Search, 
  CheckCircle, 
  PlusCircle, 
  Layers, 
  Send, 
  User, 
  Database, 
  Activity, 
  HelpCircle,
  Clock
} from 'lucide-react';
import { SupportTicket, EngineeringTelemetry } from '../types';

export const SignalsWorkspace: React.FC = () => {
  const { 
    customers, 
    supportTickets, 
    engineeringTelemetry, 
    addSupportTicket, 
    addEngineeringTelemetry, 
    addNotification 
  } = useROC();

  const [activeSignalTab, setActiveSignalTab] = useState<'SUPPORT' | 'ENGINEERING'>('SUPPORT');

  // Support Signal Form State
  const [supportCustId, setSupportCustId] = useState('CUST-1000');
  const [supportCategory, setSupportCategory] = useState<SupportTicket['category']>('License Concerns');
  const [supportPriority, setSupportPriority] = useState<SupportTicket['priority']>('High');
  const [supportSubject, setSupportSubject] = useState('');
  const [supportDetails, setSupportDetails] = useState('');
  const [supportSubmittedBy, setSupportSubmittedBy] = useState('Sven Lindqvist');

  // Engineering Telemetry Form State
  const [engCustId, setEngCustId] = useState('CUST-1000');
  const [engCategory, setEngCategory] = useState<EngineeringTelemetry['category']>('Infrastructure');
  const [engMetricName, setEngMetricName] = useState('Active Kubernetes Nodes');
  const [engValue, setEngValue] = useState('450 nodes (+35%)');
  const [engDescription, setEngDescription] = useState('');

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportSubject || !supportDetails) {
      alert("Please enter subject and signal details.");
      return;
    }

    addSupportTicket({
      customerId: supportCustId,
      subject: supportSubject,
      category: supportCategory,
      priority: supportPriority,
      details: supportDetails,
      submittedBy: supportSubmittedBy
    });

    // Reset Form
    setSupportSubject('');
    setSupportDetails('');
  };

  const handleEngineeringSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!engMetricName || !engValue || !engDescription) {
      alert("Please fill all telemetry details.");
      return;
    }

    addEngineeringTelemetry({
      customerId: engCustId,
      category: engCategory,
      metricName: engMetricName,
      value: engValue,
      description: engDescription
    });

    // Reset Form
    setEngDescription('');
  };

  return (
    <div className="space-y-6" id="gtm-telemetry-workspace">
      {/* Tab Select Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-3">
        <div>
          <h2 className="text-lg font-sans font-bold text-slate-100 flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            Workspace Signals Contribution Deck
          </h2>
          <p className="text-xs text-slate-400 font-mono">Enabling Support & Engineering groups to push real-time customer data into GTM campaigns</p>
        </div>

        {/* Tab Selector */}
        <div className="flex items-center bg-slate-900 border border-slate-850 p-1 rounded-xl text-xs font-sans font-bold shadow-md">
          <button
            onClick={() => setActiveSignalTab('SUPPORT')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              activeSignalTab === 'SUPPORT' 
                ? 'bg-slate-800 text-emerald-400 font-medium' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Wrench className="w-4 h-4" />
            Support Engineers (CRM Signals)
          </button>
          <button
            onClick={() => setActiveSignalTab('ENGINEERING')}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              activeSignalTab === 'ENGINEERING' 
                ? 'bg-slate-800 text-emerald-400 font-medium' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Cpu className="w-4 h-4" />
            DevOps Telemetry Stream
          </button>
        </div>
      </div>

      {/* Main Grid: Form on Left, Log Feed on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* TAB: SUPPORT */}
        {activeSignalTab === 'SUPPORT' && (
          <>
            {/* Support Form Left column */}
            <div className="bg-slate-900/20 backdrop-blur p-5 rounded-xl border border-slate-800/80 space-y-4">
              <div>
                <h4 className="text-sm font-sans font-bold text-slate-100 flex items-center gap-1.5">
                  <Wrench className="w-4 h-4 text-emerald-400" />
                  Log SLA Customer Signal
                </h4>
                <p className="text-[11px] font-mono text-slate-500">Submitting license anomalies, cluster blocks, or capacity warnings</p>
              </div>

              <form onSubmit={handleSupportSubmit} className="space-y-3.5 text-xs font-sans">
                {/* Select Customer */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">Target Account</label>
                    <select
                      value={supportCustId}
                      onChange={(e) => setSupportCustId(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 px-3 py-2 rounded-lg text-slate-300 focus:outline-none"
                    >
                      {customers.slice(0, 15).map(c => (
                        <option key={c.id} value={c.id}>{c.name} ({c.id})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">Signal Category</label>
                    <select
                      value={supportCategory}
                      onChange={(e) => setSupportCategory(e.target.value as any)}
                      className="w-full bg-slate-950 border border-slate-900 px-3 py-2 rounded-lg text-slate-300 focus:outline-none"
                    >
                      <option value="License Concerns">License concerns</option>
                      <option value="Unexpected Deployments">Unexpected deployments</option>
                      <option value="Repeated Requests">Repeated requests</option>
                      <option value="Capacity Limitations">Capacity limitations</option>
                      <option value="Scaling Issues">Scaling issues</option>
                      <option value="Environment Expansion">Environment expansion</option>
                      <option value="Feature Demand">Feature demand</option>
                      <option value="Customer Frustration">Customer frustration</option>
                      <option value="Architecture Growth">Architecture growth</option>
                    </select>
                  </div>
                </div>

                {/* Priority and Submitter */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">Priority SLA</label>
                    <select
                      value={supportPriority}
                      onChange={(e) => setSupportPriority(e.target.value as any)}
                      className="w-full bg-slate-950 border border-slate-900 px-3 py-2 rounded-lg text-slate-300 focus:outline-none"
                    >
                      <option value="High">🔴 High Priority (Immediate Audit)</option>
                      <option value="Medium">🟡 Medium Priority (Standard Followup)</option>
                      <option value="Low">🔵 Low Priority (Observation)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">Engineer Signing</label>
                    <input 
                      type="text" 
                      value={supportSubmittedBy}
                      onChange={(e) => setSupportSubmittedBy(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 px-3 py-2 rounded-lg text-slate-300 focus:outline-none font-mono"
                    />
                  </div>
                </div>

                {/* Subject and Details */}
                <div className="space-y-2">
                  <div>
                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">Signal Title</label>
                    <input 
                      type="text"
                      placeholder="e.g. Client spinning secondary DR replication clusters without license coverage"
                      value={supportSubject}
                      onChange={(e) => setSupportSubject(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 px-3 py-2 rounded-lg text-slate-300 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">SLA Diagnostic Notes</label>
                    <textarea 
                      placeholder="Provide raw diagnostic indicators or context that our GTM sales desk should present during contact audits..."
                      value={supportDetails}
                      onChange={(e) => setSupportDetails(e.target.value)}
                      rows={4}
                      className="w-full bg-slate-950 border border-slate-900 p-3 rounded-lg text-slate-300 focus:outline-none scrollbar-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-sans font-bold text-xs py-2 rounded-lg transition-all flex items-center justify-center gap-1.5"
                >
                  <Send className="w-4 h-4 stroke-[2.5]" />
                  Push Signal to AI Engine
                </button>
              </form>
            </div>

            {/* Support Logs Feed Right column */}
            <div className="bg-slate-950/40 p-5 rounded-xl border border-slate-800 flex flex-col justify-between h-[450px]">
              <div>
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2">
                  Active Support Workspace Logs
                </h4>
                <div className="divide-y divide-slate-900 max-h-[340px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800 space-y-2 pt-2">
                  {supportTickets.map(ticket => (
                    <div key={ticket.id} className="p-3 bg-slate-900/10 rounded-lg space-y-1.5 border border-slate-900">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-emerald-400 font-bold">{ticket.id}</span>
                        <span className="text-slate-500">{ticket.date}</span>
                      </div>
                      <h5 className="text-xs font-sans font-bold text-slate-200">
                        {ticket.customerName} - {ticket.subject}
                      </h5>
                      <div className="flex items-center justify-between text-[9px] font-mono">
                        <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-slate-400 uppercase tracking-wider font-bold">
                          {ticket.category}
                        </span>
                        <span className="text-slate-500">Signee: {ticket.submittedBy}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* TAB: ENGINEERING */}
        {activeSignalTab === 'ENGINEERING' && (
          <>
            {/* Engineering Form Left column */}
            <div className="bg-slate-900/20 backdrop-blur p-5 rounded-xl border border-slate-800/80 space-y-4">
              <div>
                <h4 className="text-sm font-sans font-bold text-slate-100 flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-emerald-400" />
                  Submit Infrastructure Telemetry
                </h4>
                <p className="text-[11px] font-mono text-slate-500">Contributing active cluster nodes count, version upgrades or performance bursts</p>
              </div>

              <form onSubmit={handleEngineeringSubmit} className="space-y-4 text-xs font-sans">
                {/* Select Customer */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">Target Account</label>
                    <select
                      value={engCustId}
                      onChange={(e) => setEngCustId(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 px-3 py-2 rounded-lg text-slate-300 focus:outline-none"
                    >
                      {customers.slice(0, 15).map(c => (
                        <option key={c.id} value={c.id}>{c.name} ({c.id})</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">Telemetry Category</label>
                    <select
                      value={engCategory}
                      onChange={(e) => setEngCategory(e.target.value as any)}
                      className="w-full bg-slate-950 border border-slate-900 px-3 py-2 rounded-lg text-slate-300 focus:outline-none"
                    >
                      <option value="Infrastructure">Infrastructure (Containers, Clusters)</option>
                      <option value="Version Adoption">Version adoption (v4 updates)</option>
                      <option value="API Growth">API Call rates spikes</option>
                      <option value="Performance">Performance limits</option>
                    </select>
                  </div>
                </div>

                {/* Metric and Value */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">Metric MetricName</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Active Kubernetes Nodes"
                      value={engMetricName}
                      onChange={(e) => setEngMetricName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 px-3 py-2 rounded-lg text-slate-300 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">Telemetry Value</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 450 nodes (+35%)"
                      value={engValue}
                      onChange={(e) => setEngValue(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 px-3 py-2 rounded-lg text-slate-300 focus:outline-none font-mono"
                    />
                  </div>
                </div>

                {/* Description notes */}
                <div>
                  <label className="block text-slate-400 font-mono text-[10px] uppercase mb-1">Telemetry Details</label>
                  <textarea 
                    placeholder="Provide details about the scaling event. Container metric surges above 30%+ automatically trigger compliance alerts."
                    value={engDescription}
                    onChange={(e) => setEngDescription(e.target.value)}
                    rows={4}
                    className="w-full bg-slate-950 border border-slate-900 p-3 rounded-lg text-slate-300 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-sans font-bold text-xs py-2 rounded-lg transition-all flex items-center justify-center gap-1.5"
                >
                  <Send className="w-4 h-4 stroke-[2.5]" />
                  Publish Telemetry Event
                </button>
              </form>
            </div>

            {/* Engineering Logs Feed Right column */}
            <div className="bg-slate-950/40 p-5 rounded-xl border border-slate-800 flex flex-col justify-between h-[450px]">
              <div>
                <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest border-b border-slate-900 pb-2 flex items-center justify-between">
                  <span>Active DevOps Telemetry Feed</span>
                  <span className="bg-cyan-950 text-cyan-400 border border-cyan-900 text-[8px] font-mono px-1 rounded">TCP_STREAM: ACTIVE</span>
                </h4>
                <div className="divide-y divide-slate-900 max-h-[340px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800 space-y-2 pt-2">
                  {engineeringTelemetry.map(e => (
                    <div key={e.id} className="p-3 bg-slate-900/10 rounded-lg space-y-1.5 border border-slate-900">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-cyan-400 font-bold">{e.id}</span>
                        <span className="text-slate-500">{new Date(e.timestamp).toLocaleTimeString()}</span>
                      </div>
                      <h5 className="text-xs font-sans font-bold text-slate-200">
                        {e.customerName} - {e.metricName}
                      </h5>
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-emerald-400 font-bold">Val: {e.value}</span>
                        <span className="text-slate-500 uppercase text-[9px] font-bold">Cat: {e.category}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
