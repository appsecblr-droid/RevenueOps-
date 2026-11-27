import React, { useState } from 'react';
import { useROC } from '../context/ROCContext';
import { 
  Globe, 
  Search, 
  MapPin, 
  CheckCircle, 
  TrendingUp, 
  AlertTriangle, 
  Zap, 
  HelpCircle,
  Eye,
  ShieldAlert,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { Customer } from '../types';

interface MapCustomer {
  id: string;
  name: string;
  industry: string;
  region: 'AMER' | 'EMEA' | 'APAC' | 'LATAM';
  country: string;
  lat: number;  // Y-coordinate %
  lng: number;  // X-coordinate %
  status: 'Healthy' | 'Growing' | 'Renewal Risk' | 'License Breach' | 'Expansion';
  acv: number;
  consumption: number;
}

export const MissionControlView: React.FC = () => {
  const { customers, setSelectedCustomerId, setActiveTab } = useROC();
  const [selectedMapCust, setSelectedMapCust] = useState<MapCustomer | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Map major cities and coordinate percentages onto a standard Mercator projection bounding box
  const locations: MapCustomer[] = [
    // AMER Hubs
    { id: 'CUST-1000', name: 'Aether Cybersecurity', industry: 'Cybersecurity', region: 'AMER', country: 'USA', lat: 35, lng: 20, status: 'Healthy', acv: 2450000, consumption: 104 },
    { id: 'CUST-1003', name: 'Helius Healthcare Technologies', industry: 'Healthcare', region: 'AMER', country: 'Canada', lat: 28, lng: 18, status: 'Growing', acv: 1120000, consumption: 114 },
    { id: 'CUST-1009', name: 'Omni Telecom Labs', industry: 'Telecommunications', region: 'AMER', country: 'USA', lat: 38, lng: 25, status: 'License Breach', acv: 950000, consumption: 135 },
    { id: 'CUST-1015', name: 'Pinnacle Systems', industry: 'Retail', region: 'AMER', country: 'USA', lat: 42, lng: 15, status: 'Renewal Risk', acv: 350000, consumption: 80 },
    { id: 'CUST-1022', name: 'Alpha Software', industry: 'Cloud Infrastructure', region: 'AMER', country: 'USA', lat: 36, lng: 23, status: 'Expansion', acv: 1850000, consumption: 112 },
    // EMEA Hubs
    { id: 'CUST-1001', name: 'Nebula Capital Finance', industry: 'Fintech', region: 'EMEA', country: 'Germany', lat: 30, lng: 48, status: 'Growing', acv: 1890000, consumption: 115 },
    { id: 'CUST-1005', name: 'Vortex Cloud Solutions', industry: 'Cloud Infrastructure', region: 'EMEA', country: 'UK', lat: 26, lng: 45, status: 'Expansion', acv: 1450000, consumption: 108 },
    { id: 'CUST-1007', name: 'Solaris Smart Grid', industry: 'Energy', region: 'EMEA', country: 'Switzerland', lat: 32, lng: 49, status: 'Healthy', acv: 620000, consumption: 92 },
    { id: 'CUST-1014', name: 'Terra Software Holdings', industry: 'Agriculture', region: 'EMEA', country: 'France', lat: 34, lng: 46, status: 'Renewal Risk', acv: 180000, consumption: 65 },
    { id: 'CUST-1028', name: 'Matrix Labs LLC', industry: 'Cybersecurity', region: 'EMEA', country: 'Germany', lat: 31, lng: 51, status: 'License Breach', acv: 1250000, consumption: 128 },
    // APAC Hubs
    { id: 'CUST-1002', name: 'Titanium Defense Group', industry: 'Defense Systems', region: 'APAC', country: 'Australia', lat: 78, lng: 88, status: 'Healthy', acv: 2150000, consumption: 95 },
    { id: 'CUST-1004', name: 'Zenith Logistics & Supply', industry: 'Logistics', region: 'APAC', country: 'Singapore', lat: 58, lng: 76, status: 'License Breach', acv: 1350000, consumption: 132 },
    { id: 'CUST-1008', name: 'Hyperion BioLabs', industry: 'Biotech', region: 'APAC', country: 'Japan', lat: 36, lng: 85, status: 'Growing', acv: 1720000, consumption: 118 },
    { id: 'CUST-1019', name: 'Synergy Software Labs', industry: 'Gaming', region: 'APAC', country: 'Singapore', lat: 59, lng: 78, status: 'Expansion', acv: 480000, consumption: 106 },
    { id: 'CUST-1033', name: 'Integra Group APAC', industry: 'Manufacturing', region: 'APAC', country: 'India', lat: 46, lng: 69, status: 'Renewal Risk', acv: 300000, consumption: 55 },
    // LATAM Hubs
    { id: 'CUST-1006', name: 'Apex Quantum Retail', industry: 'Retail', region: 'LATAM', country: 'Brazil', lat: 68, lng: 36, status: 'Healthy', acv: 580000, consumption: 100 },
    { id: 'CUST-1012', name: 'Infinity Tech Latinum', industry: 'Fintech', region: 'LATAM', country: 'Chile', lat: 79, lng: 32, status: 'Growing', acv: 720000, consumption: 109 },
    { id: 'CUST-1025', name: 'Prism Logistics LATAM', industry: 'Logistics', region: 'LATAM', country: 'Mexico', lat: 48, lng: 18, status: 'License Breach', acv: 820000, consumption: 122 },
  ];

  // Filtering based on active filter and search bar
  const filteredLocations = locations.filter(loc => {
    const matchesFilter = activeFilter === 'ALL' || loc.status.toUpperCase() === activeFilter;
    const matchesSearch = loc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          loc.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          loc.industry.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status: MapCustomer['status']) => {
    switch (status) {
      case 'Healthy': return 'bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.8)]';
      case 'Growing': return 'bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)] animate-pulse';
      case 'Renewal Risk': return 'bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.8)]';
      case 'License Breach': return 'bg-rose-500 shadow-[0_0_15px_rgba(239,68,68,0.9)] animate-ping';
      case 'Expansion': return 'bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.8)]';
    }
  };

  const getStatusLabelColor = (status: MapCustomer['status']) => {
    switch (status) {
      case 'Healthy': return 'text-emerald-400 border-emerald-950 bg-emerald-950/40';
      case 'Growing': return 'text-cyan-400 border-cyan-950 bg-cyan-950/40';
      case 'Renewal Risk': return 'text-amber-400 border-amber-950 bg-amber-950/40';
      case 'License Breach': return 'text-rose-400 border-rose-950 bg-rose-950/40';
      case 'Expansion': return 'text-indigo-400 border-indigo-950 bg-indigo-950/40';
    }
  };

  return (
    <div className="space-y-6" id="mission-control-view">
      {/* Header and Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-sans font-bold text-slate-100 flex items-center gap-2">
            <Globe className="w-5 h-5 text-emerald-400" />
            Revenue Operations Map (Mission Control)
          </h2>
          <p className="text-xs text-slate-400 font-mono">Geographical telemetry deployment mapping & license risk statuses</p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          {['ALL', 'HEALTHY', 'GROWING', 'RENEWAL RISK', 'LICENSE BREACH', 'EXPANSION'].map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-2.5 py-1 rounded font-mono text-[9px] font-bold border transition-all ${
                activeFilter === filter 
                  ? 'bg-slate-800 border-slate-700 text-emerald-400 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]' 
                  : 'bg-slate-950 border-slate-900 text-slate-500 hover:text-slate-300 hover:bg-slate-900/60'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Main Map Container */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* The Map visual */}
        <div className="lg:col-span-3 bg-slate-950 border border-slate-800 rounded-xl relative overflow-hidden h-[460px] flex flex-col justify-between shadow-[inset_0_4px_30px_rgba(0,0,0,0.8)]">
          {/* Futuristic HUD overlay borders */}
          <div className="absolute top-2 left-2 font-mono text-[8px] text-slate-500 tracking-widest uppercase">
            [ROC NETWORK PLANE v4.1]
          </div>
          <div className="absolute top-2 right-2 font-mono text-[8px] text-slate-500">
            ZOOM_LATENCY: 12ms • RESOLUTION: GRID_MERCATOR
          </div>

          {/* Interactive World Map Canvas using SVG vector styling */}
          <div className="absolute inset-0 flex items-center justify-center opacity-25">
            <svg 
              className="w-full h-full select-none pointer-events-none" 
              viewBox="0 0 1000 500" 
              fill="none" 
              stroke="#475569" 
              strokeWidth="0.8" 
              strokeDasharray="2 3"
            >
              {/* Fake horizontal grid lines (Latitude) */}
              <line x1="0" y1="100" x2="1000" y2="100" />
              <line x1="0" y1="200" x2="1000" y2="200" />
              <line x1="0" y1="300" x2="1000" y2="300" />
              <line x1="0" y1="400" x2="1000" y2="400" />
              {/* Fake vertical grid lines (Longitude) */}
              <line x1="150" y1="0" x2="150" y2="500" />
              <line x1="300" y1="0" x2="300" y2="500" />
              <line x1="450" y1="0" x2="450" y2="500" />
              <line x1="600" y1="0" x2="600" y2="500" />
              <line x1="750" y1="0" x2="750" y2="500" />
              <line x1="900" y1="0" x2="900" y2="500" />

              {/* Simple stylized dots outlining continents */}
              {/* North America */}
              <path d="M120,100 Q150,80 200,90 T260,120 T240,180 T160,200 T120,100" strokeWidth="0.5" stroke="#1e293b" />
              {/* South America */}
              <path d="M250,230 Q280,260 290,320 T270,420 T240,360 T250,230" strokeWidth="0.5" stroke="#1e293b" />
              {/* Europe & Africa */}
              <path d="M420,100 Q480,80 500,120 T460,180 T480,260 T430,340 T390,200 T420,100" strokeWidth="0.5" stroke="#1e293b" />
              {/* Asia */}
              <path d="M520,100 Q650,80 800,100 T850,180 T760,280 T680,260 T520,100" strokeWidth="0.5" stroke="#1e293b" />
              {/* Australia */}
              <path d="M780,320 Q840,310 860,340 T810,400 T780,320" strokeWidth="0.5" stroke="#1e293b" />
            </svg>
          </div>

          {/* Real Customer markers placed onto the layout */}
          <div className="absolute inset-0">
            {filteredLocations.map(loc => (
              <button
                key={loc.id}
                onClick={() => setSelectedMapCust(loc)}
                style={{ top: `${loc.lat}%`, left: `${loc.lng}%` }}
                className="absolute w-5 h-5 -translate-x-1/2 -translate-y-1/2 group flex items-center justify-center focus:outline-none"
              >
                {/* Visual pulse for breaches */}
                {loc.status === 'License Breach' && (
                  <span className="absolute w-6 h-6 rounded-full bg-rose-500/30 animate-ping"></span>
                )}
                {loc.status === 'Growing' && (
                  <span className="absolute w-5 h-5 rounded-full bg-cyan-400/20 animate-pulse"></span>
                )}
                
                {/* Real pin dot */}
                <span className={`w-3 h-3 rounded-full border border-slate-950 transition-transform duration-150 hover:scale-150 ${getStatusColor(loc.status)}`}></span>

                {/* Micro tooltip */}
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden group-hover:block bg-slate-950 border border-slate-800 text-[9px] font-mono font-bold text-slate-100 px-1.5 py-0.5 rounded whitespace-nowrap z-50 shadow-md">
                  {loc.name} (${(loc.acv / 1000).toFixed(0)}k ACV)
                </span>
              </button>
            ))}
          </div>

          {/* Dynamic Map Search overlay */}
          <div className="p-3 bg-slate-950/80 border-b border-slate-900 flex items-center justify-between z-10">
            <div className="relative w-64">
              <span className="absolute inset-y-0 left-0 flex items-center pl-2">
                <Search className="w-3.5 h-3.5 text-slate-500" />
              </span>
              <input
                type="text"
                placeholder="Filter map by name or country..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 text-slate-200 pl-8 pr-3 py-1 text-xs border border-slate-800 rounded focus:outline-none focus:border-slate-700 font-mono"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 inset-y-0 flex items-center text-slate-500 hover:text-slate-300"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
            <div className="text-[10px] font-mono text-slate-400">
              Filtered: <strong className="text-emerald-400">{filteredLocations.length}</strong> / {locations.length} major nodes
            </div>
          </div>

          {/* Map Legend footer panel */}
          <div className="p-3 bg-slate-950/90 border-t border-slate-900 flex flex-wrap gap-4 items-center justify-between text-[10px] font-mono text-slate-400 z-10">
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-slate-500">LEGEND:</span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-slate-950 shadow-[0_0_6px_rgba(16,185,129,0.5)]"></span>
                Healthy
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 border border-slate-950 shadow-[0_0_6px_rgba(34,211,238,0.5)]"></span>
                Growing
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 border border-slate-950 shadow-[0_0_6px_rgba(245,158,11,0.5)]"></span>
                Renewal Risk
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 border border-slate-950 shadow-[0_0_6px_rgba(239,68,68,0.5)] animate-ping"></span>
                License Breach
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 border border-slate-950 shadow-[0_0_6px_rgba(99,102,241,0.5)]"></span>
                Expansion Opp
              </span>
            </div>
            <div className="text-slate-500 text-[9px]">
              Click any dot to load instant telemetry parameters.
            </div>
          </div>
        </div>

        {/* Selected Customer Side Panel Details */}
        <div className="bg-slate-900/30 border border-slate-800 rounded-xl p-4 flex flex-col justify-between h-[460px] shadow-lg">
          {selectedMapCust ? (
            <div className="space-y-4 h-full flex flex-col justify-between">
              <div className="space-y-3">
                {/* Header title */}
                <div className="flex items-start justify-between border-b border-slate-800 pb-2">
                  <div>
                    <h3 className="text-sm font-sans font-bold text-slate-100">{selectedMapCust.name}</h3>
                    <p className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      {selectedMapCust.country} • {selectedMapCust.region}
                    </p>
                  </div>
                  <button 
                    onClick={() => setSelectedMapCust(null)}
                    className="text-slate-500 hover:text-slate-300 focus:outline-none"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Status chip */}
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Account status:</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold border ${getStatusLabelColor(selectedMapCust.status)}`}>
                    {selectedMapCust.status.toUpperCase()}
                  </span>
                </div>

                {/* Contract value */}
                <div className="p-2.5 bg-slate-950/60 border border-slate-800/80 rounded-lg space-y-1">
                  <div className="text-[10px] font-mono text-slate-500">ANNUAL CONTRACT VALUE</div>
                  <div className="text-base font-sans font-bold text-emerald-400">
                    ${selectedMapCust.acv.toLocaleString()}
                  </div>
                </div>

                {/* Specific stats */}
                <div className="space-y-2 text-xs font-sans">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Industry Sector:</span>
                    <span className="text-slate-200 font-medium">{selectedMapCust.industry}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">License Consumption:</span>
                    <span className={`font-mono font-bold ${selectedMapCust.consumption > 105 ? 'text-rose-400' : 'text-slate-200'}`}>
                      {selectedMapCust.consumption}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Security Nodes:</span>
                    <span className="text-slate-200 font-mono">145 Nodes Active</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Core Telemetry Port:</span>
                    <span className="text-slate-500 font-mono">TCP_SSL:443</span>
                  </div>
                </div>

                {/* Auto summary statement */}
                <div className="p-2 bg-slate-950 rounded text-[10px] text-slate-400 font-mono border border-slate-900 leading-normal">
                  <strong>AI Copilot</strong>: "This node shows {
                    selectedMapCust.status === 'License Breach' ? 'immediate critical risk. License seats are maxed out, triggering a pipeline upsell lead.' :
                    selectedMapCust.status === 'Growing' ? 'excellent consumption growth. Upgrading telemetry suggests +20% contract margin.' :
                    'healthy telemetry streams. Standard SLA operations in order.'
                  }"
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => {
                    setSelectedCustomerId(selectedMapCust.id);
                    setActiveTab('Customers');
                  }}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-sans font-bold text-xs py-2 rounded-lg transition-all flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-4 h-4" />
                  View Digital Twin
                </button>
                {selectedMapCust.status === 'License Breach' && (
                  <button
                    onClick={() => setActiveTab('Opportunities')}
                    className="w-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-sans font-bold text-xs py-2 rounded-lg transition-all"
                  >
                    Resolve Seat Over-utilization
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-3 py-10">
              <Globe className="w-10 h-10 text-slate-700 animate-pulse" />
              <div>
                <h4 className="text-xs font-sans font-bold text-slate-400 uppercase tracking-wider">No Node Selected</h4>
                <p className="text-[10px] font-mono text-slate-500 max-w-[150px] mx-auto mt-1">
                  Click any map indicator to stream live contract telemetry.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
