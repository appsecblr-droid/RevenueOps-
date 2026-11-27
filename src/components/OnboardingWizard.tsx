import React, { useState } from 'react';
import { useROC } from '../context/ROCContext';
import { 
  Shield, 
  Sparkles, 
  MapPin, 
  Layers, 
  GraduationCap, 
  Briefcase, 
  Check, 
  Database, 
  Award,
  Zap
} from 'lucide-react';

export const OnboardingWizard: React.FC = () => {
  const { onboarding, setOnboarding, addNotification, addOnboardingPoints } = useROC();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    role: 'Account Executive',
    region: 'AMER',
    businessUnit: 'Cybersecurity',
    productFocus: 'Enterprise Sentinel SKU',
    industryFocus: 'Finance',
    salesExperience: '2-5 years',
    crmExperience: 'Intermediate',
    cybersecExperience: 'Beginner',
    enterpriseExperience: 'Intermediate',
    learningStyle: 'Interactive (teach-by-doing)'
  });

  const updateField = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleComplete = () => {
    setOnboarding({
      ...formData,
      isFirstLogin: false
    });
    // Reward points for completion
    addOnboardingPoints(150, 'GTM Blueprint Configured');
    addNotification(`Welcome aboard! ${formData.role} profile established for ${formData.region}.`);
  };

  const roles = [
    { name: 'Account Executive', desc: 'Owns quota, pipeline generation, and strategic upsells' },
    { name: 'Sales Engineer', desc: 'Leads technical architecture, sizing validation, and POCs' },
    { name: 'Customer Success', desc: 'Focuses on user adoption, health score management, and retention' },
    { name: 'Renewal Specialist', desc: 'Navigates multi-year contracts and avoids commercial churn' },
    { name: 'Support Engineer', desc: 'Triages telemetry spikes, logs, and customer tickets' }
  ];

  const regions = ['AMER', 'EMEA', 'APAC', 'LATAM'];
  const businessUnits = ['Cybersecurity', 'SaaS Utilities', 'Core Infrastructure'];
  const products = [
    'Enterprise Sentinel SKU',
    'DevOps Guardrails v4',
    'Shield License Plus',
    'Cluster Capacity Expansion SKU',
    'Global Sovereign cloud-pack'
  ];
  const industries = ['Finance', 'Healthcare', 'High-Tech', 'Retail', 'Energy & Utilities'];
  const experienceOptions = ['<2 years', '2-5 years', '5-10 years', '10+ years'];
  const levels = ['Beginner', 'Intermediate', 'Advanced'];
  const learningStyles = [
    { name: 'Visual (videos/demos)', desc: 'Learn using video playback and screen walk-throughs' },
    { name: 'Interactive (teach-by-doing)', desc: 'Learn by performing hands-on system sandbox trials' },
    { name: 'Text-based (playbooks/wikis)', desc: 'Learn through written business playbooks and battle cards' }
  ];

  return (
    <div className="fixed inset-0 bg-slate-950 flex items-center justify-center z-50 overflow-y-auto p-4" id="onboarding-wizard-container">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl flex flex-col my-8">
        
        {/* Header HUD banner */}
        <div className="bg-gradient-to-r from-emerald-950/40 via-cyan-950/40 to-slate-900 px-6 py-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <span className="block text-xs font-mono text-slate-400 uppercase tracking-widest leading-none mb-1">Onboarding Simulator</span>
              <h1 className="text-lg font-sans font-bold text-slate-100">Establish GTM Persona Blueprint</h1>
            </div>
          </div>
          <div className="text-right">
            <span className="block text-[10px] font-mono text-slate-500">STEP {step} OF 4</span>
            <div className="flex gap-1 mt-1 justify-end">
              {[1, 2, 3, 4].map(s => (
                <div 
                  key={s} 
                  className={`w-6 h-1 rounded-full transition-all duration-300 ${
                    s <= step ? 'bg-emerald-500' : 'bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 p-6 md:p-8 space-y-6 overflow-y-auto max-h-[60vh] scrollbar-thin scrollbar-thumb-slate-800">
          
          {step === 1 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="border-b border-slate-800/60 pb-3">
                <h2 className="text-base font-sans font-semibold text-slate-200">What GTM role do you operate in?</h2>
                <p className="text-xs text-slate-400">Your layout, widgets, and playbooks will align with this persona.</p>
              </div>
              <div className="space-y-2.5">
                {roles.map(r => (
                  <button
                    key={r.name}
                    onClick={() => updateField('role', r.name)}
                    className={`w-full text-left p-3.5 rounded-lg border transition-all flex items-start gap-3 group ${
                      formData.role === r.name
                        ? 'bg-slate-800/70 border-emerald-500/80 text-slate-100 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-850'
                    }`}
                  >
                    <div className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                      formData.role === r.name ? 'border-emerald-500 bg-emerald-500' : 'border-slate-700'
                    }`}>
                      {formData.role === r.name && <Check className="w-2.5 h-2.5 text-slate-950 stroke-[3]" />}
                    </div>
                    <div>
                      <span className="block text-xs font-semibold">{r.name}</span>
                      <span className="block text-[11px] text-slate-400 mt-0.5 group-hover:text-slate-300">{r.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-800/60 pb-3">
                <h2 className="text-base font-sans font-semibold text-slate-200">Target Segment & Geography</h2>
                <p className="text-xs text-slate-400">Sizing alerts and telemetry to your focus market.</p>
              </div>

              {/* Region */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">1. Operational Region</label>
                <div className="grid grid-cols-4 gap-2">
                  {regions.map(r => (
                    <button
                      key={r}
                      onClick={() => updateField('region', r)}
                      className={`p-2.5 rounded border text-xs font-mono font-medium transition-all ${
                        formData.region === r
                          ? 'bg-slate-800 border-emerald-500 text-emerald-400'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* BU */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">2. Assigned Business Unit</label>
                <div className="grid grid-cols-3 gap-2">
                  {businessUnits.map(b => (
                    <button
                      key={b}
                      onClick={() => updateField('businessUnit', b)}
                      className={`p-2.5 rounded border text-xs transition-all ${
                        formData.businessUnit === b
                          ? 'bg-slate-800 border-emerald-500 text-slate-200 font-medium'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Focus */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">3. Primary Product / SKU Focus</label>
                <div className="space-y-1.5">
                  {products.map(p => (
                    <button
                      key={p}
                      onClick={() => updateField('productFocus', p)}
                      className={`w-full text-left p-2.5 px-3 rounded border text-xs transition-all flex items-center justify-between ${
                        formData.productFocus === p
                          ? 'bg-slate-800 border-emerald-500 text-emerald-400 font-medium'
                          : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <span>{p}</span>
                      {formData.productFocus === p && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-800/60 pb-3">
                <h2 className="text-base font-sans font-semibold text-slate-200">Domain & Experience Background</h2>
                <p className="text-xs text-slate-400">Help the AI Sales Mentor calibrate explanations to your proficiency.</p>
              </div>

              {/* Experience Matrix */}
              <div className="space-y-4">
                {/* Sales Experience */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-slate-800/40 pb-4">
                  <div>
                    <span className="block text-xs font-semibold text-slate-300">Sales Experience</span>
                    <span className="block text-[11px] text-slate-400 mt-0.5">Years in enterprise business</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 justify-end">
                    {experienceOptions.map(opt => (
                      <button
                        key={opt}
                        onClick={() => updateField('salesExperience', opt)}
                        className={`px-2.5 py-1.5 rounded border text-[11px] transition-all ${
                          formData.salesExperience === opt
                            ? 'bg-slate-800 border-emerald-500 text-slate-200 font-medium'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Cyber Exp */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-slate-800/40 pb-4">
                  <div>
                    <span className="block text-xs font-semibold text-slate-300">Cybersecurity Concepts</span>
                    <span className="block text-[11px] text-slate-400 mt-0.5">Sovereignty, sentinel SKU mechanics</span>
                  </div>
                  <div className="flex gap-1.5 justify-end">
                    {levels.map(lvl => (
                      <button
                        key={lvl}
                        onClick={() => updateField('cybersecExperience', lvl)}
                        className={`px-3 py-1.5 rounded border text-[11px] transition-all ${
                          formData.cybersecExperience === lvl
                            ? 'bg-slate-800 border-emerald-500 text-slate-200 font-medium'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* CRM Exp */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-slate-800/40 pb-4">
                  <div>
                    <span className="block text-xs font-semibold text-slate-300">CRM & Pipeline Tools</span>
                    <span className="block text-[11px] text-slate-400 mt-0.5">Salesforce, syncing mechanisms</span>
                  </div>
                  <div className="flex gap-1.5 justify-end">
                    {levels.map(lvl => (
                      <button
                        key={lvl}
                        onClick={() => updateField('crmExperience', lvl)}
                        className={`px-3 py-1.5 rounded border text-[11px] transition-all ${
                          formData.crmExperience === lvl
                            ? 'bg-slate-800 border-emerald-500 text-slate-200 font-medium'
                            : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-slate-800/60 pb-3">
                <h2 className="text-base font-sans font-semibold text-slate-200">How do you prefer to learn?</h2>
                <p className="text-xs text-slate-400">Tailoring interactive guidelines and suggested hub lessons.</p>
              </div>

              <div className="space-y-3">
                {learningStyles.map(style => (
                  <button
                    key={style.name}
                    onClick={() => updateField('learningStyle', style.name)}
                    className={`w-full text-left p-4 rounded-lg border transition-all flex items-start gap-3 group ${
                      formData.learningStyle === style.name
                        ? 'bg-slate-800/70 border-emerald-500/80 text-slate-100 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)]'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-850'
                    }`}
                  >
                    <div className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center transition-all ${
                      formData.learningStyle === style.name ? 'border-emerald-500 bg-emerald-500' : 'border-slate-700'
                    }`}>
                      {formData.learningStyle === style.name && <Check className="w-2.5 h-2.5 text-slate-950 stroke-[3]" />}
                    </div>
                    <div>
                      <span className="block text-xs font-semibold">{style.name}</span>
                      <span className="block text-[11px] text-slate-400 mt-0.5 group-hover:text-slate-300">{style.desc}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="bg-emerald-950/20 border border-emerald-900/40 rounded-lg p-4 space-y-2 text-slate-300 text-xs">
                <div className="flex items-center gap-1.5 text-emerald-400 font-semibold font-mono text-[11px] uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Personalization Active</span>
                </div>
                <p className="leading-relaxed text-[11px]">
                  Setting up **{formData.role}** dashboard. Your interactive product walkthrough is prepared.
                  Day 1 features are pre-unlocked. Week 2 features unlock automatically based on tasks completed.
                </p>
              </div>
            </div>
          )}

        </div>

        {/* Footer actions */}
        <div className="bg-slate-950 px-6 py-4 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={() => setStep(prev => Math.max(1, prev - 1))}
            disabled={step === 1}
            className={`text-xs font-medium font-sans px-4 py-2 rounded transition-all ${
              step === 1 
                ? 'text-slate-600 cursor-not-allowed' 
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            Back
          </button>

          {step < 4 ? (
            <button
              onClick={() => setStep(prev => prev + 1)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-sans font-semibold px-5 py-2 rounded-md transition-all flex items-center gap-1.5"
            >
              <span>Continue</span>
              <Zap className="w-3.5 h-3.5 text-amber-400" />
            </button>
          ) : (
            <button
              onClick={handleComplete}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-sans font-bold px-6 py-2 rounded-md transition-all shadow-[0_0_15px_rgba(16,185,129,0.25)]"
            >
              Start Productive Operations 🎓
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
