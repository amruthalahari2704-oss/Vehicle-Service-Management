import React from 'react';
import { CaseStage, ServiceCase } from '../types';
import { 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  ShieldAlert, 
  ChevronRight,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useServiceCase } from '../context/ServiceCaseContext';

interface CaseLifecycleStepperProps {
  serviceCase: ServiceCase;
}

const STAGES: { stage: CaseStage; stepNumber: number; label: string; shortDesc: string }[] = [
  { stage: 'INTAKE', stepNumber: 1, label: '1. Request Intake', shortDesc: 'Capture & Triage' },
  { stage: 'INSPECTION_ESTIMATE', stepNumber: 2, label: '2. Inspection & Estimate', shortDesc: 'Multi-point Check' },
  { stage: 'CUSTOMER_APPROVAL', stepNumber: 3, label: '3. Customer Approval', shortDesc: 'Digital Sign-off' },
  { stage: 'SERVICE_EXECUTION', stepNumber: 4, label: '4. Service Execution', shortDesc: 'Bay Repair Tasks' },
  { stage: 'QUALITY_COMPLETION', stepNumber: 5, label: '5. Quality & Notice', shortDesc: 'QC & Pickup Alert' },
  { stage: 'RESOLVED', stepNumber: 6, label: '6. Resolved / Closed', shortDesc: 'Delivery & CSAT' },
];

export const CaseLifecycleStepper: React.FC<CaseLifecycleStepperProps> = ({ serviceCase }) => {
  const { jumpToStage, activeRole } = useServiceCase();

  const currentStageIndex = STAGES.findIndex((s) => s.stage === serviceCase.currentStage);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-4 mb-5">
      {/* Top Meta Line: Case Number, SLA, Status */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <span className="font-mono font-black text-slate-900 text-base bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-200">
              {serviceCase.caseNumber}
            </span>
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                serviceCase.priority === 'Urgent'
                  ? 'bg-rose-100 text-rose-800 border border-rose-200'
                  : serviceCase.priority === 'Fleet Priority'
                  ? 'bg-purple-100 text-purple-800 border border-purple-200'
                  : 'bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              {serviceCase.priority} Priority
            </span>
          </div>

          <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>

          <div className="text-xs text-slate-600 font-medium hidden sm:flex items-center space-x-1.5">
            <span className="font-semibold text-slate-900">{serviceCase.vehicle.year} {serviceCase.vehicle.make} {serviceCase.vehicle.model}</span>
            <span className="text-slate-400 font-mono">({serviceCase.vehicle.licensePlate})</span>
          </div>
        </div>

        {/* SLA and Status indicators */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1.5 text-xs bg-amber-50 text-amber-800 px-2.5 py-1 rounded-lg border border-amber-200 font-medium">
            <Clock className="w-3.5 h-3.5 text-amber-600" />
            <span>SLA Target: <strong>{serviceCase.slaTargetHours}h</strong></span>
          </div>

          <div className="px-3 py-1 rounded-lg text-xs font-bold bg-blue-600 text-white shadow-2xs">
            {serviceCase.status}
          </div>
        </div>
      </div>

      {/* Pega Chevron Workflow Progression Bar */}
      <div className="mt-3 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
        {STAGES.map((s, index) => {
          const isPast = index < currentStageIndex;
          const isCurrent = index === currentStageIndex;
          const isFuture = index > currentStageIndex;

          return (
            <button
              key={s.stage}
              onClick={() => jumpToStage(serviceCase.id, s.stage)}
              title={`Click to jump/review stage: ${s.label}`}
              className={`text-left p-2.5 rounded-lg border transition-all relative overflow-hidden group ${
                isCurrent
                  ? 'bg-blue-600 text-white border-blue-700 shadow-md ring-2 ring-blue-500/30'
                  : isPast
                  ? 'bg-emerald-50 text-emerald-950 border-emerald-200 hover:bg-emerald-100/70'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 opacity-80'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    isCurrent ? 'text-blue-100' : isPast ? 'text-emerald-700' : 'text-slate-400'
                  }`}
                >
                  Stage {s.stepNumber}
                </span>

                {isPast && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                {isCurrent && (
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                  </span>
                )}
              </div>

              <div className="font-bold text-xs leading-tight truncate">
                {s.label.split('. ')[1]}
              </div>
              <div
                className={`text-[10px] mt-0.5 truncate ${
                  isCurrent ? 'text-blue-100' : isPast ? 'text-emerald-800 font-medium' : 'text-slate-400'
                }`}
              >
                {s.shortDesc}
              </div>

              {/* Hover indicator to switch stage for testing */}
              <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            </button>
          );
        })}
      </div>

      {/* Stage Controller Quick Helper */}
      <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200/80">
        <span className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          <span>Active Case Lifecycle Stage: <strong>{STAGES[currentStageIndex]?.label}</strong></span>
        </span>
        <span className="hidden sm:inline text-slate-400">
          Tip: You can click any stage chevron above to test and inspect different phases of the lifecycle.
        </span>
      </div>
    </div>
  );
};
