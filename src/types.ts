export interface Infrastructure {
  servers: number;
  containers: number;
  clusters: number;
}

export interface ExecutiveContact {
  name: string;
  role: string;
  email: string;
}

export interface UsageMonth {
  month: string;
  activeUsers: number;
  apiUsage: number;
  cpuCores: number;
}

export interface Customer {
  id: string;
  name: string;
  logo: string;
  industry: string;
  region: 'AMER' | 'EMEA' | 'APAC' | 'LATAM';
  country: string;
  productsOwned: string[];
  currentLicenses: number;
  licenseConsumption: number; // e.g. 115% or 80%
  deploymentArchitecture: 'Cloud' | 'On-Prem' | 'Hybrid';
  businessUnits: string[];
  installedVersions: string[];
  infrastructure: Infrastructure;
  developersCount: number;
  usageHistory: UsageMonth[];
  healthScore: number;     // 0-100
  expansionScore: number;  // 0-100
  riskScore: number;       // 0-100
  revenueScore: number;    // 0-100
  annualContractValue: number;
  renewalsDate: string;
  executiveContacts: ExecutiveContact[];
  supportHistoryCount: number;
  engineeringActivityCount: number;
  productRoadmapRequests: string[];
  aiSummary: string;
}

export interface Opportunity {
  id: string;
  customerId: string;
  customerName: string;
  title: string;
  estimatedRevenue: number;
  recommendedSKU: string;
  confidenceScore: number; // percentage (e.g. 85)
  urgency: 'Immediate' | 'High' | 'Medium' | 'Low';
  businessImpact: string;
  suggestedSalesOwner: string;
  suggestedSalesEngineer: string;
  suggestedCSM: string;
  expectedCloseDate: string;
  recommendedNextAction: string;
  aiGeneratedSalesPitch: string;
  suggestedDemo: string;
  recommendedWorkshop: string;
  supportingEvidence: string[];
  status: 'Open' | 'In Progress' | 'Syncing to Salesforce' | 'Closed Won' | 'Closed Lost';
}

export interface Alert {
  id: string;
  customerId: string;
  customerName: string;
  type: 
    | 'License Threshold Exceeded'
    | 'Concurrent Usage Burst'
    | 'Shadow Environment Detected'
    | 'Kubernetes Cluster Expansion'
    | 'Container Metric Spike'
    | 'Support Case Pattern'
    | 'API Usage Surge'
    | 'Upcoming Renewal (< 90 Days)';
  description: string;
  severity: 'Critical' | 'Warning' | 'Info';
  timestamp: string;
  triggerValue: string;
  status: 'Active' | 'Converted' | 'Dismissed';
}

export interface SupportTicket {
  id: string;
  customerId: string;
  customerName: string;
  subject: string;
  category: 
    | 'License Concerns'
    | 'Unexpected Deployments'
    | 'Repeated Requests'
    | 'Capacity Limitations'
    | 'Scaling Issues'
    | 'Environment Expansion'
    | 'Feature Demand'
    | 'Customer Frustration'
    | 'Architecture Growth';
  status: 'Open' | 'Resolved';
  priority: 'High' | 'Medium' | 'Low';
  date: string;
  details: string;
  submittedBy: string;
}

export interface EngineeringTelemetry {
  id: string;
  customerId: string;
  customerName: string;
  category: 'Infrastructure' | 'Version Adoption' | 'API Growth' | 'Performance';
  metricName: string;
  value: string;
  timestamp: string;
  description: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  role: 'AE' | 'SE' | 'CSM' | 'Support' | 'Engineering';
  score: number;
  metricValue: string;
  achievements: string[];
  avatar: string;
}

export interface OnboardingState {
  isFirstLogin: boolean;
  role: string;
  region: string;
  businessUnit: string;
  productFocus: string;
  industryFocus: string;
  salesExperience: string;
  crmExperience: string;
  cybersecExperience: string;
  enterpriseExperience: string;
  learningStyle: string;
  currentDayIndex: number; // 1 = Day 1, 2 = Week 2, 3 = Week 3
  completedTutorials: string[];
  completedLessons: string[];
  savedPlaybooks: string[];
  achievements: string[];
  onboardingScore: number;
}

