import React, { useState } from 'react';
import { useServiceCase } from '../context/ServiceCaseContext';
import { 
  X, 
  Database, 
  Workflow, 
  Cpu, 
  CheckCircle2, 
  Layers, 
  Key, 
  Clock, 
  UserCheck, 
  Bot, 
  ChevronRight,
  ShieldCheck,
  Zap,
  ArrowRight
} from 'lucide-react';
import { PEGA_CASE_STAGES, PEGA_DATA_MODEL_ENTITIES } from '../data/dataModelDefinition';

export const DataModelExplorer: React.FC = () => {
  const { showDataModelModal, setShowDataModelModal } = useServiceCase();
  const [activeTab, setActiveTab] = useState<'lifecycle' | 'datamodel' | 'automations'>('lifecycle');
  const [selectedEntityId, setSelectedEntityId] = useState<string>(PEGA_DATA_MODEL_ENTITIES[0].id);

  if (!showDataModelModal) return null;

  const selectedEntity = PEGA_DATA_MODEL_ENTITIES.find((e) => e.id === selectedEntityId) || PEGA_DATA_MODEL_ENTITIES[0];

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-5xl w-full shadow-2xl border border-slate-200 overflow-hidden my-6 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-5 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-xs">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base font-extrabold tracking-tight">
                  Pega Platform™ Architecture & Specifications
                </h2>
                <span className="bg-blue-500/20 text-blue-300 text-[10px] font-bold px-2 py-0.5 rounded border border-blue-500/30">
                  Case Management & Data Modeling
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                Urban Fleet Operations Vehicle Servicing Case Type & Relational Schema
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowDataModelModal(false)}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center border-b border-slate-200 bg-slate-50 px-6 pt-3 gap-2 text-xs font-semibold shrink-0">
          <button
            onClick={() => setActiveTab('lifecycle')}
            className={`pb-3 px-3 flex items-center space-x-2 border-b-2 transition-all ${
              activeTab === 'lifecycle'
                ? 'border-blue-600 text-blue-600 font-bold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Workflow className="w-4 h-4" />
            <span>Case Lifecycle Designer (Stages & Steps)</span>
          </button>

          <button
            onClick={() => setActiveTab('datamodel')}
            className={`pb-3 px-3 flex items-center space-x-2 border-b-2 transition-all ${
              activeTab === 'datamodel'
                ? 'border-blue-600 text-blue-600 font-bold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Database className="w-4 h-4" />
            <span>Data Model Schema & Classes</span>
          </button>

          <button
            onClick={() => setActiveTab('automations')}
            className={`pb-3 px-3 flex items-center space-x-2 border-b-2 transition-all ${
              activeTab === 'automations'
                ? 'border-blue-600 text-blue-600 font-bold'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>Business Logic & Automation Engine</span>
          </button>
        </div>

        {/* Content Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 text-xs space-y-6">
          
          {/* TAB 1: CASE LIFECYCLE DESIGNER */}
          {activeTab === 'lifecycle' && (
            <div className="space-y-6">
              <div className="bg-blue-50/80 p-4 rounded-xl border border-blue-200 text-slate-800 leading-relaxed">
                <p className="font-bold text-slate-900 mb-1">
                  Pega Case Lifecycle Definition: UrbanFleet-Work-VehicleService
                </p>
                <p className="text-[11px] text-slate-600">
                  Standard 6-stage lifecycle modeling customer request intake, multi-point advisor inspection, customer estimate authorization, technician bay execution, QC sign-off with automated omnichannel notifications, and vehicle delivery resolution.
                </p>
              </div>

              {/* Lifecycle Stage Cards Pipeline */}
              <div className="space-y-4">
                {PEGA_CASE_STAGES.map((stage) => (
                  <div
                    key={stage.id}
                    className="bg-white rounded-xl border border-slate-200 p-4.5 shadow-2xs space-y-3"
                  >
                    {/* Stage Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                      <div className="flex items-center space-x-2">
                        <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs">
                          {stage.number}
                        </span>
                        <h3 className="font-bold text-sm text-slate-900">{stage.name}</h3>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                            stage.pegaStageType === 'Resolution'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-blue-50 text-blue-700'
                          }`}
                        >
                          {stage.pegaStageType} Stage
                        </span>
                      </div>

                      <div className="text-[11px] text-slate-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-amber-600" />
                        <span>SLA Goal: <strong>{stage.sla.goal}</strong></span>
                      </div>
                    </div>

                    <p className="text-slate-600 text-[11px]">{stage.description}</p>

                    {/* Step Breakdown */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-1">
                      {stage.steps.map((step, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-50 p-3 rounded-lg border border-slate-200/80 space-y-1.5"
                        >
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="font-bold text-slate-500 uppercase">Step {idx + 1}</span>
                            <span
                              className={`px-1.5 py-0.2 rounded font-semibold ${
                                step.stepType.includes('Automated')
                                  ? 'bg-purple-100 text-purple-800'
                                  : 'bg-slate-200 text-slate-700'
                              }`}
                            >
                              {step.stepType.split(' / ')[0]}
                            </span>
                          </div>

                          <div className="font-bold text-slate-900 text-xs">{step.name}</div>
                          <p className="text-[11px] text-slate-600 leading-snug">{step.description}</p>
                          
                          <div className="pt-1 border-t border-slate-200/60 text-[10px] text-blue-700 font-medium">
                            Assigned: {step.assignedTo}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Automation triggers */}
                    <div className="pt-2 flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span className="font-bold text-slate-500">Automated Smart Actions:</span>
                      {stage.automations.map((auto, aIdx) => (
                        <span
                          key={aIdx}
                          className="bg-purple-50 text-purple-800 px-2 py-0.5 rounded border border-purple-200 text-[10px] font-medium"
                        >
                          ⚡ {auto}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: DATA MODEL SCHEMA & CLASSES */}
          {activeTab === 'datamodel' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Left: Entities List (4 cols) */}
              <div className="md:col-span-4 space-y-2">
                <span className="font-bold text-slate-900 block mb-2">Pega Data Classes & Entities</span>
                {PEGA_DATA_MODEL_ENTITIES.map((ent) => (
                  <button
                    key={ent.id}
                    onClick={() => setSelectedEntityId(ent.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      selectedEntityId === ent.id
                        ? 'bg-blue-50 border-blue-400 text-blue-900 shadow-2xs font-bold'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="font-bold text-xs">{ent.name}</div>
                    <div className="font-mono text-[10px] text-slate-400 mt-0.5 truncate">
                      {ent.pegaClass}
                    </div>
                    <div className="text-[10px] text-slate-500 mt-1 flex items-center justify-between">
                      <span>PK: {ent.primaryKey.split(' ')[0]}</span>
                      <span>{ent.fields.length} Properties</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Right: Selected Entity Properties Table (8 cols) */}
              <div className="md:col-span-8 bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-4">
                <div>
                  <div className="flex items-center space-x-2">
                    <h3 className="font-bold text-base text-slate-900">{selectedEntity.name}</h3>
                    <span className="font-mono text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-300">
                      {selectedEntity.pegaClass}
                    </span>
                  </div>
                  <p className="text-slate-600 text-xs mt-1">{selectedEntity.description}</p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                        <th className="py-2.5 px-3">Property Name</th>
                        <th className="py-2.5 px-3">Pega Data Type</th>
                        <th className="py-2.5 px-3">Required</th>
                        <th className="py-2.5 px-3">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selectedEntity.fields.map((f, fIdx) => (
                        <tr key={fIdx} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3 font-mono font-bold text-blue-700">
                            .{f.name}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-slate-600 text-[11px]">
                            {f.pegaType}
                          </td>
                          <td className="py-2.5 px-3">
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${
                                f.required ? 'bg-rose-50 text-rose-700' : 'text-slate-400'
                              }`}
                            >
                              {f.required ? 'Required' : 'Optional'}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-slate-700 text-[11px]">
                            {f.description}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: BUSINESS LOGIC & AUTOMATION ENGINE */}
          {activeTab === 'automations' && (
            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="font-bold text-sm text-slate-900 block">
                  Pega Business Rules & Automated Decision Tables
                </span>
                <p className="text-slate-600 text-xs leading-relaxed">
                  The application automates operational flow using rule-based routing, service level agreements (SLAs), and event-driven omnichannel notification brokers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-2">
                  <div className="flex items-center space-x-2 text-blue-600 font-bold text-xs">
                    <Zap className="w-4 h-4" />
                    <span>Automated SLA Escalation Matrix</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    <li>• <strong>Urgent Cases:</strong> 4-Hour Goal SLA. Alert sent to Lead Advisor after 2h idle.</li>
                    <li>• <strong>Fleet Corporate Accounts:</strong> 8-Hour Same-Day SLA. Dedicated heavy-duty bay routing.</li>
                    <li>• <strong>Standard Service:</strong> 24-Hour SLA. Automated customer status SMS every 4h.</li>
                  </ul>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs space-y-2">
                  <div className="flex items-center space-x-2 text-purple-600 font-bold text-xs">
                    <Bot className="w-4 h-4" />
                    <span>Notification Broker Triggers</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    <li>• <strong>On Intake:</strong> Instant SMS/Email confirmation with tracking URL.</li>
                    <li>• <strong>On Estimate:</strong> Itemized quote dispatch with digital authorization link.</li>
                    <li>• <strong>On QC Pass:</strong> Ready-for-pickup SMS with invoice summary and bay location.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-[11px] text-slate-500 font-mono">
            Urban Fleet Operations • Pega Platform™ Version 8.8+ Compatible
          </span>
          <button
            onClick={() => setShowDataModelModal(false)}
            className="bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2 rounded-lg text-xs"
          >
            Close Architecture View
          </button>
        </div>
      </div>
    </div>
  );
};
