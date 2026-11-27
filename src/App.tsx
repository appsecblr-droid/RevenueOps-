import React from 'react';
import { ROCProvider, useROC } from './context/ROCContext';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { MissionControlView } from './components/MissionControlView';
import { CustomersView } from './components/CustomersView';
import { OpportunitiesView } from './components/OpportunitiesView';
import { LicenseIntelligenceView } from './components/LicenseIntelligenceView';
import { RenewalsView } from './components/RenewalsView';
import { RevenueLeakageView } from './components/RevenueLeakageView';
import { SignalsWorkspace } from './components/SignalsWorkspace';
import { CopilotView } from './components/CopilotView';
import { CRMView } from './components/CRMView';
import { AnalyticsLeaderboardView } from './components/AnalyticsLeaderboardView';

// Onboarding & Help Integrations
import { OnboardingWizard } from './components/OnboardingWizard';
import { OnboardingHub } from './components/OnboardingHub';
import { KnowledgeHub } from './components/KnowledgeHub';
import { 
  PageHelpDrawer, 
  AISalesMentor, 
  GuidedWalkthrough, 
  SalesCoachBanner 
} from './components/AIOOnboardingWidgets';

import { 
  Bot, 
  Terminal, 
  Sparkles, 
  Activity, 
  Layers, 
  ShieldCheck,
  User,
  Globe,
  Lock,
  GraduationCap,
  HelpCircle
} from 'lucide-react';

