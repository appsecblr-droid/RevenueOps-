import React, { useState, useEffect } from 'react';
import { useROC } from '../context/ROCContext';
import { 
  Bot, 
  HelpCircle, 
  ChevronRight, 
  CheckCircle, 
  X, 
  Sparkles, 
  Play, 
  Info, 
  Bookmark, 
  Award, 
  ArrowRight,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
  MessageSquare,
  AlertCircle,
  FileText
} from 'lucide-react';

/* =========================================================================
   1. GLOBAL "?" CONTEXTUAL HELP COMPONENT & DIALOG
   ========================================================================= */
interface ContextualHelpProps {
  widgetId: string;
  title: string;
  business: string;
  technical: string;
  commercial: string;
  scenario: string;
  playbook: string;
}

export const ContextualHelp: React.FC<ContextualHelpProps> = ({ 
  widgetId, title, business, technical, commercial, scenario, playbook 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const { addOnboardingPoints } = useROC();

  const handleOpen = () => {
    setIsOpen(true);
    addOnboardingPoints(10, `Inquired: ${title} Info`);
  };

  return (
    <>
      <button 
        onClick={handleOpen}
        id={`help-btn-${widgetId}`}
        className="text-slate-500 hover:text-emerald-400 p-1 rounded-full transition-colors focus:outline-none"
        title={`View contextual explanation for ${title}`}
      >
        <HelpCircle className="w-3.5 h-3.5" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col">
            
            <div className="px-5 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-400">
                <HelpCircle className="w-4.5 h-4.5" />
                <span className="font-sans font-bold text-xs uppercase tracking-wider">Contextual Signal Blueprint</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-200">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto max-h-[60vh] text-xs">
              <div>
                <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">SIGNAL CODENAME</span>
                <h3 className="text-sm font-bold text-slate-200">{title}</h3>
              </div>

              {/* Business explanation */}
              <div className="space-y-1">
                <span className="block text-[10px] font-mono text-emerald-400 uppercase font-semibold">💼 Business Significance (What am I looking at?)</span>
                <p className="text-slate-300 leading-relaxed bg-slate-950/40 p-2.5 rounded border border-slate-850">
                  {business}
                </p>
              </div>

              {/* Technical explanation */}
              <div className="space-y-1">
                <span className="block text-[10px] font-mono text-cyan-400 uppercase font-semibold">⚙️ Technical Sizing (Why does it matter?)</span>
                <p className="text-slate-300 leading-relaxed bg-slate-950/40 p-2.5 rounded border border-slate-850">
                  {technical}
                </p>
              </div>

              {/* Commercial rules */}
              <div className="space-y-1">
                <span className="block text-[10px] font-mono text-amber-400 uppercase font-semibold">🪙 Commercial SKU Pricing (What should I do next?)</span>
                <p className="text-slate-300 leading-relaxed bg-slate-950/40 p-2.5 rounded border border-slate-850">
                  {commercial}
                </p>
              </div>

              {/* Sample Customer Scenario */}
              <div className="space-y-1">
                <span className="block text-[10px] font-mono text-purple-400 uppercase font-semibold">🎭 Real-world Customer Success Scenario</span>
                <p className="text-slate-300 leading-relaxed italic bg-purple-950/10 p-2.5 rounded border border-purple-900/30">
                  "{scenario}"
                </p>
              </div>

              {/* Suggested Playbook */}
              <div className="flex justify-between items-center pt-2.5 border-t border-slate-850 text-[10px] font-mono text-slate-500">
                <span>Playbook Ref: {playbook}</span>
                <span className="text-emerald-400 font-bold bg-emerald-950/40 px-1.5 py-0.5 rounded border border-emerald-900/30 uppercase">
                  Verified GTM
                </span>
              </div>
            </div>

            <div className="bg-slate-950 px-5 py-3 border-t border-slate-800 text-right">
              <button 
                onClick={() => setIsOpen(false)}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-sans font-bold text-xs px-4 py-1.5 rounded transition-all"
              >
                Close & Proceed
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};


/* =========================================================================
   2. COLLAPSIBLE PAGE-LEVEL HELP DRAWER
   ========================================================================= */
export const PageHelpDrawer: React.FC = () => {
  const { activeTab, helpDrawerOpen, setHelpDrawerOpen, addOnboardingPoints } = useROC();

  useEffect(() => {
    if (helpDrawerOpen) {
      addOnboardingPoints(15, `Inquired: ${activeTab} Drawer Help`);
    }
  }, [helpDrawerOpen, activeTab]);

  if (!helpDrawerOpen) return null;

  // Generate dynamic, context-specific drawer advice based on tab
  const getPageHelpContent = () => {
    switch (activeTab) {
      case 'Dashboard':
        return {
          overview: 'The Operational Command Center summarizes real-time ACV health scores, total container capacities, and immediate renewal risks.',
          whyMatters: 'It allows reps to identify multi-million dollar expansion possibilities within 10 seconds of logging in, bypassing legacy CRM dashboards.',
          whatNext: 'Inspect the "Top Revenue Opportunities" block and cross-check the signals before pushing opportunities to Salesforce.',
          pitfall: 'Do not jump straight into pitch calls without checking the customer support tickets first; unresolved scaling tickets block renewals.',
          faq: 'Q: How is the risk score computed? A: It evaluates concurrent support bursts, scaling limits, and pending expiration dates.'
        };
      case 'Customers':
        return {
          overview: 'The Customers Digital Twin tracks running Kubernetes servers, container namespace volumes, and direct product seat compliance.',
          whyMatters: 'Successful AEs look at the license consumption score. If it exceeds 100%, the customer is consuming un-billed capacity.',
          whatNext: 'Click on high-consumption customers (e.g. Zenith Logistics) to generate tailored Sentinel upsell quotes.',
          pitfall: 'Avoid discussing seat audits aggressively. Frame the expansion as "enabling capacity bursts" to preserve strong partnerships.',
          faq: 'Q: What does Hybrid architecture represent? A: Active clusters distributed across both AWS/GCP cloud environments and private server racks.'
        };
      case 'Opportunities':
        return {
          overview: 'The Opportunities view ranks generated GTM expansion leads with confidence ratios, support triggers, and automated sales pitches.',
          whyMatters: 'Aligns the SE, Renewal, and Support teams under one pitch framework so everyone understands the commercial target.',
          whatNext: 'Review the AI-generated email pitch, verify the supporting telemetry evidence, and click "Sync to CRM" to push to Salesforce.',
          pitfall: 'Never alter suggested SKUs arbitrarily. The SKUs are auto-calculated from active core server telemetry thresholds.',
          faq: 'Q: What is a "Syncing to CRM" state? A: Holds the opportunity in a secure pipeline queue waiting for Salesforce credentials authorization.'
        };
      case 'License Intelligence':
        return {
          overview: 'The License Intelligence tab charts active container capacities and core seat allocations across your customers.',
          whyMatters: 'Proves to security and infrastructure buyers that they are over-utilizing resources using actual, un-falsifiable kernel telemetry.',
          whatNext: 'Look for customers with high concurrent spikes and share the PDF telemetry charts with their engineering teams.',
          pitfall: 'Do not ignore warnings below 90% utilization. Rapid spikes mean they will hit quotas within 30 days.',
          faq: 'Q: How frequently is telemetry synchronized? A: Sourced every 10 minutes via active daemon core agents.'
        };
      case 'Support Signals':
      case 'Engineering Signals':
        return {
          overview: 'Telemetry Signal Workspace logs specific infrastructure spikes, support cases, and Kubernetes scaling metrics.',
          whyMatters: 'Support tickets regarding "Unexpected Capacity Limitations" or "Frequent Throttling" are direct commercial indicators that they need upgrades.',
          whatNext: 'Inspect active critical signals and convert them into open Opportunities immediately.',
          pitfall: 'Failing to triage unresolved critical support tickets before renewals drops renewals confidence by up to 40%.',
          faq: 'Q: What does a "Shadow Environment Detected" signal mean? A: Un-licensed Kubernetes clusters running core daemon code in secondary regions.'
        };
      default:
        return {
          overview: 'The RevenueOps Command Center combines real-time infrastructure logs with active contracts to automate GTM workflows.',
          whyMatters: 'Enables sales and engineering teams to operate in a unified hub, accelerating standard sales onboarding from 6 months down to 20 minutes.',
          whatNext: 'Use the AI Sales Mentor floating bot to ask any context questions regarding licensing or positioning.',
          pitfall: 'Do not ignore active alerts. Every unresolved alert represents potential revenue leakage or support dissatisfaction.',
          faq: 'Q: How do I request new features? A: Reach out directly to your Sales Operations and engineering teams.'
        };
    }
  };

  const content = getPageHelpContent();

  return (
    <div className="fixed top-14 right-0 bottom-0 w-80 bg-slate-900 border-l border-slate-800 shadow-2xl z-40 flex flex-col animate-slideIn">
      
      {/* Drawer Header */}
      <div className="px-4.5 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2 text-emerald-400">
          <HelpCircle className="w-4 h-4" />
          <h2 className="font-sans font-bold text-xs uppercase tracking-wider">{activeTab} Guidance</h2>
        </div>
        <button onClick={() => setHelpDrawerOpen(false)} className="text-slate-400 hover:text-slate-200">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Drawer Body */}
      <div className="flex-1 overflow-y-auto p-4.5 space-y-4.5 text-xs">
        
        {/* Question 1 */}
        <div className="space-y-1">
          <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">What am I looking at?</span>
          <p className="text-slate-300 leading-relaxed bg-slate-950/40 p-3 rounded border border-slate-850">
            {content.overview}
          </p>
        </div>

        {/* Question 2 */}
        <div className="space-y-1">
          <span className="block text-[10px] font-mono text-emerald-400 uppercase tracking-wider font-semibold">Why does it matter?</span>
          <p className="text-slate-300 leading-relaxed bg-slate-950/40 p-3 rounded border border-slate-850">
            {content.whyMatters}
          </p>
        </div>

        {/* Question 3 */}
        <div className="space-y-1">
          <span className="block text-[10px] font-mono text-cyan-400 uppercase tracking-wider font-semibold">What should I do next?</span>
          <p className="text-slate-300 leading-relaxed bg-slate-950/40 p-3 rounded border border-slate-850">
            {content.whatNext}
          </p>
        </div>

        {/* Pitfalls */}
        <div className="space-y-1">
          <span className="block text-[10px] font-mono text-rose-400 uppercase tracking-wider font-semibold">⚠️ Common Mistakes to Avoid</span>
          <p className="text-slate-300 leading-relaxed bg-rose-950/10 p-3 rounded border border-rose-900/30">
            {content.pitfall}
          </p>
        </div>

        {/* FAQs */}
        <div className="space-y-1">
          <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">Related FAQ</span>
          <div className="bg-slate-950/30 p-3 rounded border border-slate-850 text-slate-400 text-[11px] leading-relaxed">
            {content.faq}
          </div>
        </div>

      </div>

      {/* Drawer footer link */}
      <div className="p-4 bg-slate-950 border-t border-slate-850 space-y-2">
        <span className="block text-[9px] font-mono text-slate-500 uppercase">Interactive playbooks</span>
        <button 
          onClick={() => setHelpDrawerOpen(false)}
          className="w-full bg-slate-850 hover:bg-slate-800 border border-slate-750 text-slate-200 text-xs py-2 rounded flex items-center justify-center gap-1 transition-all"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Go to Embedded Knowledge Hub</span>
        </button>
      </div>

    </div>
  );
};


/* =========================================================================
   3. FLOATING AI SALES MENTOR SLIDE-OUT PANEL
   ========================================================================= */
export const AISalesMentor: React.FC = () => {
  const { onboarding, mentorOpen, setMentorOpen, addOnboardingPoints } = useROC();
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string }>>([
    { 
      sender: 'bot', 
      text: `Hello! I am your experienced sales mentor. Since you are configured as an **${onboarding.role}** focusing on **${onboarding.region}**, I will help guide your pitch meetings. What can I explain today?` 
    }
  ]);

  const presetQuestions = [
    { text: 'Explain license over-utilization.', q: 'What is license over-utilization compliance and how should an AE frame the discussion?' },
    { text: 'How do I pitch Enterprise Sentinel SKU?', q: 'What are the main value drivers and commercial targets for Enterprise Sentinel SKU?' },
    { text: 'How do Support & Engineering signals relate?', q: 'Explain how support tickets and cluster container spikes correlate to upsell opportunities.' },
    { text: 'How do successful AEs use this center?', q: 'What is the standard workflow to research customers and push opportunities to Salesforce?' }
  ];

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg = { sender: 'user' as const, text: textToSend };
    setMessages(prev => [...prev, userMsg]);
    setQuery('');

    // Generate smart response based on role and questions
    let reply = '';
    const qLower = textToSend.toLowerCase();

    if (qLower.includes('over-utilization') || qLower.includes('compliance') || qLower.includes('unlicensed')) {
      reply = `As an **${onboarding.role}**, framing is everything. 

1. **The Telemetry Fact**: Customer's active connected servers hold more container namespaces than the Seat Quota permitted in their contract.
2. **The AE Pitch**: Frame this as "organic, high-throughput business scale". Ask: *"We saw a massive 30% container cluster burst on Zenith Logistics this month. Congrats on the volume! Let's get you aligned on a Shield License upgrade so your team can scale without throttling thresholds."*
3. **Common Pitfall**: Do not use the word "Audit" or "Breach" on initial calls. It immediately alerts customer legal teams. Keep it technical and partnership-centric.`;
    } else if (qLower.includes('sentinel') || qLower.includes('sku') || qLower.includes('position')) {
      reply = `**Enterprise Sentinel SKU** is our highest tier. 
* **Target Audience**: Chief Security Officer (CSO) or Infrastructure Directors.
* **Core Value**: Enforces kernel-level static security and zero-trust container orchestration limits.
* **Commercial Pitch**: Saves $140k in server overhead by auto-purging idle directories while keeping clusters SOC 2 compliant.
* **Sales Engineer Task**: Always pull customer container CPU telemetry from ROC before calls to show exact sizing maps.`;
    } else if (qLower.includes('support') || qLower.includes('signal') || qLower.includes('ticket')) {
      reply = `Support and Engineering signals represent customer friction points that translate directly to commercial value.
* **Example**: Zenith Logistics submitted 3 tickets regarding capacity throttling limits.
* **Opportunity**: They are hitting our default container boundaries. This is not an irritation—it is a buying signal.
* **Your Play**: Align with their assigned Customer Success Manager (CSM), resolve the support ticket by offering a temporary trial, and schedule a pricing upsell review call within 48 hours.`;
    } else if (qLower.includes('workflow') || qLower.includes('use this') || qLower.includes('how to use')) {
      reply = `Here is the standard, high-performance daily GTM workflow:
1. **Triage Alerts**: Scan the **Dashboard** for any customer showing container consumption **>100%**.
2. **Review Tickets**: Click **Support Signals** to verify there are no active SLA escalations.
3. **Convert to Opportunity**: In **Customers** view, click "Convert Signal" to create an upsell proposal.
4. **Salesforce Sync**: Push the opportunity directly to Salesforce CRM within **CRM Integration**.`;
    } else {
      reply = `Interesting query! Because you are operating as an **${onboarding.role}** with **${onboarding.salesExperience}** experience, I recommend reviewing our **Embedded Knowledge Hub** playbooks. 

For sizing questions, use our built-in **Sizing Calculator** to calibrate servers, containers, and user seat quotas dynamically.

Would you like me to draft an introductory meeting email for your active APAC accounts?`;
    }

    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'bot' as const, text: reply }]);
      addOnboardingPoints(15, 'Consulted AI Mentor');
    }, 600);
  };

  return (
    <>
      {/* Floating trigger button */}
      <button
        onClick={() => setMentorOpen(!mentorOpen)}
        className="fixed bottom-6 right-6 bg-gradient-to-tr from-emerald-500 to-cyan-500 text-slate-950 px-4 py-2.5 rounded-full font-bold text-xs font-sans shadow-lg flex items-center gap-2 z-40 hover:scale-105 active:scale-95 transition-all"
        id="ask-mentor-floating-btn"
      >
        <Bot className="w-4 h-4 text-slate-950 animate-pulse" />
        <span>Ask AI Mentor 🎓</span>
      </button>

      {mentorOpen && (
        <div className="fixed bottom-20 right-6 w-96 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-40 flex flex-col h-[520px] animate-slideIn" id="ai-mentor-panel">
          
          {/* Panel Header */}
          <div className="px-4 py-3 bg-slate-950 border-b border-slate-800 rounded-t-xl flex items-center justify-between">
            <div className="flex items-center gap-2 text-cyan-400">
              <Bot className="w-4.5 h-4.5" />
              <div>
                <span className="block text-[10px] font-mono text-slate-500 uppercase leading-none mb-0.5">Experienced Rep Mentor</span>
                <span className="text-xs font-bold text-slate-200">Personalized Sales Coach</span>
              </div>
            </div>
            <button onClick={() => setMentorOpen(false)} className="text-slate-400 hover:text-slate-200">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs scrollbar-thin scrollbar-thumb-slate-800">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex gap-2.5 items-start ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center font-bold text-[10px] ${
                  msg.sender === 'bot' 
                    ? 'bg-gradient-to-r from-emerald-500/25 to-cyan-500/25 border border-emerald-500/30 text-emerald-400' 
                    : 'bg-slate-800 border border-slate-700 text-slate-300'
                }`}>
                  {msg.sender === 'bot' ? 'M' : 'ME'}
                </div>
                
                <div className={`p-3 rounded-lg border max-w-[80%] whitespace-pre-line leading-relaxed ${
                  msg.sender === 'bot'
                    ? 'bg-slate-950/40 border-slate-850 text-slate-300'
                    : 'bg-emerald-500/10 border-emerald-500/20 text-slate-200'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Preset Questions Slider */}
          <div className="p-3 bg-slate-950 border-t border-slate-850/60 space-y-1">
            <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block">Suggested Questions:</span>
            <div className="flex gap-2 overflow-x-auto py-1 scrollbar-none scroll-smooth">
              {presetQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q.q)}
                  className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-[10px] text-slate-400 px-2.5 py-1 rounded-full whitespace-nowrap shrink-0 transition-all"
                >
                  {q.text}
                </button>
              ))}
            </div>
          </div>

          {/* Input text form */}
          <div className="p-3.5 bg-slate-950 border-t border-slate-800 rounded-b-xl flex gap-2">
            <input
              type="text"
              placeholder="Ask anything about sizing, competitive battle cards, pricing rules..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend(query);
              }}
              className="flex-1 bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 placeholder-slate-600"
            />
            <button
              onClick={() => handleSend(query)}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-3 py-1.5 rounded text-xs transition-all"
            >
              Ask
            </button>
          </div>

        </div>
      )}
    </>
  );
};


