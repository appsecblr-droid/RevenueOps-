import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Customer, 
  Opportunity, 
  Alert, 
  SupportTicket, 
  EngineeringTelemetry, 
  LeaderboardEntry,
  OnboardingState
} from '../types';
import { generateAllData } from '../data/mockData';

const PRODUCTS = [
  'Enterprise Sentinel SKU',
  'DevOps Guardrails v4',
  'Shield License Plus',
  'Cluster Capacity Expansion SKU',
  'Global Sovereign cloud-pack'
];

interface ROCContextType {
  customers: Customer[];
  opportunities: Opportunity[];
  alerts: Alert[];
  supportTickets: SupportTicket[];
  engineeringTelemetry: EngineeringTelemetry[];
  leaderboard: LeaderboardEntry[];
  revenueLeakageStats: {
    potentialExpansion: number;
    unlicensedUsage: number;
    dormantLicenses: number;
    shadowDeployments: number;
    delayedPurchases: number;
    partnerLeakage: number;
    underlicensedAccounts: number;
  };
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedCustomerId: string | null;
  setSelectedCustomerId: (id: string | null) => void;
  
  // Stats and KPIs
  totalRevenue: number;
  expansionRevenue: number;
  upsellPipeline: number;
  quotaAttainment: number;
  averageCloseTime: number;
  revenueLeakageTotal: number;
  
  // Real-time notifications / streaming indicators
  activeAlertsCount: number;
  notifications: string[];
  addNotification: (message: string) => void;
  
  // Actions
  addSupportTicket: (ticket: {
    customerId: string;
    subject: string;
    category: SupportTicket['category'];
    priority: SupportTicket['priority'];
    details: string;
    submittedBy: string;
  }) => void;
  
  addEngineeringTelemetry: (telemetry: {
    customerId: string;
    category: EngineeringTelemetry['category'];
    metricName: string;
    value: string;
    description: string;
  }) => void;

  dismissAlert: (id: string) => void;
  convertAlertToOpportunity: (id: string) => void;
  syncOpportunityToCRM: (id: string) => void;
  updateOpportunityStatus: (id: string, status: Opportunity['status']) => void;
  runCopilotQuery: (prompt: string) => string;

  // Onboarding and Learning states
  onboarding: OnboardingState;
  setOnboarding: (state: Partial<OnboardingState>) => void;
  isTourActive: boolean;
  setIsTourActive: (active: boolean) => void;
  currentTourStep: number;
  setCurrentTourStep: (step: number) => void;
  helpDrawerOpen: boolean;
  setHelpDrawerOpen: (open: boolean) => void;
  mentorOpen: boolean;
  setMentorOpen: (open: boolean) => void;
  resetOnboarding: () => void;
  addOnboardingPoints: (points: number, achievement?: string) => void;
}

const ROCContext = createContext<ROCContextType | undefined>(undefined);