function DashboardShell() {
  const { 
    activeTab, 
    setActiveTab,
    onboarding,
    setOnboarding,
    isTourActive,
    setIsTourActive,
    setCurrentTourStep,
    helpDrawerOpen,
    setHelpDrawerOpen,
    addOnboardingPoints
  } = useROC();

  const isTabLocked = (tab: string) => {
    const day = onboarding.currentDayIndex;
    if (day === 1) {
      const lockedOnDay1 = ['Opportunities', 'License Intelligence', 'Revenue Leakage', 'Analytics & Leaderboard', 'Mission Control'];
      return lockedOnDay1.includes(tab);
    }
    if (day === 2) {
      const lockedOnWeek2 = ['Mission Control'];
      return lockedOnWeek2.includes(tab);
    }
    return false;
  };

  const renderLockedOverlay = (tab: string) => {
    const unlockMilestone = tab === 'Mission Control' ? 'Week 3 (Executive Strategy)' : 'Week 2 (Sales Pipeline)';
    const whyLocked = tab === 'Mission Control' 
      ? 'Mission Control contains advanced global geographic market maps, regional expansion forecasts, and AI-powered long-term telemetry planning. This is unlocked during Week 3 once you establish consistent pipeline sync records.'
      : `${tab} features structured pricing plans, contract quotas, and leak assessment pipelines. We hold these on Day 1 so you can focus entirely on understanding connected customer twins and triaging core telemetry signals.`;

    const nextDayIndex = tab === 'Mission Control' ? 3 : 2;

    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-950/40 border border-slate-900 rounded-2xl max-w-2xl mx-auto my-12 space-y-5 animate-fadeIn">
        <div className="w-14 h-14 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-slate-500 shadow-xl">
          <Lock className="w-6 h-6 text-emerald-400" />
        </div>
        
        <div className="space-y-1">
          <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold tracking-widest block">🔒 Progressive Learning Lock</span>
          <h2 className="text-base font-sans font-bold text-slate-200">"{tab}" View is Currently Locked</h2>
          <span className="inline-block text-[10px] font-mono bg-slate-900 px-2 py-0.5 rounded text-slate-400 border border-slate-800 mt-1">
            Unlocks in {unlockMilestone}
          </span>
        </div>

        <p className="text-xs text-slate-400 leading-relaxed max-w-md">
          {whyLocked}
        </p>

        <div className="bg-emerald-950/15 border border-emerald-900/30 p-3.5 rounded-lg text-[11px] text-slate-300 max-w-md text-left leading-relaxed">
          <span className="font-bold text-emerald-400 block mb-0.5">🎓 Quick Learning Tip:</span>
          You can simulate different employment days inside the **Onboarding Hub** or click the fast-track button below to immediately unlock this category.
        </div>

        <button
          onClick={() => {
            setOnboarding({ currentDayIndex: nextDayIndex });
            addOnboardingPoints(30, `Unlocked: ${unlockMilestone}`);
          }}
          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-sans font-bold text-xs px-5 py-2 rounded transition-all shadow-md cursor-pointer animate-pulse"
        >
          Fast-Track and Unlock Milestone 🔓
        </button>
      </div>
    );
  };

  // Render the current active view panel
  const renderActiveView = () => {
    if (isTabLocked(activeTab)) {
      return renderLockedOverlay(activeTab);
    }

    switch (activeTab) {
      case 'Dashboard':
        return <DashboardView />;
      case 'Mission Control':
        return <MissionControlView />;
      case 'Customers':
        return <CustomersView />;
      case 'Opportunities':
        return <OpportunitiesView />;
      case 'License Intelligence':
        return <LicenseIntelligenceView />;
      case 'Support Signals':
      case 'Engineering Signals':
        return <SignalsWorkspace />;
      case 'Renewals':
        return <RenewalsView />;
      case 'Revenue Leakage':
        return <RevenueLeakageView />;
      case 'AI Copilot':
        return <CopilotView />;
      case 'CRM Integration':
        return <CRMView />;
      case 'Analytics & Leaderboard':
        return <AnalyticsLeaderboardView />;
      case 'Onboarding Hub':
        return <OnboardingHub />;
      case 'Embedded Knowledge Hub':
        return <KnowledgeHub />;
      default:
        return <DashboardView />;
    }
  };

  if (onboarding && onboarding.isFirstLogin) {
    return (
      <div className="h-screen w-screen bg-slate-950 text-slate-100 flex items-center justify-center" id="first-login-wizard-container">
        <OnboardingWizard />
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden font-sans" id="roc-dashboard-shell">
      {/* Sidebar - 1 Column */}
      <Sidebar onOpenCopilot={() => setActiveTab('AI Copilot')} />

      {/* Main Content Workspace - 3 Columns */}
      <div className="flex-1 flex flex-col overflow-hidden h-full relative">
        
        {/* Core Top Navigation Header */}
        <header className="h-14 bg-slate-950 border-b border-slate-900 px-6 flex items-center justify-between z-20">
          
          {/* Breadcrumbs HUD path */}
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-slate-500" />
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">COMMAND_CENTER</span>
            <span className="text-slate-600 font-mono text-xs">/</span>
            <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wide">
              {activeTab}
            </span>
            <span className="text-slate-600 font-mono text-xs">/</span>
            <span className="text-[10px] font-mono font-bold text-amber-500 uppercase tracking-widest bg-amber-950/40 border border-amber-900/30 px-1.5 rounded animate-pulse">
              DAY {onboarding.currentDayIndex}
            </span>
          </div>

          {/* Quick HUD controls */}
          <div className="flex items-center gap-3">
            {/* Interactive Guided Tour trigger */}
            <button
              onClick={() => {
                setIsTourActive(true);
                setCurrentTourStep(0);
              }}
              className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 px-3 py-1.5 rounded text-[11px] font-mono flex items-center gap-1.5 transition-all cursor-pointer"
              title="Start a step-by-step interactive guided tour of this view"
            >
              <GraduationCap className="w-3.5 h-3.5 text-emerald-400 animate-bounce" />
              <span className="hidden md:inline">Guided Tour 🎓</span>
              <span className="md:hidden">Tour</span>
            </button>

            {/* Page Help collapsible Drawer trigger */}
            <button
              onClick={() => setHelpDrawerOpen(!helpDrawerOpen)}
              className={`px-3 py-1.5 rounded text-[11px] font-mono flex items-center gap-1.5 transition-all border cursor-pointer ${
                helpDrawerOpen
                  ? 'bg-emerald-950 border-emerald-800 text-emerald-400 font-bold'
                  : 'bg-slate-900 hover:bg-slate-850 border-slate-800 text-slate-300'
              }`}
              title="Toggle page overview and workflows help drawer"
            >
              <HelpCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden md:inline">Page Guidance 💡</span>
              <span className="md:hidden">Help</span>
            </button>

            {/* Hub shortcut */}
            <button
              onClick={() => setActiveTab('Onboarding Hub')}
              className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 px-3 py-1.5 rounded text-[11px] font-mono flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>Hub ({onboarding.points} XP)</span>
            </button>

            {/* Current user email */}
            <div className="flex items-center gap-2 border-l border-slate-900 pl-4">
              <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                <User className="w-3.5 h-3.5 text-slate-400" />
              </div>
              <div className="hidden lg:block text-left select-none">
                <span className="block text-[10px] font-mono text-slate-400 leading-tight">Operator ID</span>
                <span className="block text-[10px] font-sans font-bold text-slate-300 leading-none">appsecblr@gmail.com</span>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Inner Stage container */}
        <main className="flex-1 overflow-y-auto bg-slate-950/95 p-6 scrollbar-thin scrollbar-thumb-slate-900">
          {/* Proactive sales coach advice banner */}
          <SalesCoachBanner />
          
          {renderActiveView()}
        </main>

        {/* Page Help Side Drawer */}
        <PageHelpDrawer />

        {/* Floating Guided Tour Assistant Overlay */}
        <GuidedWalkthrough />

        {/* Bottom Floating AI Mentor Coach */}
        <AISalesMentor />

      </div>
    </div>
  );
}

export default function App() {
  return (
    <ROCProvider>
      <DashboardShell />
    </ROCProvider>
  );
}