/* =========================================================================
   4. INTERACTIVE STEP-BY-STEP GUIDED TOUR OVERLAY
   ========================================================================= */
export const GuidedWalkthrough: React.FC = () => {
  const { isTourActive, setIsTourActive, currentTourStep, setCurrentTourStep, activeTab, addOnboardingPoints } = useROC();

  // Custom step lists for each active page
  const getTourSteps = () => {
    switch (activeTab) {
      case 'Dashboard':
        return [
          {
            title: 'Welcome to the ROC Dashboard!',
            desc: 'The RevenueOps Command Center integrates running cluster telemetry with contract seat limits.',
            aeUse: 'Inspect this main stage first to identify critical leakage across all accounts.',
            mistake: 'Avoid ignoring Warning Severity marks. Early warnings avoid renewal-stage escalations.',
            example: 'Zenith Logistics spiked in container volume, pushing its health score down to 55.'
          },
          {
            title: 'Top Revenue Leakage KPIs',
            desc: 'The core metrics at the top monitor Total ACV, Expansion Pipe, and overall quotas.',
            aeUse: 'Review "Upsell Pipeline" daily to coordinate with assigned Sales Engineers (SEs).',
            mistake: 'Never assume quotas are flat. License over-utilization allows pitching higher tier Sentinel SKUs.',
            example: 'Reps who pitch expansion immediately upon telemetry warnings close deals 12 days faster.'
          },
          {
            title: 'Real-time System Alerts',
            desc: 'This feed logs active infrastructure surges directly from the customer clusters.',
            aeUse: 'Click "Convert Alert" to generate a qualified lead directly inside the ROC.',
            mistake: 'Dismissing warnings without confirming container usage stability with customer managers.',
            example: 'Elena converted a shadow environment alert on Zenith Logistics into a $1.2M upsell lead.'
          }
        ];
      case 'Customers':
        return [
          {
            title: 'Customers Digital Twin Roster',
            desc: 'Tracks running servers, connected core seats, and active versions.',
            aeUse: 'Identify customers with over-utilization scores (e.g. >105%). This indicates immediate upsell potential.',
            mistake: 'Do not pitch auditing compliance aggressively. Frame expansions as partnership capabilities.',
            example: 'Zenith Logistics utilization sits at 115%, representing $240k un-billed.'
          },
          {
            title: 'Customer Infrastructure Details',
            desc: 'Inspecting servers, active clusters, and health scoring metrics.',
            aeUse: 'Before client meetings, check the "Installed Version" to make sure they are on the v4 release.',
            mistake: 'Failing to note that a hybrid deployment requires the special "Sovereign cloud-pack SKU".',
            example: 'Titanium group operates hybrid racks, requiring compliance Shield packages.'
          }
        ];
      case 'Opportunities':
        return [
          {
            title: 'AI-Generated Opportunity Ranks',
            desc: 'Shows high confidence leads generated from raw cluster telemetry logs.',
            aeUse: 'Coordinate with customer success (CSM) to prepare the executive pitch slides.',
            mistake: 'Failing to attach the supporting evidence list to proposals during RFPs.',
            example: 'Zenith Logistics $1.2M Container Expansion lead has a high 85% confidence score.'
          },
          {
            title: 'Salesforce CRM Integration Sync',
            desc: 'Synchronizes your opportunity data straight to active Salesforce pipelines.',
            aeUse: 'Click "Sync to CRM" to automate administrative work and avoid manual copy-pasting.',
            mistake: 'Never sync an opportunity without verifying customer ACV boundaries first.',
            example: 'Successfully pushed leads avoid queue friction for pricing approval desks.'
          }
        ];
      default:
        return [
          {
            title: 'Universal ROC View Guidance',
            desc: 'Every tab in ROC provides custom, context-aligned business metrics.',
            aeUse: 'Click the "?" contextual help buttons inside individual widgets for deep commercial guidelines.',
            mistake: 'Navigating views without consulting the Page Help Drawer collapsible sidebar.',
            example: 'New reps utilize our help drawer to master cybersecurity concepts within 15 minutes.'
          }
        ];
    }
  };

  const steps = getTourSteps();
  const currentStep = steps[currentTourStep] || steps[0];

  const handleNext = () => {
    if (currentTourStep < steps.length - 1) {
      setCurrentTourStep(currentTourStep + 1);
    } else {
      setIsTourActive(false);
      setCurrentTourStep(0);
      addOnboardingPoints(40, `Finished ${activeTab} Tour Walkthrough`);
    }
  };

  const handleBack = () => {
    if (currentTourStep > 0) {
      setCurrentTourStep(currentTourStep - 1);
    }
  };

  if (!isTourActive || !currentStep) return null;

  return (
    <div className="fixed bottom-6 left-6 w-[420px] bg-slate-900 border border-slate-800 rounded-xl shadow-2xl z-50 overflow-hidden flex flex-col animate-slideIn">
      
      {/* Tour Header */}
      <div className="px-4.5 py-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2 text-emerald-400">
          <Award className="w-4 h-4 animate-pulse" />
          <span className="font-sans font-bold text-[11px] uppercase tracking-wider">Guided Walkthrough 🎓 ({activeTab})</span>
        </div>
        <button onClick={() => setIsTourActive(false)} className="text-slate-400 hover:text-slate-200">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Tour Step Content */}
      <div className="p-5 space-y-3.5 text-xs max-h-[350px] overflow-y-auto">
        
        <div>
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block mb-0.5">STEP {currentTourStep + 1} OF {steps.length}</span>
          <h3 className="text-sm font-bold text-slate-200 leading-snug">{currentStep.title}</h3>
        </div>

        <p className="text-slate-300 leading-relaxed bg-slate-950/40 p-2.5 rounded border border-slate-850">
          {currentStep.desc}
        </p>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="space-y-1">
            <span className="block text-[10px] font-mono text-emerald-400 uppercase font-semibold">How AEs use it:</span>
            <p className="text-slate-400 text-[11px] leading-normal">{currentStep.aeUse}</p>
          </div>
          <div className="space-y-1">
            <span className="block text-[10px] font-mono text-rose-400 uppercase font-semibold">Common mistake:</span>
            <p className="text-slate-400 text-[11px] leading-normal">{currentStep.mistake}</p>
          </div>
        </div>

        <div className="bg-purple-950/15 border border-purple-900/30 p-2.5 rounded text-[11px] text-slate-300 italic">
          "Example: {currentStep.example}"
        </div>

      </div>

      {/* Controls Footer */}
      <div className="bg-slate-950 px-4.5 py-3.5 border-t border-slate-800 flex items-center justify-between">
        <button
          onClick={handleBack}
          disabled={currentTourStep === 0}
          className={`text-[11px] font-sans font-medium flex items-center gap-1 transition-all ${
            currentTourStep === 0 ? 'text-slate-600 cursor-not-allowed' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <button
          onClick={handleNext}
          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-sans font-bold px-4 py-1.5 rounded transition-all flex items-center gap-1.5"
        >
          <span>{currentTourStep === steps.length - 1 ? 'Finish & Claim XP 🏆' : 'Next Step'}</span>
          <ChevronRightIcon className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
};


/* =========================================================================
   5. SALES COACH CLIPBOARD (PROACTIVE COACHING ALERTS BANNER)
   ========================================================================= */
export const SalesCoachBanner: React.FC = () => {
  const { onboarding, activeTab, setActiveTab, addOnboardingPoints } = useROC();
  const [showCoach, setShowCoach] = useState(true);

  if (!showCoach || onboarding.isFirstLogin) return null;

  // Dynamically compute customized advice based on tab
  const getCoachAdvice = () => {
    switch (activeTab) {
      case 'Dashboard':
        return {
          title: 'Surge Sizing Signal Detected',
          text: 'Zenith Logistics registered a **+15% container surge** over capacity contract limits. Consider pitching Titan Orchestrator SKU upgrade.',
          tabTarget: 'Customers',
          points: 25
        };
      case 'Customers':
        return {
          title: 'Upcoming Renewal Alert Pipeline',
          text: 'Three accounts under your AMER segment have renewals within 90 days. Check the active License Intelligence logs.',
          tabTarget: 'Renewals',
          points: 20
        };
      case 'Opportunities':
        return {
          title: 'Un-synced Salesforce Opportunities',
          text: 'You have **1 open telemetry expansion opportunity** drafted in ROC. Pushing this to CRM unlocks executive approval desks.',
          tabTarget: 'CRM Integration',
          points: 25
        };
      default:
        return {
          title: 'Sizing Knowledge Gap',
          text: 'You haven’t completed the Sentinel SKU Pricing Calculator yet. Practice generated ACV values to increase GTM readiness.',
          tabTarget: 'Onboarding Hub',
          points: 30
        };
    }
  };

  const coach = getCoachAdvice();

  const handleAction = () => {
    setActiveTab(coach.tabTarget);
    addOnboardingPoints(coach.points, `Followed Coach: ${coach.title}`);
  };

  return (
    <div className="bg-gradient-to-r from-emerald-950/30 via-cyan-950/20 to-slate-950 border border-emerald-900/40 rounded-xl p-4 flex gap-3.5 items-start justify-between relative overflow-hidden mb-6 animate-fadeIn">
      {/* Decorative pulse glow */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-500 to-cyan-500" />
      
      <div className="flex gap-3 items-start text-xs">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
          <Bot className="w-4.5 h-4.5 text-emerald-400 animate-pulse" />
        </div>
        <div>
          <span className="font-mono text-[9px] text-emerald-400 font-bold uppercase tracking-wider block mb-0.5">PROACTIVE SALES COACH MODE</span>
          <span className="font-bold text-slate-200">{coach.title}</span>
          <p className="text-slate-400 mt-0.5 leading-relaxed text-[11px]">{coach.text}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          onClick={handleAction}
          className="bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-750 text-slate-200 text-[11px] font-medium font-sans px-3.5 py-1.5 rounded transition-all flex items-center gap-1 h-full"
        >
          <span>Take Action</span>
          <ArrowRight className="w-3.5 h-3.5 text-emerald-400" />
        </button>
        <button onClick={() => setShowCoach(false)} className="text-slate-500 hover:text-slate-300 p-1.5 rounded">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};


/* =========================================================================
   6. INTERACTIVE TUTORIAL PRACTICE WIDGET
   ========================================================================= */
export const PracticeTutorialsWidget: React.FC = () => {
  const { onboarding, setOnboarding, activeTab, setActiveTab, addOnboardingPoints, addNotification } = useROC();

  // Create Opportunity Practice Task
  const handlePracticeCreateOpp = () => {
    if (activeTab !== 'Customers') {
      setActiveTab('Customers');
      addNotification('Tutorial: Go to Customers view and inspect Zenith Logistics details.');
      return;
    }
    
    // Simulate completing
    if (!onboarding.completedTutorials.includes('create-opp')) {
      setOnboarding({
        completedTutorials: [...onboarding.completedTutorials, 'create-opp']
      });
      addOnboardingPoints(40, 'First Opportunity Synced');
      addNotification('Tutorial Accomplished: qualified telemetry and logged first opportunity.');
    }
  };

  // Review Alert Practice Task
  const handlePracticeReviewAlert = () => {
    if (activeTab !== 'Support Signals') {
      setActiveTab('Support Signals');
      addNotification('Tutorial: Open Signals Workspace. Inspect the Zenith alert logs.');
      return;
    }

    if (!onboarding.completedTutorials.includes('review-alert')) {
      setOnboarding({
        completedTutorials: [...onboarding.completedTutorials, 'review-alert']
      });
      addOnboardingPoints(30, 'Telemetry Triage Complete');
      addNotification('Tutorial Accomplished: triaged critical Concurrent Usage Burst alert.');
    }
  };

  return (
    <div className="bg-slate-900/40 border border-slate-900 rounded-xl p-5 space-y-4">
      <div className="border-b border-slate-800 pb-2.5 flex items-center justify-between">
        <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Award className="w-4 h-4 text-emerald-400" />
          <span>Onboarding Training Milestones</span>
        </h3>
        <span className="text-[10px] text-slate-500">Sandbox Tasks</span>
      </div>

      <div className="space-y-3">
        {/* Create Opp Task */}
        <div className="p-3 bg-slate-950 rounded-lg border border-slate-850 flex justify-between items-center text-xs">
          <div className="space-y-0.5">
            <span className="block font-semibold text-slate-200">1. Create & Sync Opportunity</span>
            <span className="block text-[10px] text-slate-400">Qualify Zenith Logistics telemetry logs</span>
          </div>
          {onboarding.completedTutorials.includes('create-opp') ? (
            <div className="flex items-center gap-1 text-emerald-400 font-bold">
              <CheckCircle className="w-4 h-4 stroke-[2.5]" />
              <span>Done</span>
            </div>
          ) : (
            <button
              onClick={handlePracticeCreateOpp}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-sans font-bold text-[11px] px-3 py-1 rounded transition-all"
            >
              Start Task
            </button>
          )}
        </div>

        {/* Review Alert Task */}
        <div className="p-3 bg-slate-950 rounded-lg border border-slate-850 flex justify-between items-center text-xs">
          <div className="space-y-0.5">
            <span className="block font-semibold text-slate-200">2. Triage Connected Usage Burst</span>
            <span className="block text-[10px] text-slate-400">Review critical cluster surges in Signals tab</span>
          </div>
          {onboarding.completedTutorials.includes('review-alert') ? (
            <div className="flex items-center gap-1 text-emerald-400 font-bold">
              <CheckCircle className="w-4 h-4 stroke-[2.5]" />
              <span>Done</span>
            </div>
          ) : (
            <button
              onClick={handlePracticeReviewAlert}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-sans font-bold text-[11px] px-3 py-1 rounded transition-all"
            >
              Start Task
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
