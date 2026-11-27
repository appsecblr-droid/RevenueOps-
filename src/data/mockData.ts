import { 
  Customer, 
  Opportunity, 
  Alert, 
  SupportTicket, 
  EngineeringTelemetry, 
  LeaderboardEntry,
  UsageMonth
} from '../types';

// Constants for Generation
export const INDUSTRIES = [
  'Cybersecurity', 'Fintech', 'Healthcare', 'Logistics', 'Defense Systems', 
  'Retail', 'Energy', 'Biotech', 'Aerospace', 'Cloud Infrastructure', 
  'Telecommunications', 'E-commerce', 'Edtech', 'Automotive', 'Gaming', 
  'HR Tech', 'Media', 'Legaltech', 'Agriculture', 'Manufacturing'
];

export const COUNTRIES = [
  'USA', 'Canada', 'UK', 'Germany', 'France', 'Japan', 'Australia', 'Singapore', 
  'Brazil', 'India', 'South Africa', 'South Korea', 'Switzerland', 'Netherlands', 
  'Sweden', 'Norway', 'Denmark', 'Ireland', 'Israel', 'Spain', 'Mexico', 'Italy', 
  'New Zealand', 'Austria', 'UAE', 'Saudi Arabia', 'Poland', 'Finland', 'Belgium', 
  'Hong Kong', 'Taiwan', 'Chile', 'Colombia', 'Peru', 'Turkey', 'Greece', 'Portugal', 
  'Czechia', 'Hungary', 'Romania', 'Thailand', 'Malaysia', 'Vietnam', 'Indonesia', 
  'Philippines', 'Egypt', 'Kenya', 'Nigeria', 'Morocco', 'Argentina'
];

export const PRODUCTS = [
  'Sentinel Core', 'Aegis Shield', 'HyperNode Router', 'Vertex Database', 'OmniSDK', 
  'Quantum Compiler', 'Solaris Optimizer', 'Nebula Storage', 'Titan Orchestrator', 'KubeGuard Pro', 
  'API Gateway Pro', 'SyncSphere DR', 'FlowEngine BI', 'Helix Identity', 'Nova Analytics', 
  'Apex CDN', 'LogStream X', 'AppPulse APM', 'VaultLock Enterprise', 'DeepAudit AI', 
  'EdgeNode Fabric', 'GridScale Compute', 'CloudMesh WAN', 'CoreCI Agent', 'DevSpeed Copilot'
];

export const REGIONS: ('AMER' | 'EMEA' | 'APAC' | 'LATAM')[] = ['AMER', 'EMEA', 'APAC', 'LATAM'];

const AE_NAMES = [
  'Marcus Vance', 'Sarah Jenkins', 'Tariq Al-Fayed', 'Elena Rostova', 'Kenji Sato',
  'David Kim', 'Chloe DuPont', 'Carlos Mendez', 'Aisha Bello', 'Oliver Hansen'
];

const SE_NAMES = [
  'Vikram Patel', 'Sven Lindqvist', 'Naomi Warren', 'Alex Wong', 'Gabriel Silva',
  'Meera Nair', 'Jan de Boer', 'Anna Kowalski', 'Yuki Tanaka', 'Liam O\'Connor'
];

const CSM_NAMES = [
  'Emma Watson', 'Jordan Sparks', 'Robert Chen', 'Sofia Alvarez', 'Pradeep Gupta',
  'Zoe Miller', 'Lucas Meyer', 'Fatima Diop', 'Emily Rose', 'Jack Nelson'
];

const EXECUTIVE_TITLES = [
  'Chief Information Officer', 'VP of Infrastructure', 'Director of DevOps',
  'Head of Platform Engineering', 'Chief Information Security Officer', 'Chief Technology Officer'
];

