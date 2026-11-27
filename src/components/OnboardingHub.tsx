import React, { useState } from 'react';
import { useROC } from '../context/ROCContext';
import { 
  Award, 
  GraduationCap, 
  BookOpen, 
  CheckCircle, 
  ChevronRight, 
  TrendingUp, 
  Users, 
  Search, 
  Play, 
  RefreshCw,
  BarChart2,
  Lock,
  Calendar,
  Layers,
  Sparkles,
  Bookmark,
  UserCheck
} from 'lucide-react';

export const OnboardingHub: React.FC = () => {
  const { onboarding, setOnboarding, resetOnboarding, addNotification, addOnboardingPoints } = useROC();
  const [activeSubTab, setActiveSubTab] = useState<'rep' | 'manager'>('rep');

  // Interactive Tutorials setup
  const tutorials = [
    { id: 'create-opp', title: 'Create & Sync First Opportunity', points: 40, desc: 'Practice qualifying telemetry and pushing to Salesforce CRM', tab: 'Opportunities' },
    { id: 'review-alert', title: 'Review Concurrent Usage Burst Alert', points: 30, desc: 'Inspect high-priority customer alerts in the Signals Workspace', tab: 'Support Signals' },
    { id: 'license-calc', title: 'Run Core Pricing Sizing', points: 30, desc: 'Size Sentinel cluster capacity in the licensing calculator tool', tab: 'Embedded Knowledge Hub' },
    { id: 'custom-twin', title: 'Investigate Customer Digital Twin', points: 40, desc: 'Analyze active container expansion and ACV correlation', tab: 'Customers' }
  ];

  const milestones = [
    { title: 'Day 1 Core Foundations', days: 'Day 1', desc: 'Dashboard, Customers, Signals, Copilot & CRM. Understand telemetry and core signals.', status: onboarding.currentDayIndex >= 1 ? 'active' : 'locked' },
    { title: 'Week 2 Sales Growth & Intel', days: 'Week 2', desc: 'Opportunities, License Intelligence, Leakage Analytics & Leaderboards. Focus on pipeline.', status: onboarding.currentDayIndex >= 2 ? 'active' : 'locked' },
    { title: 'Week 3 Executive Advanced Strategy', days: 'Week 3', desc: 'Mission Control, AI Forecasting and Advanced Global Expansion Map. Close large scale deals.', status: onboarding.currentDayIndex >= 3 ? 'active' : 'locked' }
  ];

  const competencies = [
    { name: 'Telemetry Analysis & Digital Twin Sizing', score: onboarding.completedTutorials.includes('custom-twin') ? 85 : 45 },
    { name: 'Licensing & SKU Packaging Rules', score: onboarding.completedTutorials.includes('license-calc') ? 90 : 35 },
    { name: 'Support Signal Triggers & CRM Alignment', score: onboarding.completedTutorials.includes('create-opp') ? 80 : 50 },
    { name: 'Enterprise Cybersecurity Pitching', score: onboarding.completedLessons.length > 2 ? 85 : 40 }
  ];

  const availableBadges = [
    { id: 'onboarding-completed', name: 'GTM Blueprint Certified', desc: 'Configured role persona details', requirement: 'Complete onboarding wizard', active: !onboarding.isFirstLogin },
    { id: 'pipeline-builder', name: 'CRM Integration Master', desc: 'Synced first expansion lead to CRM', requirement: 'Complete CRM Sync Tutorial', active: onboarding.completedTutorials.includes('create-opp') },
    { id: 'telemetry-whisperer', name: 'Sizing Maestro', desc: 'Calibrated core pricing structure', requirement: 'Run core pricing calculator', active: onboarding.completedTutorials.includes('license-calc') },
    { id: 'deep-learner', name: 'Knowledge Enthusiast', desc: 'Saved 3+ playbooks and resources', requirement: 'Interact and save resources to Hub', active: onboarding.savedPlaybooks.length >= 2 }
  ];

  // Mock team stats for Manager Dashboard
  const teamReps = [
    { name: 'Elena Rostova', role: 'Account Executive', region: 'APAC', progress: 85, readiness: 'Ready', gap: 'Licensing Rules' },
    { name: 'Oliver Hansen', role: 'Account Executive', region: 'LATAM', progress: 60, readiness: 'On Track', gap: 'Telemetry Sizing' },
    { name: 'Marcus Vance', role: 'Sales Engineer', region: 'EMEA', progress: 95, readiness: 'Ready', gap: 'None' },
    { name: 'Roshan K. (You)', role: onboarding.role, region: onboarding.region, progress: onboarding.onboardingScore > 200 ? 90 : 40, readiness: onboarding.onboardingScore > 200 ? 'Ready' : 'In Progress', gap: onboarding.completedTutorials.length < 3 ? 'CRM Workflows' : 'None' }
  ];

  const mostSearchedTopics = [
    { topic: 'unlicensed usage compliance', searches: 48, category: 'Licensing' },
    { topic: 'Sentinel SKU high-throughput pricing', searches: 36, category: 'Pricing' },
    { topic: 'Aqua Sec competitive battle cards', searches: 29, category: 'Competitors' },
    { topic: 'SE technical engagement guide', searches: 22, category: 'Collaboration' }
  ];

  const handleSimulateDay = (dayIndex: number) => {
    setOnboarding({ currentDayIndex: dayIndex });
    const dayLabel = dayIndex === 1 ? 'Day 1' : dayIndex === 2 ? 'Week 2' : 'Week 3';
    addNotification(`Progressive Learning: Simulated milestone shifted to ${dayLabel}.`);
    addOnboardingPoints(30, `Milestone Explorer: ${dayLabel}`);
  };

  const calculateReadinessScore = () => {
    let score = 25; // baseline
    if (!onboarding.isFirstLogin) score += 20;
    score += onboarding.completedTutorials.length * 12;
    score += onboarding.completedLessons.length * 5;
    score += onboarding.savedPlaybooks.length * 3;
    return Math.min(100, score);
  };

  return (
    <div className="space-y-6 animate-fadeIn" id="onboarding-hub-view">
      
      {/* Upper header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-5">
        <div>
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block mb-1">LEARNING_OPERATIONS</span>
          <h1 className="text-xl font-sans font-bold text-slate-100 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-emerald-400" />
            <span>Onboarding Command Hub</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Tracking your GTM proficiency, learning modules, saved playbooks, and team readiness indexes.
          </p>
        </div>

        {/* Tab selector and resets */}
        <div className="flex items-center gap-3">
          <div className="bg-slate-900 border border-slate-800 rounded p-1 flex">
            <button
              onClick={() => setActiveSubTab('rep')}
              className={`px-3 py-1.5 rounded text-xs transition-all flex items-center gap-1.5 ${
                activeSubTab === 'rep'
                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 font-medium'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>My Learning Profile</span>
            </button>
            <button
              onClick={() => setActiveSubTab('manager')}
              className={`px-3 py-1.5 rounded text-xs transition-all flex items-center gap-1.5 ${
                activeSubTab === 'manager'
                  ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/20 font-medium'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Manager Analytics</span>
            </button>
          </div>

          <button
            onClick={resetOnboarding}
            className="border border-slate-800 bg-slate-900 text-slate-400 hover:text-slate-200 p-2 rounded text-xs flex items-center gap-1 transition-all h-full"
            title="Reset All Onboarding Progress"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      {activeSubTab === 'rep' ? (
        <>
          {/* Main Grid: Stats & Interactive Roadmap */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column: Stats & Competencies (2 spans) */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Profile Card & Readiness Score */}
              <div className="bg-slate-900/60 border border-slate-900 rounded-xl p-5 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-2 space-y-3 border-b md:border-b-0 md:border-r border-slate-800 pb-4 md:pb-0 md:pr-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center border-2 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                      <span className="text-base font-bold text-emerald-400">RK</span>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-100">Roshan K.</h3>
                      <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <span className="font-mono text-[10px] uppercase bg-slate-800 px-1.5 py-0.5 rounded text-slate-300 border border-slate-750">
                          {onboarding.role}
                        </span>
                        <span className="text-slate-600">•</span>
                        <span>{onboarding.region} Region</span>
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="bg-slate-950/40 p-2.5 rounded border border-slate-850">
                      <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">Onboarding XP</span>
                      <span className="block text-base font-bold text-slate-200 mt-0.5">{onboarding.onboardingScore} XP</span>
                    </div>
                    <div className="bg-slate-950/40 p-2.5 rounded border border-slate-850">
                      <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-wider">Style Focus</span>
                      <span className="block text-[11px] font-medium text-emerald-400 truncate mt-1">{onboarding.learningStyle}</span>
                    </div>
                  </div>
                </div>

                {/* Circular / Large percentage display for readiness */}
                <div className="text-center space-y-1.5">
                  <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Estimated Readiness</span>
                  <div className="relative inline-flex items-center justify-center">
                    {/* Ring UI */}
                    <div className="w-24 h-24 rounded-full border-4 border-slate-800 flex items-center justify-center">
                      <span className="text-2xl font-black text-slate-100">{calculateReadinessScore()}%</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-sans text-slate-400 block mt-1">Target quota readiness index</span>
                </div>
              </div>

              {/* Competencies Progress Bars */}
              <div className="bg-slate-900/40 border border-slate-900 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Functional GTM Competencies</h3>
                  <span className="text-[10px] text-slate-500">Recalculates based on tutorials</span>
                </div>
                <div className="space-y-4">
                  {competencies.map((comp, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-300 font-medium">{comp.name}</span>
                        <span className="font-mono text-slate-400">{comp.score}%</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-900">
                        <div 
                          className={`h-full transition-all duration-500 rounded-full ${
                            comp.score >= 80 ? 'bg-emerald-500' : comp.score >= 50 ? 'bg-cyan-500' : 'bg-slate-700'
                          }`}
                          style={{ width: `${comp.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sandbox Guided Tutorials (Teach-by-doing) */}
              <div className="bg-slate-900/40 border border-slate-900 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Interactive Hands-On Tutorials</h3>
                  <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-900/60 px-1.5 rounded">Teach-by-doing</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1.5">
                  {tutorials.map(tut => {
                    const isDone = onboarding.completedTutorials.includes(tut.id);
                    return (
                      <div 
                        key={tut.id} 
                        className={`p-3.5 rounded-lg border transition-all ${
                          isDone 
                            ? 'bg-slate-950/60 border-slate-850 text-slate-400' 
                            : 'bg-slate-900/80 border-slate-800 hover:border-slate-750 text-slate-200'
                        }`}
                      >
                        <div className="flex justify-between items-start gap-2">
                          <span className="block text-xs font-semibold leading-tight">{tut.title}</span>
                          <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded shrink-0 font-bold ${
                            isDone ? 'bg-slate-900 text-slate-500' : 'bg-emerald-950/60 text-emerald-400 border border-emerald-900/30'
                          }`}>
                            {isDone ? 'COMPLETED' : `+${tut.points} XP`}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1">{tut.desc}</p>
                        
                        <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-800/40">
                          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Target tab: {tut.tab}</span>
                          {isDone ? (
                            <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold">
                              <CheckCircle className="w-3.5 h-3.5 stroke-[2.5]" />
                              <span>Done</span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5 text-[10px] text-emerald-400 hover:text-emerald-300 cursor-pointer font-semibold">
                              <span>Practice Task</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Right Column: Progressive Lock & Badges (1 span) */}
            <div className="space-y-6">
              
              {/* Day/Week Milestone Simulator */}
              <div className="bg-slate-900/40 border border-slate-900 rounded-xl p-5 space-y-4">
                <div>
                  <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">Onboarding Day Simulator</h3>
                  <p className="text-[11px] text-slate-400 leading-snug">
                    Simulate Day 1, Week 2, or Week 3 of your employment to test the **Progressive Feature Unlock** system!
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-1.5 bg-slate-950 p-1 rounded border border-slate-850">
                  {[1, 2, 3].map(dayIdx => (
                    <button
                      key={dayIdx}
                      onClick={() => handleSimulateDay(dayIdx)}
                      className={`py-2 rounded text-xs font-mono transition-all ${
                        onboarding.currentDayIndex === dayIdx
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 font-bold'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {dayIdx === 1 ? 'Day 1' : dayIdx === 2 ? 'Week 2' : 'Week 3'}
                    </button>
                  ))}
                </div>

                <div className="space-y-3 pt-2">
                  {milestones.map((milestone, i) => (
                    <div 
                      key={i}
                      className={`p-3 rounded-lg border transition-all ${
                        milestone.status === 'active'
                          ? 'bg-slate-900 border-slate-800'
                          : 'bg-slate-950/80 border-slate-900 opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="block text-xs font-bold text-slate-200">{milestone.title}</span>
                        {milestone.status === 'active' ? (
                          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                        ) : (
                          <Lock className="w-3.5 h-3.5 text-slate-600" />
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1 leading-normal">{milestone.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements Badges */}
              <div className="bg-slate-900/40 border border-slate-900 rounded-xl p-5 space-y-4">
                <div className="border-b border-slate-800 pb-2">
                  <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Achievements & Credentials</h3>
                </div>
                <div className="space-y-3.5">
                  {availableBadges.map(badge => (
                    <div 
                      key={badge.id}
                      className={`flex gap-3 items-start transition-all ${
                        badge.active ? 'opacity-100' : 'opacity-40 select-none'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 ${
                        badge.active 
                          ? 'bg-gradient-to-tr from-emerald-500/10 to-cyan-500/10 border-emerald-500/20 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.1)]'
                          : 'bg-slate-950 border-slate-900 text-slate-600'
                      }`}>
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-slate-200">{badge.name}</span>
                          {badge.active && (
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                          )}
                        </div>
                        <span className="block text-[10px] text-slate-400 mt-0.5">{badge.desc}</span>
                        <span className="block text-[9px] text-slate-500 font-mono mt-0.5">Req: {badge.requirement}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </>
      ) : (
        <>
          {/* Manager Analytics View */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column (2 spans): Team Onboarding Progress */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* Team completion roster */}
              <div className="bg-slate-900/40 border border-slate-900 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Team Onboarding Progress Tracker</h3>
                  <span className="text-xs text-slate-400">4 Active Reps</span>
                </div>

                <div className="space-y-4 pt-1.5">
                  {teamReps.map((rep, idx) => (
                    <div key={idx} className="bg-slate-950/40 p-4 rounded-lg border border-slate-850 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                      <div className="md:col-span-1.5 flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
                          <UserCheck className="w-4 h-4 text-cyan-400" />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-slate-200">{rep.name}</span>
                          <span className="block text-[10px] text-slate-500">{rep.role} • {rep.region}</span>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-mono text-slate-400">
                          <span>Modules Done</span>
                          <span>{rep.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden border border-slate-800">
                          <div 
                            className="h-full bg-cyan-500 rounded-full"
                            style={{ width: `${rep.progress}%` }}
                          />
                        </div>
                      </div>

                      <div className="text-center md:text-left text-xs">
                        <span className="block text-[9px] font-mono text-slate-500 uppercase">Coaching Gap</span>
                        <span className="block font-medium text-rose-400 mt-0.5">{rep.gap}</span>
                      </div>

                      <div className="text-right">
                        <span className={`inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          rep.readiness === 'Ready' 
                            ? 'bg-emerald-950/60 border border-emerald-900 text-emerald-400'
                            : 'bg-amber-950/60 border border-amber-900 text-amber-400'
                        }`}>
                          {rep.readiness}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Learning Adoption Metrics Chart Placeholder */}
              <div className="bg-slate-900/40 border border-slate-900 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Weekly Feature Adoption Levels</h3>
                  <span className="text-[10px] text-slate-500">Telemetry cross-checks</span>
                </div>
                
                <div className="grid grid-cols-3 gap-4 pt-2">
                  <div className="bg-slate-950/40 p-4 rounded-lg border border-slate-850 text-center space-y-1">
                    <span className="block text-2xl font-extrabold text-cyan-400">92%</span>
                    <span className="block text-xs text-slate-300 font-semibold">CRM Sync Feature</span>
                    <span className="block text-[10px] text-slate-500 leading-normal mt-1">Rep integration efficiency score</span>
                  </div>
                  <div className="bg-slate-950/40 p-4 rounded-lg border border-slate-850 text-center space-y-1">
                    <span className="block text-2xl font-extrabold text-emerald-400">84%</span>
                    <span className="block text-xs text-slate-300 font-semibold">Signals Conversion</span>
                    <span className="block text-[10px] text-slate-500 leading-normal mt-1">Percent converting alerts to pipe</span>
                  </div>
                  <div className="bg-slate-950/40 p-4 rounded-lg border border-slate-850 text-center space-y-1">
                    <span className="block text-2xl font-extrabold text-amber-400">45%</span>
                    <span className="block text-xs text-slate-300 font-semibold">Pricing Tool Usage</span>
                    <span className="block text-[10px] text-slate-500 leading-normal mt-1">High priority knowledge focus gap</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column (1 span): Most Searched Topics */}
            <div className="space-y-6">
              
              <div className="bg-slate-900/40 border border-slate-900 rounded-xl p-5 space-y-4">
                <div className="border-b border-slate-800 pb-2">
                  <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Most Searched GTM Topics</h3>
                  <p className="text-[10px] text-slate-500 leading-tight mt-1">Indicates widespread knowledge gaps</p>
                </div>
                
                <div className="space-y-3 pt-1">
                  {mostSearchedTopics.map((search, idx) => (
                    <div key={idx} className="p-3 bg-slate-950 rounded border border-slate-850 flex justify-between items-center">
                      <div>
                        <span className="block text-xs font-bold text-slate-300">"{search.topic}"</span>
                        <span className="block text-[9px] text-slate-500 font-mono mt-0.5 uppercase">Category: {search.category}</span>
                      </div>
                      <div className="text-right">
                        <span className="block text-xs font-bold text-cyan-400">{search.searches}</span>
                        <span className="block text-[8px] text-slate-500 uppercase tracking-wider">Inquiries</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-cyan-950/20 border border-cyan-900/40 rounded-lg p-3.5 text-slate-300 text-[11px] leading-relaxed">
                  <span className="block text-xs font-semibold text-cyan-400 mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Manager Actionable Coaching</span>
                  </span>
                  Reps are searching heavily for **compliance guidelines**. Recommend running a team huddle regarding **unlicensed usage audit mechanics** this Wednesday.
                </div>
              </div>

            </div>

          </div>
        </>
      )}

    </div>
  );
};
