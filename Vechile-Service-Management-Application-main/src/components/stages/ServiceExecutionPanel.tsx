import React, { useState } from 'react';
import { ServiceCase, TechnicianTask } from '../../types';
import { useServiceCase } from '../../context/ServiceCaseContext';
import { 
  Wrench, 
  CheckCircle2, 
  Clock, 
  Play, 
  AlertTriangle, 
  UserCheck, 
  Send, 
  Sparkles,
  Layers,
  CheckSquare
} from 'lucide-react';
import { TECHNICIANS } from '../../data/serviceCentres';

interface ServiceExecutionPanelProps {
  serviceCase: ServiceCase;
}

export const ServiceExecutionPanel: React.FC<ServiceExecutionPanelProps> = ({ serviceCase }) => {
  const { 
    assignTechnician, 
    updateTaskStatus, 
    completeServiceExecution,
    activeRole 
  } = useServiceCase();

  const [selectedTech, setSelectedTech] = useState<string>(
    serviceCase.assignedTechnicianName || TECHNICIANS[0].name
  );
  const [selectedBay, setSelectedBay] = useState<string>(
    serviceCase.bayNumber || 'Bay 02 (Standard Lift)'
  );
  const [diagnosticNotes, setDiagnosticNotes] = useState<string>(
    serviceCase.technicianDiagnosticNotes || ''
  );

  const tasks = serviceCase.technicianTasks || [];
  const completedTasks = tasks.filter((t) => t.status === 'completed');
  const inProgressTasks = tasks.filter((t) => t.status === 'in_progress');
  const progressPercent = tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0;

  const handleAssign = () => {
    assignTechnician(serviceCase.id, selectedTech, selectedBay);
  };

  const handleCompleteAllAndAdvance = () => {
    completeServiceExecution(serviceCase.id, diagnosticNotes || 'All work completed to OEM specifications. Fasteners torqued.');
  };

  const handleToggleTask = (task: TechnicianTask) => {
    let nextStatus: 'pending' | 'in_progress' | 'completed' = 'in_progress';
    if (task.status === 'pending') nextStatus = 'in_progress';
    else if (task.status === 'in_progress') nextStatus = 'completed';
    else if (task.status === 'completed') nextStatus = 'pending';

    updateTaskStatus(
      serviceCase.id, 
      task.id, 
      nextStatus, 
      task.actualMinutes || task.estimatedMinutes
    );
  };

  return (
    <div className="space-y-6">
      {/* Execution Station Banner */}
      <div className="bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-200 text-xs font-bold uppercase tracking-wider">
            <Wrench className="w-4 h-4" />
            <span>Stage 4: Service Execution & Technician Bay Station</span>
          </div>
          <h2 className="text-xl font-black mt-1">Work Order Execution & Task Tracking</h2>
          <p className="text-xs text-amber-100 mt-0.5">
            Assign certified technician, execute work order checklist in bay, and record parts torque and diagnostic notes.
          </p>
        </div>

        {/* Live Bay & Tech status */}
        <div className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-xl p-3 text-right min-w-[170px]">
          <span className="text-[10px] uppercase font-bold text-amber-200 block">Assigned Workstation</span>
          <span className="text-sm font-black text-white block">
            {serviceCase.assignedTechnicianName || 'Pending Assignment'}
          </span>
          <span className="text-[11px] text-amber-100 font-mono block">
            {serviceCase.bayNumber || 'Unassigned Bay'}
          </span>
        </div>
      </div>

      {/* Assignment & Dispatch Controls */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 mb-4">
          <div className="flex items-center space-x-2">
            <UserCheck className="w-4 h-4 text-blue-600" />
            <h3 className="font-bold text-sm text-slate-900">Technician & Service Bay Assignment</h3>
          </div>
          <button
            onClick={handleAssign}
            className="text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-lg shadow-2xs transition-colors"
          >
            Update Assignment
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block text-slate-500 mb-1 font-semibold">Lead Technician:</label>
            <select
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-medium text-slate-800 focus:bg-white"
            >
              {TECHNICIANS.map((tech) => (
                <option key={tech.id} value={tech.name}>
                  {tech.name} ({tech.title.split(' ')[0]} - {tech.status})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-slate-500 mb-1 font-semibold">Service Bay Number:</label>
            <select
              value={selectedBay}
              onChange={(e) => setSelectedBay(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 font-medium text-slate-800 focus:bg-white"
            >
              <option value="Bay 01 (Quick Service Lube)">Bay 01 (Quick Service Lube)</option>
              <option value="Bay 02 (Standard 2-Post Lift)">Bay 02 (Standard 2-Post Lift)</option>
              <option value="Bay 03 (Alignment & Suspension Bay)">Bay 03 (Alignment & Suspension Bay)</option>
              <option value="Bay 04 (Heavy Duty Truck Lift)">Bay 04 (Heavy Duty Truck Lift)</option>
              <option value="Bay 05 (Diagnostic & Electrical)">Bay 05 (Diagnostic & Electrical)</option>
              <option value="Bay 06 (EV & Hybrid Certified Station)">Bay 06 (EV & Hybrid Certified Station)</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-500 mb-1 font-semibold">Service Commencement Time:</label>
            <div className="bg-slate-100 p-2 rounded-lg font-mono text-slate-700 text-xs">
              {serviceCase.serviceStartDate 
                ? new Date(serviceCase.serviceStartDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : 'Commenced on Assignment'}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Technician Task Execution Checklist */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 mb-4">
          <div className="flex items-center space-x-2">
            <CheckSquare className="w-5 h-5 text-amber-600" />
            <div>
              <h3 className="font-bold text-sm text-slate-900">Work Order Task Checklist</h3>
              <p className="text-xs text-slate-500">
                Click any task to advance status (Pending → In Progress → Completed)
              </p>
            </div>
          </div>

          {/* Progress percentage pill */}
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-slate-700">Completion Progress:</span>
            <div className="w-28 bg-slate-200 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-amber-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <span className="text-xs font-mono font-bold text-amber-700">{progressPercent}%</span>
          </div>
        </div>

        {tasks.length === 0 ? (
          <div className="text-center py-8 bg-slate-50 rounded-lg text-xs text-slate-500">
            No specific tasks generated. Work is in general servicing mode.
          </div>
        ) : (
          <div className="space-y-2.5">
            {tasks.map((task, index) => {
              const isCompleted = task.status === 'completed';
              const isInProgress = task.status === 'in_progress';
              const isFlagged = task.status === 'flagged';

              return (
                <div
                  key={task.id}
                  className={`p-3.5 rounded-lg border text-xs transition-all flex flex-wrap items-center justify-between gap-3 ${
                    isCompleted
                      ? 'bg-emerald-50/50 border-emerald-200 text-emerald-950'
                      : isInProgress
                      ? 'bg-amber-50/70 border-amber-300 text-amber-950 ring-1 ring-amber-400'
                      : isFlagged
                      ? 'bg-rose-50 border-rose-300 text-rose-950'
                      : 'bg-slate-50/80 border-slate-200 text-slate-800'
                  }`}
                >
                  <div className="flex items-start space-x-3 flex-1 min-w-[240px]">
                    <button
                      onClick={() => handleToggleTask(task)}
                      className={`mt-0.5 w-6 h-6 rounded-md flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${
                        isCompleted
                          ? 'bg-emerald-600 text-white'
                          : isInProgress
                          ? 'bg-amber-600 text-white animate-pulse'
                          : 'bg-white border border-slate-300 text-slate-400 hover:border-slate-500'
                      }`}
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : isInProgress ? (
                        <Play className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        index + 1
                      )}
                    </button>

                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-bold text-slate-900 text-xs">{task.title}</span>
                        <span className="text-[10px] font-semibold text-slate-500 uppercase bg-slate-200/70 px-1.5 py-0.2 rounded">
                          {task.category}
                        </span>
                      </div>
                      <div className="flex items-center space-x-3 mt-1 text-[11px] text-slate-500">
                        <span>Est: {task.estimatedMinutes} mins</span>
                        {task.actualMinutes && (
                          <span className="font-semibold text-slate-700">
                            Actual: {task.actualMinutes} mins
                          </span>
                        )}
                        {task.completedAt && (
                          <span className="text-emerald-700 font-medium">
                            Completed @ {new Date(task.completedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Status Badges & Quick Action Buttons */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleToggleTask(task)}
                      className={`px-3 py-1 rounded-md text-[11px] font-bold border transition-colors ${
                        isCompleted
                          ? 'bg-emerald-600 text-white border-emerald-700'
                          : isInProgress
                          ? 'bg-amber-600 text-white border-amber-700'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                      }`}
                    >
                      {isCompleted
                        ? 'Done ✓'
                        : isInProgress
                        ? 'In Progress ⏳'
                        : 'Start Task ▶'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Technician Diagnostic Notes & Findings */}
        <div className="mt-5 pt-4 border-t border-slate-100">
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Technician Service Bay Execution Notes & Measurements:
          </label>
          <textarea
            rows={3}
            value={diagnosticNotes}
            onChange={(e) => setDiagnosticNotes(e.target.value)}
            placeholder="e.g. Torqued caliper mounting bolts to 108 lb-ft. Reset ECU brake maintenance counter. Re-checked fluid level..."
            className="w-full text-xs p-2.5 border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {/* Advance to Quality Control Action Button */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            {completedTasks.length} of {tasks.length} tasks completed
          </span>

          <button
            onClick={handleCompleteAllAndAdvance}
            className="flex items-center space-x-2 bg-amber-600 hover:bg-amber-700 text-white px-5 py-2.5 rounded-lg text-xs font-bold shadow-sm transition-all active:scale-95"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Mark Bay Work Completed & Send to QC Inspection</span>
          </button>
        </div>
      </div>
    </div>
  );
};
