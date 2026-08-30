import React from 'react';
import { useServiceCase } from '../context/ServiceCaseContext';
import { CaseLifecycleStepper } from './CaseLifecycleStepper';
import { IntakeStagePanel } from './stages/IntakeStagePanel';
import { InspectionEstimatePanel } from './stages/InspectionEstimatePanel';
import { CustomerApprovalPanel } from './stages/CustomerApprovalPanel';
import { ServiceExecutionPanel } from './stages/ServiceExecutionPanel';
import { QualityCompletionPanel } from './stages/QualityCompletionPanel';
import { ResolvedDeliveryPanel } from './stages/ResolvedDeliveryPanel';
import { CaseSidebarTabs } from './CaseSidebarTabs';
import { ArrowLeft, Car, Clock, ShieldCheck, MapPin } from 'lucide-react';
import { SERVICE_CENTRES } from '../data/serviceCentres';

export const CaseDetailView: React.FC = () => {
  const { selectedCase, setSelectedCaseId } = useServiceCase();

  if (!selectedCase) return null;

  const serviceCentre = SERVICE_CENTRES.find((s) => s.id === selectedCase.serviceCentreId) || SERVICE_CENTRES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Top Header Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={() => setSelectedCaseId(null)}
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 bg-white hover:bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg shadow-2xs transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Case Dashboard</span>
        </button>

        <div className="flex items-center space-x-3 text-xs text-slate-600 font-medium">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            {serviceCentre.name}
          </span>
          <span className="text-slate-300">•</span>
          <span>Created {new Date(selectedCase.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      {/* Pega-style Visual Chevron Workflow Stepper */}
      <CaseLifecycleStepper serviceCase={selectedCase} />

      {/* Main 2-Column Workbench Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Stage-Specific Action Panel (8 cols) */}
        <div className="lg:col-span-8">
          {selectedCase.currentStage === 'INTAKE' && (
            <IntakeStagePanel serviceCase={selectedCase} />
          )}
          {selectedCase.currentStage === 'INSPECTION_ESTIMATE' && (
            <InspectionEstimatePanel serviceCase={selectedCase} />
          )}
          {selectedCase.currentStage === 'CUSTOMER_APPROVAL' && (
            <CustomerApprovalPanel serviceCase={selectedCase} />
          )}
          {selectedCase.currentStage === 'SERVICE_EXECUTION' && (
            <ServiceExecutionPanel serviceCase={selectedCase} />
          )}
          {selectedCase.currentStage === 'QUALITY_COMPLETION' && (
            <QualityCompletionPanel serviceCase={selectedCase} />
          )}
          {selectedCase.currentStage === 'RESOLVED' && (
            <ResolvedDeliveryPanel serviceCase={selectedCase} />
          )}
        </div>

        {/* Right Column: Case Sidebar (4 cols) */}
        <div className="lg:col-span-4 sticky top-24">
          <CaseSidebarTabs serviceCase={selectedCase} />
        </div>
      </div>
    </div>
  );
};
