import React, { useState } from 'react';
import { useROC } from '../context/ROCContext';
import { 
  Database, 
  CheckCircle, 
  RefreshCw, 
  ArrowRight, 
  ExternalLink, 
  Terminal, 
  Check, 
  Info,
  Sliders
} from 'lucide-react';

export const CRMView: React.FC = () => {
  const { addNotification } = useROC();
  const [syncState, setSyncState] = useState<'IDLE' | 'SYNCING' | 'SUCCESS'>('IDLE');
  const [logs, setLogs] = useState<string[]>([
    '[08:42:15] Outbound Webhook: Connected to Salesforce API v56.0',
    '[08:42:19] CRM Ingest: Synchronized 500 account structures from Salesforce standard account entities',
    '[08:42:25] Telemetry Sync: Pushed 35 seat utilization compliance records to active pipeline campaigns',
    '[09:12:04] Opportunity Sync: Bidirectional sync complete. Updated 14 pipeline stages'
  ]);

  const handleSyncAll = () => {
    setSyncState('SYNCING');
    addNotification('Initiating manual bidirectional CRM sync...');
    
    setTimeout(() => {
      setSyncState('SUCCESS');
      const timestamp = new Date().toLocaleTimeString();
      setLogs(prev => [
        `[${timestamp}] FORCE SYNC: Pushed 500 customer digital twin states to CRM endpoint.`,
        `[${timestamp}] FORCE SYNC: Bidirectional alignment successful. No metadata gaps found.`,
        ...prev
      ]);
      addNotification('Salesforce CRM sync succeeded.');
      
      setTimeout(() => setSyncState('IDLE'), 2000);
    }, 1500);
  };

  const crmStages = [
    { name: 'SLA Lead Detected', source: 'ROC Telemetry Warning', target: 'Salesforce Lead Entity', status: 'Mapped' },
    { name: 'Opportunity Qualified', source: 'ROC AI Score Model > 75%', target: 'Salesforce Opportunity Stage: Prospecting', status: 'Mapped' },
    { name: 'Demo/POC Scheduled', source: 'Playbook Assigned', target: 'Salesforce Event/Activity Entity', status: 'Mapped' },
    { name: 'Technical Validation', source: 'SE Approval logged', target: 'Salesforce Custom Field: Tech_Valid', status: 'Mapped' },
    { name: 'Closed Won', source: 'Contract execution signed', target: 'Salesforce Opportunity Stage: Closed Won', status: 'Mapped' }
  ];

  return (
    <div className="space-y-6" id="crm-integration-workspace">
      {/* Header and Connection status */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-sans font-bold text-slate-100 flex items-center gap-2">
            <Database className="w-5 h-5 text-sky-400" />
            CRM & Salesforce Bidirectional Sync
          </h2>
          <p className="text-xs text-slate-400 font-mono">Piping telemetry parameters, active seat breaches, and opportunity playbooks into Salesforce CRM entities</p>
        </div>

        {/* Sync Status Button */}
        <div>
          {syncState === 'IDLE' ? (
            <button
              onClick={handleSyncAll}
              className="bg-sky-500 hover:bg-sky-600 text-slate-950 font-sans font-bold text-xs px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 shadow-[0_2px_10px_rgba(14,165,233,0.2)]"
            >
              <RefreshCw className="w-4 h-4" />
              Force Bidirectional Sync
            </button>
          ) : syncState === 'SYNCING' ? (
            <button className="bg-amber-950 border border-amber-900 text-amber-400 font-mono text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 cursor-not-allowed">
              <RefreshCw className="w-4 h-4 animate-spin" />
              Syncing API structures...
            </button>
          ) : (
            <button className="bg-emerald-950 border border-emerald-900 text-emerald-400 font-sans text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 cursor-not-allowed">
              <Check className="w-4 h-4" />
              Sync Completed Successfully
            </button>
          )}
        </div>
      </div>

      {/* Connection Meta parameters info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800">
          <div className="text-[10px] font-mono text-slate-500 uppercase">Salesforce Org ID</div>
          <div className="text-sm font-mono font-bold text-slate-200 mt-1">sf_ent_prd_41209</div>
        </div>
        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800">
          <div className="text-[10px] font-mono text-slate-500 uppercase">REST API Status</div>
          <div className="text-sm font-mono font-bold text-emerald-400 mt-1 flex items-center gap-1.5">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            v56.0 Connected (SLA 99.9%)
          </div>
        </div>
        <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800">
          <div className="text-[10px] font-mono text-slate-500 uppercase">Last Sync Check</div>
          <div className="text-sm font-mono font-bold text-slate-200 mt-1">12 minutes ago</div>
        </div>
      </div>

      {/* Stage mapping rules */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900/20 p-5 rounded-xl border border-slate-800/80 space-y-4">
          <div>
            <h4 className="text-sm font-sans font-semibold text-slate-100">GTM Operational Field Mapping</h4>
            <p className="text-[11px] font-mono text-slate-500">How ROC telemetry triggers sync across standard Salesforce entities</p>
          </div>
          
          <div className="space-y-3.5">
            {crmStages.map((stage, idx) => (
              <div key={idx} className="p-3 bg-slate-950/60 rounded-lg border border-slate-900 flex items-center justify-between text-xs font-sans">
                <div className="space-y-1">
                  <div className="font-bold text-slate-200">{stage.name}</div>
                  <div className="text-[10px] text-slate-500">Source: {stage.source}</div>
                </div>
                <div className="flex items-center gap-2 text-slate-400 font-mono">
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                  <div className="text-right">
                    <div className="text-sky-400 font-bold text-[11px]">{stage.target}</div>
                    <span className="bg-emerald-950 text-emerald-400 border border-emerald-900 text-[8px] font-mono px-1 rounded">
                      {stage.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live sync logs (Terminal aesthetic) */}
        <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl flex flex-col justify-between h-full shadow-lg">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-900 pb-2">
              <span className="text-xs font-mono font-bold text-slate-400 flex items-center gap-1.5">
                <Terminal className="w-4.5 h-4.5 text-sky-400" />
                Salesforce REST API Sync Logs
              </span>
              <span className="text-[8px] font-mono text-slate-600">REST_DEBUG_ENABLED</span>
            </div>
            
            <div className="space-y-2 h-[300px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800 text-[10px] font-mono text-slate-400 leading-normal">
              {logs.map((log, index) => (
                <div key={index} className="border-l border-slate-900 pl-2">
                  {log}
                </div>
              ))}
            </div>
          </div>

          <div className="text-[9px] text-slate-500 font-mono flex items-center gap-1 border-t border-slate-900 pt-3">
            <Info className="w-3.5 h-3.5" />
            Bidirectional webhooks automatically trigger upon any telemetry anomaly detection.
          </div>
        </div>
      </div>
    </div>
  );
};
