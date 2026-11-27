import React, { useState } from 'react';
import { useROC } from '../context/ROCContext';
import { 
  BookOpen, 
  Search, 
  Sparkles, 
  CheckCircle, 
  Bookmark, 
  BookmarkCheck, 
  DollarSign, 
  Cpu, 
  Layers, 
  Award, 
  Play, 
  FileText, 
  HelpCircle,
  HelpCircle as QuestionIcon,
  ChevronRight,
  Calculator,
  ExternalLink,
  ChevronDown
} from 'lucide-react';

export const KnowledgeHub: React.FC = () => {
  const { onboarding, setOnboarding, addNotification, addOnboardingPoints } = useROC();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeHubCategory, setActiveHubCategory] = useState<'all' | 'products' | 'pricing' | 'battlecards' | 'proposals'>('all');
  
  // Interactive Sizing Calculator state
  const [servers, setServers] = useState(120);
  const [containers, setContainers] = useState(2400);
  const [seats, setSeats] = useState(450);
  const [selectedProduct, setSelectedProduct] = useState('Enterprise Sentinel SKU');
  const [isCalculated, setIsCalculated] = useState(false);

  // Search results based on natural language
  const searchAnswers = [
    {
      query: 'create opportunity',
      keywords: ['create', 'opportunity', 'opp', 'new opp'],
      answer: `### Guide: How to create an Opportunity in ROC
1. Navigate to the **Customers** view tab.
2. Select the customer that has logged high active telemetry signals (e.g., Zenith Logistics).
3. Scroll down to **Triggered Signals / Opportunities** section.
4. Click **Convert Alert / Generate Opportunity**. This creates an expansion opportunity tailored to their over-utilization telemetry.
5. In the Opportunities view, click **Sync to Salesforce CRM** to push it to Salesforce in real time.

**Internal Playbook Link:** [AE Salesforce Sync Playbook](https://wiki.internal/gtm/sf-sync)`,
      expert: 'Elena Rostova (Senior AE)',
      expertEmail: 'e.rostova@corp.com'
    },
    {
      query: 'licensing model',
      keywords: ['licensing', 'model', 'pricing model', 'how we charge'],
      answer: `### Our Core Sizing & Licensing Model
We license based on a **Three-Axis Sizing Metric**:
1. **Core Seats (Developers/Operators)**: Active directory syncs.
2. **Infrastructure Nodes**: Active connected cluster hosts/servers.
3. **Container Instances (Microservices)**: Managed container namespaces.

Any usage exceeding the purchased quota by **>5%** is flagged in the Revenue Leakage view as an active compliance signal.

**Calculator Tool:** Switch to the "Sentinel Licensing Calculator" tool below to practice sizing.`,
      expert: 'Oliver Hansen (Director GTM)',
      expertEmail: 'o.hansen@corp.com'
    },
    {
      query: 'renewals work',
      keywords: ['renewal', 'renewals', 'contract end'],
      answer: `### Standard Renewal Operational Flow
1. **90 Days Out**: An alert of type **Upcoming Renewal (< 90 Days)** is generated automatically.
2. **Usage Audit**: The Renewal Specialist runs a telemetry audit via the **License Intelligence** tab to evaluate if consumption exceeds purchased seats.
3. **Expansion Pitch**: If utilization is **>100%**, pitch the **Shield License Plus** or **Cluster Capacity Expansion SKU** rather than a flat renewal.
4. **CRM Close**: Renewals must be finalized in Salesforce 15 days prior to expiration to avoid provisioning freeze.`,
      expert: 'Marcus Vance (Renewals Lead)',
      expertEmail: 'm.vance@corp.com'
    },
    {
      query: 'fortify pricing',
      keywords: ['fortify', 'pricing', 'sentinel price', 'sku pricing'],
      answer: `### Enterprise Sentinel & Fortify SKU Pricing Guidelines
* **Enterprise Sentinel SKU**: **$2,400 per server/year** (Includes up to 20 containers/host).
* **DevOps Guardrails v4**: **$150 per seat/year** (Enforces static pipeline compliance checks).
* **Shield License Plus**: Flat **$15,000/year** encryption overlay package.
* **Cluster Capacity Expansion SKU**: **$1,800 per block of 50 servers/year**.

*Discount threshold approval*: Managers can approve up to 15%. Directors up to 30%. VPs up to 50%.`,
      expert: 'Sales Operations Pricing Desk',
      expertEmail: 'pricing-ops@corp.com'
    },
    {
      query: 'rfp questions',
      keywords: ['rfp', 'proposal', 'respond', 'security questionnaire'],
      answer: `### Security Questionnaire & RFP Playbook
1. Access the **Global Proposal Library** on OneDrive.
2. Our cybersecurity products are **SOC 2 Type II Certified** and HIPAA compliant.
3. Architecture maps for both AWS VPC and Kubernetes clusters can be attached directly to proposals.
4. To request a dedicated SE to join an RFP review meeting, complete the **"Request SE"** form in CRM integration.`,
      expert: 'Sarah Jenkins (RFP Specialist)',
      expertEmail: 's.jenkins@corp.com'
    },
    {
      query: 'demo recordings',
      keywords: ['demo', 'recordings', 'videos', 'product demo'],
      answer: `### Core GTM Demo Recording Library
* **Sentinel Core Overview Demo (8 Mins)**: [Watch MP4 Video](https://demos.internal/sentinel-8min)
* **DevOps Guardrails Compliance Pitch (15 Mins)**: [Watch MP4 Video](https://demos.internal/devops-v4)
* **Digital Twin Telemetry Deep Dive (12 Mins)**: [Watch MP4 Video](https://demos.internal/digital-twin)
* **How to Pitch License Auditing (5 Mins)**: [Watch MP4 Video](https://demos.internal/how-to-pitch-compliance)`,
      expert: 'Jane Doe (Product Marketing)',
      expertEmail: 'j.doe@corp.com'
    },
    {
      query: 'battle cards',
      keywords: ['battle card', 'battlecard', 'competitor', 'competitive', 'aqua', 'prism'],
      answer: `### Competitive Battle Card: Sentinel vs. Aqua Security
* **Our Core Differentiators**: 
  - Real-time **Digital Twin Telemetry** (competitors can't match this live accuracy)
  - Automatic Revenue Leakage and license alignment audit logs.
  - Native kernel level container tracking.
* **Aqua Security Weaknesses**: Slower cluster sync times, lack of proactive upsell signals.
* **Prisma Cloud Comparison**: Prisma is wider but requires heavy configuration; Sentinel is deep, self-healing, and focuses on actual cluster resource compliance.`,
      expert: 'John Miller (Competitive Intel Director)',
      expertEmail: 'j.miller@corp.com'
    },
    {
      query: 'request se',
      keywords: ['request', 'se', 'sales engineer', 'assign se', 'need se'],
      answer: `### How to request a Sales Engineer (SE)
1. Go to **CRM Integration** or the **Opportunities** tab.
2. Select your active opportunity.
3. Click **Request SE Assignment / POC Sizing Check**.
4. Sizing check queues are processed within 4 business hours. You will receive a Slack and CRM notification when your SE (e.g. Oliver, Marcus, or Elena) is synced.`,
      expert: 'GTM Operations Desk',
      expertEmail: 'gtm-ops@corp.com'
    }
  ];

  const getFilteredSearchAnswer = () => {
    if (!searchQuery) return null;
    const lower = searchQuery.toLowerCase();
    return searchAnswers.find(ans => 
      ans.keywords.some(kw => lower.includes(kw)) || lower.includes(ans.query)
    );
  };

  const calculateSentinelQuote = () => {
    // Math to determine target quote
    const baseline = selectedProduct === 'Enterprise Sentinel SKU' ? 1200 : 800;
    const serverCost = servers * 2000;
    const containerBlockCost = Math.ceil(containers / 100) * 1200;
    const seatCost = seats * 120;
    const total = serverCost + containerBlockCost + seatCost;
    setIsCalculated(true);

    // Track Tutorial progress
    if (!onboarding.completedTutorials.includes('license-calc')) {
      setOnboarding({
        completedTutorials: [...onboarding.completedTutorials, 'license-calc']
      });
      addOnboardingPoints(30, 'Telemetry Sizing Certified');
      addNotification('Success: Sized Sentinel Cluster Pricing. Completed Tutorial!');
    }
    return total;
  };

  const savePlaybook = (title: string) => {
    if (onboarding.savedPlaybooks.includes(title)) {
      setOnboarding({
        savedPlaybooks: onboarding.savedPlaybooks.filter(p => p !== title)
      });
      addNotification(`Removed playbook: "${title}" from your Saved Library.`);
    } else {
      setOnboarding({
        savedPlaybooks: [...onboarding.savedPlaybooks, title]
      });
      addNotification(`Saved playbook: "${title}" to your Saved Library.`);
      addOnboardingPoints(15, 'Playbook Archivist');
    }
  };

  const mockHubModules = [
    {
      title: 'Sentinel Core Architecture Sizing',
      desc: 'Learn how to map container CPU bursts and cluster telemetry back to Sentinel licensing seat metrics.',
      category: 'products',
      duration: '15 Mins',
      skillsUnlocked: 'Digital Twin Sizing'
    },
    {
      title: 'Navigating License Over-utilization Compliance',
      desc: 'How to pitch expansion when a customer has exceeded container quotas without looking like a rigid audit cop.',
      category: 'pricing',
      duration: '20 Mins',
      skillsUnlocked: 'Commercial Auditing'
    },
    {
      title: 'Positioning Sentinel vs. Aqua Security',
      desc: 'A strategic blueprint demonstrating how Sentinel’s real-time telemetry saves $140k in cluster overhead compared to Aqua.',
      category: 'battlecards',
      duration: '10 Mins',
      skillsUnlocked: 'Competitive Intel'
    },
    {
      title: 'Crafting the Perfect SOC 2 Security Proposal',
      desc: 'A library of copy-paste templates covering encryption, sovereign cloud-packs, and isolated multi-tenant clusters.',
      category: 'proposals',
      duration: '15 Mins',
      skillsUnlocked: 'Proposal Architect'
    }
  ];

  const filteredModules = mockHubModules.filter(mod => 
    activeHubCategory === 'all' || mod.category === activeHubCategory
  );

  const matchedAnswer = getFilteredSearchAnswer();

  return (
    <div className="space-y-6 animate-fadeIn" id="knowledge-hub-view">
      
      {/* Search HUD header */}
      <div className="bg-slate-900 border border-slate-900 rounded-xl p-6 relative overflow-hidden">
        {/* Decorative ambient background */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-emerald-500/5 to-transparent pointer-events-none" />
        
        <div className="relative z-10 space-y-4">
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart NLP Search Assistant</span>
            </span>
            <h1 className="text-lg font-sans font-bold text-slate-100">Natural Language Knowledge Retrieval</h1>
            <p className="text-xs text-slate-400">
              Ask questions like "How do I create an opportunity?", "What is our licensing model?", "Find competitive battle cards", or "How do renewals work?".
            </p>
          </div>

          {/* Search bar inputs */}
          <div className="flex gap-2.5 max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-500" />
              <input
                type="text"
                placeholder="Type query to scan playbooks, battle cards, RFP guides and expert contacts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500/80 transition-all"
              />
            </div>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-slate-400 hover:text-slate-200"
              >
                Clear
              </button>
            )}
          </div>

          {/* Preset Chips */}
          <div className="flex flex-wrap gap-2 pt-1">
            <span className="text-[10px] font-mono text-slate-500 uppercase self-center mr-1">Suggested:</span>
            {[
              { label: 'Create Opportunity', q: 'How do I create an opportunity?' },
              { label: 'Renewals Flow', q: 'How do renewals work?' },
              { label: 'Sentinel Pricing', q: 'Show Fortify pricing guide' },
              { label: 'Battle Cards', q: 'Find competitive battle cards' }
            ].map((chip, idx) => (
              <button
                key={idx}
                onClick={() => setSearchQuery(chip.q)}
                className="bg-slate-950 hover:bg-slate-850 border border-slate-850 hover:border-slate-800 text-[10px] font-mono text-slate-400 px-2.5 py-1 rounded transition-all"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Render matching search results in high visual style */}
      {searchQuery && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4 animate-fadeIn">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2.5">
            <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">Search Results / NLP Match Found</span>
            <span className="text-[10px] text-slate-500">Query matched: "{searchQuery}"</span>
          </div>

          {matchedAnswer ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Answer content (2 spans) */}
              <div className="md:col-span-2 space-y-3 bg-slate-950/40 p-4 rounded-lg border border-slate-850 text-slate-300 text-xs leading-relaxed">
                {/* Parse matching answer header */}
                <div className="whitespace-pre-line text-slate-300">
                  {matchedAnswer.answer}
                </div>
              </div>

              {/* Expert Profile contacts (1 span) */}
              <div className="bg-slate-950/40 p-4 rounded-lg border border-slate-850 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[9px] font-mono text-slate-500 uppercase block tracking-wider">Assigned Internal Expert</span>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-xs text-emerald-400">
                      {matchedAnswer.expert[0]}
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-slate-200">{matchedAnswer.expert}</span>
                      <span className="block text-[10px] text-slate-500">{matchedAnswer.expertEmail}</span>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 p-2.5 rounded border border-slate-800 text-[11px] text-slate-400">
                  Need a technical architect check on a customer meeting or POC? Slack **#{matchedAnswer.expert.split(' ')[0].toLowerCase()}-sizing** or schedule 15 minutes.
                </div>

                <a 
                  href={`mailto:${matchedAnswer.expertEmail}`}
                  className="w-full bg-slate-800 hover:bg-slate-750 text-slate-200 text-center text-xs py-2 rounded font-medium block transition-all border border-slate-750"
                >
                  Contact Expert & Ask Questions
                </a>
              </div>

            </div>
          ) : (
            <div className="text-center py-6 space-y-2 bg-slate-950/20 rounded border border-slate-850">
              <HelpCircle className="w-8 h-8 text-slate-600 mx-auto" />
              <span className="block text-xs font-semibold text-slate-300">No exact playbook matches for this query</span>
              <p className="text-[11px] text-slate-500 max-w-md mx-auto leading-normal">
                Our database indexes topics regarding Salesforce, Sentinel SKUs, renewing, requesting SEs, Aqua competitors, demo recordings, and pricing guidelines. Try one of those terms!
              </p>
            </div>
          )}
        </div>
      )}

      {/* Main Grid: Interactive Calculator and GTM Playbook Roster */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2 spans): GTM Playbooks Modules */}
        <div className="lg:col-span-2 space-y-5">
          
          <div className="flex items-center justify-between border-b border-slate-900 pb-3">
            <h2 className="text-sm font-bold text-slate-200 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>Structured GTM Playbook Roadmap</span>
            </h2>
            
            {/* Playbook category filters */}
            <div className="flex gap-1">
              {[
                { id: 'all', label: 'All' },
                { id: 'products', label: 'SKU Sizing' },
                { id: 'pricing', label: 'Pricing' },
                { id: 'battlecards', label: 'Battlecards' },
                { id: 'proposals', label: 'Templates' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveHubCategory(cat.id as any)}
                  className={`text-[10px] font-mono px-2 py-1 rounded transition-all ${
                    activeHubCategory === cat.id
                      ? 'bg-slate-800 text-emerald-400 border border-slate-700'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredModules.map((mod, index) => {
              const isSaved = onboarding.savedPlaybooks.includes(mod.title);
              return (
                <div key={index} className="bg-slate-900/40 border border-slate-900 rounded-xl p-4.5 space-y-3 hover:border-slate-800 transition-all">
                  <div className="flex justify-between items-start gap-3">
                    <span className="text-xs font-bold text-slate-200 leading-snug">{mod.title}</span>
                    <button 
                      onClick={() => savePlaybook(mod.title)}
                      className="text-slate-500 hover:text-slate-300 transition-colors shrink-0"
                    >
                      {isSaved ? (
                        <BookmarkCheck className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  
                  <p className="text-[11px] text-slate-400 leading-normal">{mod.desc}</p>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-slate-850 text-[10px] font-mono text-slate-500">
                    <span className="bg-slate-950 border border-slate-850 px-2 py-0.5 rounded text-emerald-400 font-bold uppercase tracking-wider text-[9px]">
                      {mod.skillsUnlocked}
                    </span>
                    <span>{mod.duration} read</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick FAQ accordion panel */}
          <div className="bg-slate-900/30 border border-slate-900 rounded-xl p-5 space-y-3">
            <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider border-b border-slate-850 pb-2">
              Frequently Asked Sizing FAQs
            </h3>
            <div className="space-y-3 pt-1 text-xs">
              <div className="space-y-1">
                <span className="font-bold text-slate-300 flex items-center gap-1">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  <span>Q: Can we apply separate discounts for Cluster Expansion SKU?</span>
                </span>
                <p className="text-slate-400 pl-4.5 text-[11px] leading-relaxed">
                  Yes, but must bundle DevOps Guardrails as a compliance baseline. The global quota system locks quotes without minimum security packages.
                </p>
              </div>
              <div className="space-y-1">
                <span className="font-bold text-slate-300 flex items-center gap-1">
                  <ChevronRight className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  <span>Q: What triggers un-licensed usage alerts?</span>
                </span>
                <p className="text-slate-400 pl-4.5 text-[11px] leading-relaxed">
                  When continuous connected container telemetry registers counts that surpass contract boundaries by over 10% for consecutive 48-hour periods.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column (1 span): Sizing Calculator tool (Interactive Tutorial task) */}
        <div className="space-y-5">
          
          <div className="bg-slate-900 border border-slate-900 rounded-xl p-5 space-y-4">
            <div className="border-b border-slate-850 pb-2 flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                <Calculator className="w-4 h-4 text-emerald-400" />
                <span>Sentinel Sizing Calculator</span>
              </span>
              <span className="text-[9px] font-mono font-bold bg-amber-950/60 border border-amber-900 text-amber-400 px-1.5 rounded animate-pulse">
                Practice SKU Task
              </span>
            </div>

            <p className="text-[11px] text-slate-400 leading-normal">
              New Account Executives must practice sizing cluster telemetry to generate valid quotes. Adjust telemetry levels below and select your product.
            </p>

            <div className="space-y-3.5 text-xs">
              {/* Product SKU */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-slate-400 uppercase">1. Product SKU Package</label>
                <select 
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 hover:border-slate-800 p-2 rounded text-xs text-slate-300 focus:outline-none"
                >
                  <option value="Enterprise Sentinel SKU">Enterprise Sentinel SKU</option>
                  <option value="DevOps Guardrails v4">DevOps Guardrails v4</option>
                  <option value="Cluster Capacity Expansion SKU">Cluster Capacity Expansion SKU</option>
                </select>
              </div>

              {/* Servers */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono text-slate-400 uppercase">2. Managed Servers</label>
                  <span className="font-mono font-bold text-emerald-400">{servers} servers</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="1000"
                  step="10"
                  value={servers}
                  onChange={(e) => setServers(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-950"
                />
              </div>

              {/* Containers */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono text-slate-400 uppercase">3. Connected Containers</label>
                  <span className="font-mono font-bold text-emerald-400">{containers} containers</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="50000"
                  step="500"
                  value={containers}
                  onChange={(e) => setContainers(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-950"
                />
              </div>

              {/* User Seats */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-mono text-slate-400 uppercase">4. Core User Seats</label>
                  <span className="font-mono font-bold text-emerald-400">{seats} seats</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="2000"
                  step="20"
                  value={seats}
                  onChange={(e) => setSeats(Number(e.target.value))}
                  className="w-full accent-emerald-500 bg-slate-950"
                />
              </div>

              <button
                onClick={calculateSentinelQuote}
                className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-sans font-bold py-2 rounded transition-all text-xs"
              >
                Calculate Estimated Contract Value (ACV)
              </button>

              {isCalculated && (
                <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-850 space-y-2 text-center animate-fadeIn">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block">Sizing Quotation Generated</span>
                  <span className="text-xl font-black text-emerald-400 block">
                    ${((servers * 2000) + (Math.ceil(containers / 100) * 1200) + (seats * 120)).toLocaleString()} / Year
                  </span>
                  <div className="text-[10px] text-slate-400 border-t border-slate-900 pt-2 leading-normal">
                    Quoted item holds **{servers} servers** mapping to **{selectedProduct}** configuration benchmarks.
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