// Seeded Random Helper to make generation deterministic and high-performance
function createRandom(seed: number) {
  let s = seed;
  return function() {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function generateAllData() {
  const random = createRandom(42);
  const customers: Customer[] = [];
  const opportunities: Opportunity[] = [];
  const alerts: Alert[] = [];
  const supportTickets: SupportTicket[] = [];
  const engineeringTelemetry: EngineeringTelemetry[] = [];
  
  // Specific list of highly curated marquee customers for a stellar master view
  const marqueeCustomers = [
    { name: 'Aether Cybersecurity', industry: 'Cybersecurity', region: 'AMER' as const, country: 'USA' },
    { name: 'Nebula Capital Finance', industry: 'Fintech', region: 'EMEA' as const, country: 'Germany' },
    { name: 'Titanium Defense Group', industry: 'Defense Systems', region: 'APAC' as const, country: 'Australia' },
    { name: 'Helius Healthcare Technologies', industry: 'Healthcare', region: 'AMER' as const, country: 'Canada' },
    { name: 'Zenith Logistics & Supply', industry: 'Logistics', region: 'APAC' as const, country: 'Singapore' },
    { name: 'Vortex Cloud Solutions', industry: 'Cloud Infrastructure', region: 'EMEA' as const, country: 'UK' },
    { name: 'Apex Quantum Retail', industry: 'Retail', region: 'LATAM' as const, country: 'Brazil' },
    { name: 'Solaris Smart Grid', industry: 'Energy', region: 'EMEA' as const, country: 'Switzerland' },
    { name: 'Hyperion BioLabs', industry: 'Biotech', region: 'APAC' as const, country: 'Japan' },
    { name: 'Omni Telecom Labs', industry: 'Telecommunications', region: 'AMER' as const, country: 'USA' },
  ];

  // 1. Generate 500 Customers
  for (let i = 0; i < 500; i++) {
    let name = '';
    let industry = INDUSTRIES[Math.floor(random() * INDUSTRIES.length)];
    let country = COUNTRIES[Math.floor(random() * COUNTRIES.length)];
    let region = REGIONS[Math.floor(random() * REGIONS.length)];

    if (i < marqueeCustomers.length) {
      name = marqueeCustomers[i].name;
      industry = marqueeCustomers[i].industry;
      region = marqueeCustomers[i].region;
      country = marqueeCustomers[i].country;
    } else {
      const companyAdjective = ['Quantum', 'Apex', 'Core', 'NextGen', 'Global', 'Matrix', 'Aura', 'Alpha', 'Skyline', 'Vertex', 'Terra', 'Pinnacle', 'Synergy', 'Catalyst', 'Infinity', 'Vanguard', 'Integra', 'Prism', 'Stratum', 'Vector'];
      const companyNoun = ['Systems', 'Technologies', 'Networks', 'Labs', 'Logics', 'Group', 'Solutions', 'Holdings', 'Industries', 'Digital', 'Energy', 'Software', 'Capital', 'Intelligence', 'Dynamics'];
      name = `${companyAdjective[Math.floor(random() * companyAdjective.length)]} ${companyNoun[Math.floor(random() * companyNoun.length)]} #${1000 + i}`;
    }

    // Determine healthy/growing/risky attributes
    const randScore = random();
    let healthScore = 55 + Math.floor(randScore * 40); // 55-95 default
    let riskScore = 10 + Math.floor(random() * 40); // 10-50 default
    let expansionScore = 20 + Math.floor(random() * 70); // 20-90 default

    if (i % 7 === 0) { // License Breeches / Risks
      healthScore = 30 + Math.floor(random() * 25);
      riskScore = 70 + Math.floor(random() * 25);
      expansionScore = 40 + Math.floor(random() * 50);
    } else if (i % 5 === 0) { // Mega growth candidates
      healthScore = 85 + Math.floor(random() * 12);
      riskScore = 5 + Math.floor(random() * 15);
      expansionScore = 85 + Math.floor(random() * 15);
    }

    const currentLicenses = 50 + Math.floor(random() * 4950); // 50 to 5000 users
    const overUtilizationFactor = (i % 7 === 0) ? (1.1 + random() * 0.3) : (0.4 + random() * 0.6); // percentage used
    const licenseConsumption = Math.floor(overUtilizationFactor * 100);

    const productsOwned: string[] = [];
    const prodCount = 1 + Math.floor(random() * 5);
    while (productsOwned.length < prodCount) {
      const prod = PRODUCTS[Math.floor(random() * PRODUCTS.length)];
      if (!productsOwned.includes(prod)) {
        productsOwned.push(prod);
      }
    }

    const businessUnits = ['Core Dev', 'Infrastructure Engineering', 'Global SecOps', 'APAC Operations', 'EMEA Delivery', 'BI & Analytics Group'].slice(0, 1 + Math.floor(random() * 4));
    const installedVersions = ['v4.12.0', 'v4.11.2', 'v4.10.5', 'v3.9.4'].slice(0, 1 + Math.floor(random() * 2));

    const acv = Math.floor(25000 + random() * 2475000); // $25k to $2.5M
    const renewalsDate = new Date(2026, 6 + Math.floor(random() * 12), 1 + Math.floor(random() * 28)).toISOString().split('T')[0];

    // Executive contacts
    const contacts = [
      { name: `Exec contact ${i}-A`, role: EXECUTIVE_TITLES[0], email: `contact.a@company${i}.com` },
      { name: `Exec contact ${i}-B`, role: EXECUTIVE_TITLES[Math.floor(random() * EXECUTIVE_TITLES.length)], email: `contact.b@company${i}.com` },
    ];

    // Infrastructure metrics
    const infrastructure = {
      servers: 5 + Math.floor(random() * 495),
      containers: 100 + Math.floor(random() * 19900),
      clusters: 2 + Math.floor(random() * 98)
    };

    const developersCount = 20 + Math.floor(random() * 980);

    // Historical Usage (6 Months)
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const usageHistory: UsageMonth[] = months.map((m, mIdx) => {
      const growthMult = 1 + (mIdx * (0.05 + random() * 0.15));
      return {
        month: m,
        activeUsers: Math.floor(currentLicenses * (overUtilizationFactor * 0.8) * growthMult),
        apiUsage: Math.floor((currentLicenses * 100) * growthMult + (random() * 500)),
        cpuCores: Math.floor((infrastructure.servers * 8) * growthMult)
      };
    });

    const revenueScore = Math.floor((acv / 2500000) * 100);

    const roadmap = [
      'Multi-region high availability setup',
      'Unified Identity integration',
      'Serverless computing nodes',
      'Advanced behavioral intelligence alerts'
    ].slice(0, 1 + Math.floor(random() * 3));

    const aiSummary = `Account ${name} in ${country} is exhibiting ${
      riskScore > 65 ? 'high churn risks due to pending contract adjustments' : 
      expansionScore > 75 ? 'outstanding growth signals in infrastructure deployment, exceeding licensed seat caps' : 
      'stable consumption with standard SLA support ticket volumes'
    }. Their primary focus remains infrastructure scaling on ${infrastructure.containers} containers across ${infrastructure.clusters} Kubernetes clusters.`;

    customers.push({
      id: `CUST-${1000 + i}`,
      name,
      logo: `https://images.unsplash.com/photo-${1500000000000 + i}?auto=format&fit=crop&w=80&h=80&q=80`, // placeholder image
      industry,
      region,
      country,
      productsOwned,
      currentLicenses,
      licenseConsumption,
      deploymentArchitecture: ['Cloud', 'On-Prem', 'Hybrid'][i % 3] as 'Cloud' | 'On-Prem' | 'Hybrid',
      businessUnits,
      installedVersions,
      infrastructure,
      developersCount,
      usageHistory,
      healthScore,
      expansionScore,
      riskScore,
      revenueScore,
      annualContractValue: acv,
      renewalsDate,
      executiveContacts: contacts,
      supportHistoryCount: 2 + i % 15,
      engineeringActivityCount: 3 + i % 20,
      productRoadmapRequests: roadmap,
      aiSummary
    });
  }

  // Helper lists of Sales Representatives
  const getSalesTeam = (idx: number) => ({
    owner: AE_NAMES[idx % AE_NAMES.length],
    engineer: SE_NAMES[(idx + 2) % SE_NAMES.length],
    csm: CSM_NAMES[(idx + 4) % CSM_NAMES.length]
  });

  // 2. Generate 500 Expansion & 300 Renewal Opportunities (Total 800)
  // Let's create opportunities for the customers who need them
  for (let i = 0; i < 500; i++) {
    const cust = customers[i];
    const team = getSalesTeam(i);
    
    // Create an expansion opportunity for every customer
    const recommendedSKU = PRODUCTS[(i + 5) % PRODUCTS.length];
    const estimatedRevenue = Math.floor(cust.annualContractValue * (0.1 + random() * 0.4)); // 10% to 40% of ACV
    const confidenceScore = 30 + Math.floor(random() * 65);
    const urgency = cust.licenseConsumption > 110 ? 'Immediate' as const : 
                    cust.expansionScore > 80 ? 'High' as const : 
                    random() > 0.5 ? 'Medium' as const : 'Low' as const;

    const opType = cust.licenseConsumption > 105 ? 'License Over-Utilization' : 
                   cust.infrastructure.containers > 5000 ? 'Kubernetes Container Growth' : 
                   'Advanced Feature Adoption';

    const supportingEvidence = [
      `License utilization is currently at ${cust.licenseConsumption}% of purchased seats.`,
      `Kubernetes container telemetry indicates a ${30 + Math.floor(random() * 50)}% growth over the last quarter.`,
      `Active daily developer counts increased from ${Math.floor(cust.developersCount * 0.8)} to ${cust.developersCount}.`,
      `Support tickets reveal consistent feature requests for ${recommendedSKU}.`
    ];

    opportunities.push({
      id: `OPP-EXP-${1000 + i}`,
      customerId: cust.id,
      customerName: cust.name,
      title: `${cust.name} - ${opType} Expansion`,
      estimatedRevenue,
      recommendedSKU,
      confidenceScore,
      urgency,
      businessImpact: `Enables customer to safely scale deployments without risking service performance or compliance breaches. Integrates native high-capacity optimization.`,
      suggestedSalesOwner: team.owner,
      suggestedSalesEngineer: team.engineer,
      suggestedCSM: team.csm,
      expectedCloseDate: new Date(2026, 6 + Math.floor(random() * 3), 15 + Math.floor(random() * 12)).toISOString().split('T')[0],
      recommendedNextAction: cust.licenseConsumption > 100 
        ? `Schedule license alignment session and present custom premium expansion SKU.` 
        : `Demo ${recommendedSKU} specifically focusing on active scaling workflows.`,
      aiGeneratedSalesPitch: `Dear Executive Partners,\n\nI noticed your platform telemetry indicates a strong scaling vector. With your containers now totaling ${cust.infrastructure.containers} and licenses sitting at ${cust.licenseConsumption}% consumption, a transition to our ${recommendedSKU} will secure optimal throughput and realize substantial cost efficiency.\n\nLet's coordinate a 15-minute engineering review next Tuesday.\n\nBest Regards,\n${team.owner}`,
      suggestedDemo: `${recommendedSKU} Enterprise Multi-Cluster Automation Demo`,
      recommendedWorkshop: `Scalability & Infrastructure Optimization Architectural Review`,
      supportingEvidence,
      status: i % 11 === 0 ? 'Closed Won' : i % 23 === 0 ? 'Closed Lost' : i % 4 === 0 ? 'In Progress' : 'Open'
    });
  }

  // 300 Renewal Opportunities
  for (let i = 0; i < 300; i++) {
    const cust = customers[i];
    const team = getSalesTeam(i + 300);
    const riskIndicator = cust.riskScore > 65 ? 'At Risk' : 'Healthy';
    const estimatedRevenue = cust.annualContractValue;
    const confidenceScore = Math.max(15, 100 - cust.riskScore);
    const urgency = cust.riskScore > 60 ? 'Immediate' as const : 'High' as const;

    opportunities.push({
      id: `OPP-REN-${2000 + i}`,
      customerId: cust.id,
      customerName: cust.name,
      title: `${cust.name} - Annual Contract Renewal (${riskIndicator})`,
      estimatedRevenue,
      recommendedSKU: cust.productsOwned[0] || 'Sentinel Core',
      confidenceScore,
      urgency,
      businessImpact: `Secures continuity for enterprise systems monitoring. Prevents interruption of ${cust.productsOwned.join(', ')}.`,
      suggestedSalesOwner: team.owner,
      suggestedSalesEngineer: team.engineer,
      suggestedCSM: team.csm,
      expectedCloseDate: cust.renewalsDate,
      recommendedNextAction: cust.riskScore > 60 
        ? `Execute immediate Red-Account remediation plan, engage VP of Engineering to address historical support escalations.` 
        : `Issue standard renewal proposal with expansion option.`,
      aiGeneratedSalesPitch: `Dear Executive Team,\n\nAs we approach our scheduled contract renewal on ${cust.renewalsDate}, we want to ensure you are deriving optimal value from our suites. We propose structured renewal alignment designed to incorporate your requests regarding roadmap items.\n\nLooking forward to securing your continued growth,\n${team.owner}`,
      suggestedDemo: `Next-Generation Platform Roadmap Executive Overview`,
      recommendedWorkshop: `Annual Value Delivery & Partnership Review`,
      supportingEvidence: [
        `Contract expires on ${cust.renewalsDate}.`,
        `Account health score is currently evaluated at ${cust.healthScore}/100.`,
        `Customer Success has registered ${cust.riskScore > 60 ? 'elevated' : 'stable'} relationship reviews.`
      ],
      status: i % 15 === 0 ? 'Closed Won' : 'Open'
    });
  }

  // 3. Generate 5,000 Alerts
  // To keep things highly performant, we will store a rolling active alert buffer of the most critical 100 alerts in memory,
  // while keeping a count of 5,000 total historic processed alerts in a state variable for visual counters.
  const alertTypes = [
    'License Threshold Exceeded', 'Concurrent Usage Burst', 'Shadow Environment Detected',
    'Kubernetes Cluster Expansion', 'Container Metric Spike', 'Support Case Pattern',
    'API Usage Surge', 'Upcoming Renewal (< 90 Days)'
  ] as const;

  for (let i = 0; i < 120; i++) {
    const cust = customers[i % 500];
    const alertType = alertTypes[i % alertTypes.length];
    let severity: 'Critical' | 'Warning' | 'Info' = 'Warning';
    let triggerValue = '105%';
    let description = '';

    if (alertType === 'License Threshold Exceeded') {
      severity = cust.licenseConsumption > 120 ? 'Critical' : 'Warning';
      triggerValue = `${cust.licenseConsumption}%`;
      description = `Customer seat count usage is currently at ${cust.licenseConsumption}%, exceeding the contract safety threshold of ${cust.currentLicenses} seats.`;
    } else if (alertType === 'Kubernetes Cluster Expansion') {
      severity = 'Info';
      triggerValue = `${cust.infrastructure.clusters + 2} clusters`;
      description = `Discovered ${2} newly spun-up Kubernetes clusters in prod namespace telemetry. Recommended SKU upgrade.`;
    } else if (alertType === 'Support Case Pattern') {
      severity = 'Critical';
      triggerValue = `4 Escalations / 24h`;
      description = `Repeated tickets on scale bottleneck observed. Client frustration flag has been activated.`;
    } else {
      severity = 'Warning';
      triggerValue = '2.4x standard baseline';
      description = `API payload spikes detected inside the ${cust.productsOwned[0] || 'Sentinel Core'} SDK wrapper.`;
    }

    alerts.push({
      id: `ALRT-${5000 - i}`,
      customerId: cust.id,
      customerName: cust.name,
      type: alertType,
      description,
      severity,
      timestamp: new Date(Date.now() - i * 45 * 60000).toISOString(), // intervals of 45 mins
      triggerValue,
      status: i < 15 ? 'Active' : random() > 0.6 ? 'Converted' : 'Dismissed'
    });
  }

  // 4. Generate 1,500 Support Tickets
  // Active support ticket buffer for the Support Signals view and logs
  const ticketCategories = [
    'License Concerns', 'Unexpected Deployments', 'Repeated Requests',
    'Capacity Limitations', 'Scaling Issues', 'Environment Expansion',
    'Feature Demand', 'Customer Frustration', 'Architecture Growth'
  ] as const;

  const subjects = [
    'License threshold lockout warning in prod',
    'Requesting guidance on multi-cluster deployment',
    'Excessive API errors during high-throughput batches',
    'Requesting sandbox keys for staging expansion',
    'Bottleneck observed with concurrent active dev instances',
    'Feature request: Dynamic security payload scans',
    'Contract seat adjustments for APAC expansion teams',
    'Redundant clusters setup questions',
    'Staging latency concerns and capacity adjustments'
  ];

  for (let i = 0; i < 80; i++) {
    const cust = customers[i % 500];
    const cat = ticketCategories[i % ticketCategories.length];
    const priority = i % 4 === 0 ? 'High' as const : i % 3 === 0 ? 'Medium' as const : 'Low' as const;

    supportTickets.push({
      id: `TKT-${1500 - i}`,
      customerId: cust.id,
      customerName: cust.name,
      subject: subjects[i % subjects.length],
      category: cat,
      status: i < 20 ? 'Open' : 'Resolved',
      priority,
      date: new Date(Date.now() - i * 180 * 60000).toISOString().split('T')[0],
      details: `Client reported active bottlenecking issues. Analysis of local infrastructure telemetry suggests immediate expansion required. Recommended engineering review.`,
      submittedBy: SE_NAMES[i % SE_NAMES.length]
    });
  }

  // 5. Generate 800 Engineering Events
  const engCategories = ['Infrastructure', 'Version Adoption', 'API Growth', 'Performance'] as const;
  const telemetryMetrics = [
    { name: 'Active Kubernetes Nodes', value: '450 nodes (+35%)' },
    { name: 'Core SDK Version Upgrade', value: 'v4.12.0 deployed' },
    { name: 'Daily Active Pods Count', value: '12,500 pods active' },
    { name: 'API Outbound Call Rate', value: '3.4M requests/sec' }
  ];

  for (let i = 0; i < 60; i++) {
    const cust = customers[i % 500];
    const item = telemetryMetrics[i % telemetryMetrics.length];
    const cat = engCategories[i % engCategories.length];

    engineeringTelemetry.push({
      id: `ENG-${800 - i}`,
      customerId: cust.id,
      customerName: cust.name,
      category: cat,
      metricName: item.name,
      value: item.value,
      timestamp: new Date(Date.now() - i * 120 * 60000).toISOString(),
      description: `Telemetry event compiled for ${cust.name}. Internal telemetry confirms node clusters are growing at rapid pace.`
    });
  }

  // 6. Gamification Leaderboard
  const leaderboard: LeaderboardEntry[] = [
    {
      id: 'LDB-1',
      name: 'Marcus Vance',
      role: 'AE',
      score: 1850,
      metricValue: '$4.2M Expanded',
      achievements: ['President Club', 'Fastest Deal Close', 'Quarterly MVP'],
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80'
    },
    {
      id: 'LDB-2',
      name: 'Sarah Jenkins',
      role: 'AE',
      score: 1620,
      metricValue: '$3.5M Expanded',
      achievements: ['Pipeline Builder', 'Largest Single Expansion'],
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80'
    },
    {
      id: 'LDB-3',
      name: 'Vikram Patel',
      role: 'SE',
      score: 1400,
      metricValue: '42 Technical Proofs',
      achievements: ['Technical Closer', 'Kubernetes Expert'],
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=80&h=80&q=80'
    },
    {
      id: 'LDB-4',
      name: 'Jordan Sparks',
      role: 'CSM',
      score: 1250,
      metricValue: '98% Retention Rate',
      achievements: ['Adoption Champion', 'Health Advocate'],
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=80&h=80&q=80'
    },
    {
      id: 'LDB-5',
      name: 'Sven Lindqvist',
      role: 'Support',
      score: 950,
      metricValue: '18 Commercial Leads',
      achievements: ['Telemetry Scout', 'SLA Optimizer'],
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=80&h=80&q=80'
    }
  ];

  // Revenue Leakage Stats
  const revenueLeakageStats = {
    potentialExpansion: 14850000,
    unlicensedUsage: 4230000,
    dormantLicenses: 1200000,
    shadowDeployments: 3450000,
    delayedPurchases: 2150000,
    partnerLeakage: 1820000,
    underlicensedAccounts: 35
  };

  // 200 Executive User list
  const executiveUsers: string[] = [];
  for (let i = 0; i < 200; i++) {
    executiveUsers.push(`Executive User #${100 + i}`);
  }

  return {
    customers,
    opportunities,
    alerts,
    supportTickets,
    engineeringTelemetry,
    leaderboard,
    revenueLeakageStats,
    executiveUsers
  };
}