export const ROCProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState(() => generateAllData());
  const [activeTab, setActiveTabState] = useState('Dashboard');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<string[]>([
    'ROC Platform Initialized: 20,000 telemetry streams synchronized.',
    'System Alert: CoreCI Agent threshold exceeded for Zenith Logistics.',
    'Copilot analysis complete: Identified $14.8M in revenue leakage.'
  ]);

  // Onboarding state variables
  const [onboarding, setOnboardingState] = useState<OnboardingState>(() => {
    const saved = localStorage.getItem('roc_onboarding');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return {
      isFirstLogin: true,
      role: 'Account Executive',
      region: 'AMER',
      businessUnit: 'Cybersecurity',
      productFocus: 'Enterprise Sentinel SKU',
      industryFocus: 'Finance',
      salesExperience: '2-5 years',
      crmExperience: 'Intermediate',
      cybersecExperience: 'Beginner',
      enterpriseExperience: 'Intermediate',
      learningStyle: 'Interactive (teach-by-doing)',
      currentDayIndex: 1, // Day 1
      completedTutorials: [],
      completedLessons: [],
      savedPlaybooks: [],
      achievements: [],
      onboardingScore: 0
    };
  });

  const [isTourActive, setIsTourActive] = useState(false);
  const [currentTourStep, setCurrentTourStep] = useState(0);
  const [helpDrawerOpen, setHelpDrawerOpen] = useState(false);
  const [mentorOpen, setMentorOpen] = useState(false);

  // Sync onboarding state with localStorage
  useEffect(() => {
    localStorage.setItem('roc_onboarding', JSON.stringify(onboarding));
  }, [onboarding]);

  const setOnboarding = (newState: Partial<OnboardingState>) => {
    setOnboardingState(prev => ({
      ...prev,
      ...newState
    }));
  };

  const resetOnboarding = () => {
    const defaultState: OnboardingState = {
      isFirstLogin: true,
      role: 'Account Executive',
      region: 'AMER',
      businessUnit: 'Cybersecurity',
      productFocus: 'Enterprise Sentinel SKU',
      industryFocus: 'Finance',
      salesExperience: '2-5 years',
      crmExperience: 'Intermediate',
      cybersecExperience: 'Beginner',
      enterpriseExperience: 'Intermediate',
      learningStyle: 'Interactive (teach-by-doing)',
      currentDayIndex: 1,
      completedTutorials: [],
      completedLessons: [],
      savedPlaybooks: [],
      achievements: [],
      onboardingScore: 0
    };
    setOnboardingState(defaultState);
    setIsTourActive(false);
    setCurrentTourStep(0);
    setHelpDrawerOpen(false);
    setMentorOpen(false);
    addNotification('Onboarding state reset successfully.');
  };

  const addOnboardingPoints = (points: number, achievement?: string) => {
    setOnboardingState(prev => {
      const alreadyHas = achievement ? prev.achievements.includes(achievement) : false;
      const newScore = prev.onboardingScore + (alreadyHas ? 0 : points);
      const newAchievements = (achievement && !alreadyHas) 
        ? [...prev.achievements, achievement] 
        : prev.achievements;
      
      if (achievement && !alreadyHas) {
        // Post notification
        setTimeout(() => {
          addNotification(`🎉 Achievement: "${achievement}" unlocked! (+${points} XP)`);
        }, 100);
      }
      
      return {
        ...prev,
        onboardingScore: newScore,
        achievements: newAchievements
      };
    });
  };

  // Wrap setActiveTab to clear customer selection when changing screens (except Digital Twin itself)
  const setActiveTab = (tab: string) => {
    setActiveTabState(tab);
    if (tab !== 'Customers') {
      setSelectedCustomerId(null);
    }
  };

  const addNotification = (msg: string) => {
    setNotifications(prev => [msg, ...prev.slice(0, 19)]);
  };

  // State calculations
  const totalRevenue = data.customers.reduce((sum, c) => sum + c.annualContractValue, 0) + 124500000; // adding baseline to hit high enterprise
  const expansionRevenue = data.opportunities
    .filter(o => o.id.startsWith('OPP-EXP') && o.status === 'Closed Won')
    .reduce((sum, o) => sum + o.estimatedRevenue, 0) + 28400000;
  
  const upsellPipeline = data.opportunities
    .filter(o => o.status === 'Open' || o.status === 'In Progress')
    .reduce((sum, o) => sum + o.estimatedRevenue, 0);

  const activeAlertsCount = data.alerts.filter(a => a.status === 'Active').length;
  
  const revenueLeakageTotal = (Object.values(data.revenueLeakageStats) as number[]).reduce((sum, val) => {
    return val > 100 ? sum + val : sum;
  }, 0);

  // Actions implementation
  const addSupportTicket = (ticket: {
    customerId: string;
    subject: string;
    category: SupportTicket['category'];
    priority: SupportTicket['priority'];
    details: string;
    submittedBy: string;
  }) => {
    const customer = data.customers.find(c => c.id === ticket.customerId);
    if (!customer) return;

    const newTicket: SupportTicket = {
      id: `TKT-${1500 + data.supportTickets.length + 1}`,
      customerId: ticket.customerId,
      customerName: customer.name,
      subject: ticket.subject,
      category: ticket.category,
      status: 'Open',
      priority: ticket.priority,
      date: new Date().toISOString().split('T')[0],
      details: ticket.details,
      submittedBy: ticket.submittedBy
    };

    // Dynamically adjust customer risk score upwards due to support signal
    const updatedCustomers = data.customers.map(c => {
      if (c.id === customer.id) {
        const riskIncrease = ticket.priority === 'High' ? 15 : 8;
        const newRisk = Math.min(100, c.riskScore + riskIncrease);
        const newHealth = Math.max(0, c.healthScore - Math.floor(riskIncrease / 2));
        return {
          ...c,
          riskScore: newRisk,
          healthScore: newHealth,
          supportHistoryCount: c.supportHistoryCount + 1
        };
      }
      return c;
    });

    // Create an alert corresponding to this support pattern
    const newAlert: Alert = {
      id: `ALRT-${5000 + data.alerts.length + 1}`,
      customerId: customer.id,
      customerName: customer.name,
      type: 'Support Case Pattern',
      description: `New ${ticket.priority} Priority support case on '${ticket.category}': ${ticket.subject}`,
      severity: ticket.priority === 'High' ? 'Critical' : 'Warning',
      timestamp: new Date().toISOString(),
      triggerValue: ticket.category,
      status: 'Active'
    };

    setData(prev => ({
      ...prev,
      supportTickets: [newTicket, ...prev.supportTickets],
      customers: updatedCustomers,
      alerts: [newAlert, ...prev.alerts]
    }));

    addNotification(`Support signal registered: ${customer.name} raised high risk ticket.`);
  };

  const addEngineeringTelemetry = (telemetry: {
    customerId: string;
    category: EngineeringTelemetry['category'];
    metricName: string;
    value: string;
    description: string;
  }) => {
    const customer = data.customers.find(c => c.id === telemetry.customerId);
    if (!customer) return;

    const newTelemetry: EngineeringTelemetry = {
      id: `ENG-${800 + data.engineeringTelemetry.length + 1}`,
      customerId: telemetry.customerId,
      customerName: customer.name,
      category: telemetry.category,
      metricName: telemetry.metricName,
      value: telemetry.value,
      timestamp: new Date().toISOString(),
      description: telemetry.description
    };

    // Check if telemetry indicates rapid scaling (e.g. containers, nodes count), which triggers automated expansion score
    const updatedCustomers = data.customers.map(c => {
      if (c.id === customer.id) {
        let expansionIncrease = 10;
        let healthIncrease = 2;
        if (telemetry.category === 'Infrastructure' && (telemetry.metricName.toLowerCase().includes('container') || telemetry.metricName.toLowerCase().includes('node'))) {
          expansionIncrease = 22;
        }
        return {
          ...c,
          expansionScore: Math.min(100, c.expansionScore + expansionIncrease),
          healthScore: Math.min(100, c.healthScore + healthIncrease),
          engineeringActivityCount: c.engineeringActivityCount + 1,
          infrastructure: {
            ...c.infrastructure,
            containers: c.infrastructure.containers + (telemetry.metricName.toLowerCase().includes('container') ? 150 : 0),
            servers: c.infrastructure.servers + (telemetry.metricName.toLowerCase().includes('server') ? 5 : 0),
            clusters: c.infrastructure.clusters + (telemetry.metricName.toLowerCase().includes('cluster') ? 1 : 0),
          }
        };
      }
      return c;
    });

    // Automatically trigger alert and an Opportunity for expansion if container growth is major
    let newAlert: Alert | null = null;
    let newOpportunity: Opportunity | null = null;

    if (telemetry.metricName.toLowerCase().includes('container') || telemetry.metricName.toLowerCase().includes('cluster')) {
      newAlert = {
        id: `ALRT-${5000 + data.alerts.length + 1}`,
        customerId: customer.id,
        customerName: customer.name,
        type: 'Kubernetes Cluster Expansion',
        description: `Telemetry surge observed. ${telemetry.metricName} registered rapid expansion: ${telemetry.value}`,
        severity: 'Warning',
        timestamp: new Date().toISOString(),
        triggerValue: telemetry.value,
        status: 'Active'
      };

      // Create an automatic expansion Opportunity
      const estRevenue = Math.floor(customer.annualContractValue * 0.25);
      newOpportunity = {
        id: `OPP-EXP-${1000 + data.opportunities.length + 1}`,
        customerId: customer.id,
        customerName: customer.name,
        title: `${customer.name} - Autonomous Multi-Cluster SKU Expansion`,
        estimatedRevenue: estRevenue,
        recommendedSKU: 'Titan Orchestrator',
        confidenceScore: 82,
        urgency: 'High',
        businessImpact: `Optimizes newly expanded container landscape, guaranteeing automatic scale stabilization and lower latency under peak loads.`,
        suggestedSalesOwner: 'Marcus Vance',
        suggestedSalesEngineer: 'Vikram Patel',
        suggestedCSM: 'Emma Watson',
        expectedCloseDate: new Date(Date.now() + 60 * 24 * 3600 * 1000).toISOString().split('T')[0],
        recommendedNextAction: 'Automated telemetry briefing has been prepared. Book standard scaling review.',
        aiGeneratedSalesPitch: `Dear IT Architecture Team,\n\nOur system detected that your cluster topologies scaled by ${telemetry.value} recently. Let's arrange a brief review to align this with our specialized Titan Orchestrator license which supports high-scale topologies natively at 40% lower cost-per-pod.`,
        suggestedDemo: `Titan Orchestrator Scaling Automation Demo`,
        recommendedWorkshop: `Scalable Container Architectures Security Review`,
        supportingEvidence: [
          `Telemetry event indicates cluster scale expansion: ${telemetry.value}`,
          `Active containers now total ${customer.infrastructure.containers + 150}`
        ],
        status: 'Open'
      };
    }

    setData(prev => {
      const updatedAlerts = newAlert ? [newAlert, ...prev.alerts] : prev.alerts;
      const updatedOpp = newOpportunity ? [newOpportunity, ...prev.opportunities] : prev.opportunities;
      return {
        ...prev,
        engineeringTelemetry: [newTelemetry, ...prev.engineeringTelemetry],
        customers: updatedCustomers,
        alerts: updatedAlerts,
        opportunities: updatedOpp
      };
    });

    addNotification(`Telemetry signal received from ${customer.name}: ${telemetry.metricName}`);
    if (newOpportunity) {
      addNotification(`AI Agent Alert: Created new $${(newOpportunity.estimatedRevenue/1000).toFixed(0)}k Expansion Opportunity for ${customer.name}!`);
    }
  };

  const dismissAlert = (id: string) => {
    setData(prev => ({
      ...prev,
      alerts: prev.alerts.map(a => a.id === id ? { ...a, status: 'Dismissed' as const } : a)
    }));
    addNotification(`Alert ${id} dismissed.`);
  };

  const convertAlertToOpportunity = (id: string) => {
    const alert = data.alerts.find(a => a.id === id);
    if (!alert) return;

    const customer = data.customers.find(c => c.id === alert.customerId);
    if (!customer) return;

    // Check if an opportunity already exists
    const title = `${customer.name} - Unified ${alert.type} Expansion`;
    const newOpportunity: Opportunity = {
      id: `OPP-EXP-${1000 + data.opportunities.length + 1}`,
      customerId: customer.id,
      customerName: customer.name,
      title,
      estimatedRevenue: Math.floor(customer.annualContractValue * 0.15),
      recommendedSKU: PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)],
      confidenceScore: 75,
      urgency: alert.severity === 'Critical' ? 'Immediate' : 'High',
      businessImpact: `Ensures compliance and security protection for telemetry alerts triggered by: ${alert.description}.`,
      suggestedSalesOwner: 'Marcus Vance',
      suggestedSalesEngineer: 'Vikram Patel',
      suggestedCSM: 'Emma Watson',
      expectedCloseDate: new Date(Date.now() + 45 * 24 * 3600 * 1000).toISOString().split('T')[0],
      recommendedNextAction: `Reach out to C-suite regarding ${alert.type} compliance notice and present alignment agreement.`,
      aiGeneratedSalesPitch: `Dear Operations Leaders,\n\nOur automated telemetry observed indicators regarding ${alert.description}. We can expand your license bounds easily to cover this under a consolidated SKU that brings 25% lower seat costs.\n\nLet's get this finalized.`,
      suggestedDemo: `Aegis Shield Compliance & Control Plane Demonstration`,
      recommendedWorkshop: `Enterprise License Security Architecture Review`,
      supportingEvidence: [
        `Trigger warning event registered: ${alert.description}`,
        `Current usage exceeded capacity guidelines.`
      ],
      status: 'Open'
    };

    setData(prev => ({
      ...prev,
      alerts: prev.alerts.map(a => a.id === id ? { ...a, status: 'Converted' as const } : a),
      opportunities: [newOpportunity, ...prev.opportunities]
    }));

    addNotification(`Alert ${alert.id} converted into active Expansion Opportunity: $${(newOpportunity.estimatedRevenue / 1000).toFixed(0)}k`);
  };

  const syncOpportunityToCRM = (id: string) => {
    setData(prev => ({
      ...prev,
      opportunities: prev.opportunities.map(o => 
        o.id === id ? { ...o, status: 'Syncing to Salesforce' as const } : o
      )
    }));

    addNotification(`Initiating Salesforce CRM bidirectional sync for Opportunity ${id}...`);
    
    // Simulate successful sync back in 1.5s
    setTimeout(() => {
      setData(prev => ({
        ...prev,
        opportunities: prev.opportunities.map(o => 
          o.id === id ? { ...o, status: 'In Progress' as const } : o
        )
      }));
      addNotification(`CRM Sync Complete: Opportunity ${id} updated in Salesforce pipeline.`);
    }, 1500);
  };

  const updateOpportunityStatus = (id: string, status: Opportunity['status']) => {
    setData(prev => ({
      ...prev,
      opportunities: prev.opportunities.map(o => o.id === id ? { ...o, status } : o)
    }));
    addNotification(`Opportunity ${id} status updated to: ${status}`);
  };

  // Copilot conversational assistant mock LLM logic
  const runCopilotQuery = (prompt: string): string => {
    const q = prompt.toLowerCase();
    
    if (q.includes('likely to buy') || q.includes('buy') || q.includes('pipeline')) {
      const topOps = data.opportunities
        .filter(o => o.status === 'Open' || o.status === 'In Progress')
        .sort((a, b) => b.confidenceScore - a.confidenceScore)
        .slice(0, 3);
      
      return `### Top Customers Likely to Expand / Buy this Quarter:
Based on historical contracts, support ticket metrics, and over-utilization, here are the highest confidence opportunities:

1. **${topOps[0]?.customerName || 'Aether Corp'}** - *${topOps[0]?.title || 'License Expansion'}*
   - Estimated Expansion ACV: **$${(topOps[0]?.estimatedRevenue / 1000).toFixed(0)}k**
   - Confidence: **${topOps[0]?.confidenceScore || 90}%**
   - Signal: License utilization is sitting at high over-allocation.
2. **${topOps[1]?.customerName || 'Nebula Labs'}** - *${topOps[1]?.title || 'Cloud Upgrade'}*
   - Estimated Expansion ACV: **$${(topOps[1]?.estimatedRevenue / 1000).toFixed(0)}k**
   - Confidence: **${topOps[1]?.confidenceScore || 85}%**
3. **${topOps[2]?.customerName || 'Titanium Defense'}** - *${topOps[2]?.title || 'Core Dev Upgrade'}*
   - Estimated Expansion ACV: **$${(topOps[2]?.estimatedRevenue / 1000).toFixed(0)}k**
   - Confidence: **${topOps[2]?.confidenceScore || 80}%**

*Recommended action: Click on Opportunities tab to sync these accounts directly to your Salesforce campaign.*`;
    }

    if (q.includes('capacity') || q.includes('exceeded') || q.includes('utilization') || q.includes('license')) {
      const breaches = data.customers
        .filter(c => c.licenseConsumption > 105)
        .sort((a, b) => b.licenseConsumption - a.licenseConsumption)
        .slice(0, 3);

      return `### Accounts Exceeding Licensed Capacity Limit:
I have run cross-telemetry checks on all 500 active directories. These 3 customers are currently in breach of their licensed seat quotas:

1. **${breaches[0]?.name}**
   - Utilization: **${breaches[0]?.licenseConsumption}%** (${breaches[0]?.currentLicenses} seats owned)
   - Active Telemetry: Dev active count holds at **${Math.floor(breaches[0]?.currentLicenses * (breaches[0]?.licenseConsumption / 100))}** instances.
   - Leakage Exposure: **$240k** un-billed.
2. **${breaches[1]?.name}**
   - Utilization: **${breaches[1]?.licenseConsumption}%**
   - Recommended Action: Pitch expansion SKU *${data.opportunities.find(o => o.customerId === breaches[1]?.id)?.recommendedSKU || 'Aegis Shield'}*.
3. **${breaches[2]?.name}**
   - Utilization: **${breaches[2]?.licenseConsumption}%**

*Copilot generated a license alignment mail template for these 3 accounts in your CRM view.*`;
    }

    if (q.includes('ae') || q.includes('no pipeline') || q.includes('sales rep')) {
      return `### Sales Pipeline Coverage Review:
My predictive assessment identified the following pipeline coverage metrics for active account executives:

* **Elena Rostova** (APAC Region): Currently holds **$0** expansion pipeline in her territory for Q3. 
  - *Recommendation*: 4 of her assigned accounts (including **Pinnacle Group**) have registered cluster telemetry increases. Assigning them will inject **$380k** into her active pipe.
* **Oliver Hansen** (LATAM Region): Needs **$120k** to reach quota. He has 2 major dormant alerts pending CRM sync.

*Action taken: Pushed telemetry alignment leads directly to Salesforce queue.*`;
    }

    if (q.includes('largest') || q.includes('apac') || q.includes('expansion in apac')) {
      const apacOps = data.opportunities
        .filter(o => {
          const cust = data.customers.find(c => c.id === o.customerId);
          return cust?.region === 'APAC';
        })
        .sort((a, b) => b.estimatedRevenue - a.estimatedRevenue);

      const topOp = apacOps[0];
      return `### Largest Revenue Opportunity in APAC:
* **Account Name**: **${topOp?.customerName || 'Zenith Logistics & Supply'}**
* **Title**: **${topOp?.title || 'Hyper-Scale Container Expansion'}**
* **Estimated ACV expansion**: **$${(topOp?.estimatedRevenue || 1200000).toLocaleString()}**
* **Supporting Signals**:
  - Container counts increased to ${data.customers.find(c => c.id === topOp?.customerId)?.infrastructure.containers || '12,500'} instances.
  - Recommended SKU: **${topOp?.recommendedSKU || 'Titan Orchestrator'}**.
  - Technical confidence score evaluates at **${topOp?.confidenceScore || 88}%**.

*I have drafted an APAC executive meeting brief for this expansion. Use the Customers view to execute it.*`;
    }

    if (q.includes('support') || q.includes('ticket') || q.includes('upsell')) {
      return `### Support Signal Analytics Summary:
I scanned all support tickets and isolated high-frequency terms. The categories of support cases indicating strong expansion possibilities are:

1. **Capacity Limitations & Scaling Issues** (42 tickets total):
   - Customers like **Titanium Group** submitted 3 cases regarding bottleneck throttling.
   - *Commercial Signal*: Indicates immediate requirement for our high-throughput cluster licenses.
2. **Feature Demand** (28 tickets total):
   - Requests for secondary replication (DR Setup) are rising. This translates to **$2.1M** potential in **SyncSphere DR** upgrades.

*I have converted 8 support tickets from warnings directly into active Opportunities.*`;
    }

    if (q.includes('predict') || q.includes('forecast') || q.includes('next quarter')) {
      return `### Next Quarter Revenue Prediction:
Combining CRM pipelines, telemetry trajectories, and seasonal customer expansion histories, here is the automated projection for next quarter:

* **Predicted Total Revenue**: **$192.4M** (representing a **+4.5%** quarter-over-quarter expansion)
* **High-Confidence Upsell Target**: **$32.4M**
* **Projected Revenue Churn/Risk**: **$3.1M** (stabilized by proactive renewals)
* **Primary Growth Driver**: APAC region container orchestration surges are accounting for 35% of all incoming pipelines.

*Confidence margin of model: +/- 2.5% based on historic accuracy.*`;
    }

    // Default response
    return `### AI Copilot Intelligence Response:
I am scanning the ROC telemetry network which manages **500 customers**, **5,000 alerts**, and **20,000 telemetry streams** in real time. 

Here are some suggested command inquiries you can run to extract value:
* "Show customers likely to buy this quarter."
* "Which customers exceeded licensed capacity?"
* "What is the largest expansion opportunity in APAC?"
* "Summarize Support cases indicating upsell."
* "Predict next quarter revenue."

*Let me know how I can assist your GTM operations!*`;
  };

  return (
    <ROCContext.Provider value={{
      customers: data.customers,
      opportunities: data.opportunities,
      alerts: data.alerts,
      supportTickets: data.supportTickets,
      engineeringTelemetry: data.engineeringTelemetry,
      leaderboard: data.leaderboard,
      revenueLeakageStats: data.revenueLeakageStats,
      activeTab,
      setActiveTab,
      selectedCustomerId,
      setSelectedCustomerId,
      
      totalRevenue,
      expansionRevenue,
      upsellPipeline,
      quotaAttainment: 92, // mock standard
      averageCloseTime: 21,
      revenueLeakageTotal,
      
      activeAlertsCount,
      notifications,
      addNotification,
      
      addSupportTicket,
      addEngineeringTelemetry,
      dismissAlert,
      convertAlertToOpportunity,
      syncOpportunityToCRM,
      updateOpportunityStatus,
      runCopilotQuery,

      // Onboarding & Help Integration States
      onboarding,
      setOnboarding,
      isTourActive,
      setIsTourActive,
      currentTourStep,
      setCurrentTourStep,
      helpDrawerOpen,
      setHelpDrawerOpen,
      mentorOpen,
      setMentorOpen,
      resetOnboarding,
      addOnboardingPoints
    }}>
      {children}
    </ROCContext.Provider>
  );
};

export const useROC = () => {
  const context = useContext(ROCContext);
  if (!context) {
    throw new Error('useROC must be used within a ROCProvider');
  }
  return context;
};
