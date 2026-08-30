import React, { useState } from 'react';
import { useServiceCase } from '../context/ServiceCaseContext';
import { useAuth } from '../context/AuthContext';
import { 
  Search, 
  Filter, 
  Plus, 
  ArrowRight, 
  Clock, 
  Car, 
  AlertCircle, 
  CheckCircle2, 
  ClipboardList, 
  Wrench, 
  Bell, 
  LayoutGrid, 
  List, 
  Sparkles, 
  ChevronRight, 
  ShieldCheck, 
  Building2,
  ShieldAlert,
  User,
  ExternalLink
} from 'lucide-react';
import { CaseStage, ServiceCase } from '../types';
import { SERVICE_CENTRES } from '../data/serviceCentres';

export const CaseDashboard: React.FC = () => {
  const { 
    cases, 
    setSelectedCaseId, 
    searchQuery, 
    setSearchQuery, 
    activeStageFilter, 
    setActiveStageFilter, 
    selectedCentreId, 
    setSelectedCentreId, 
    setShowNewCaseModal, 
    activeRole 
  } = useServiceCase();

  const { currentUser } = useAuth();
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');
  const [filterMyCasesOnly, setFilterMyCasesOnly] = useState<boolean>(false);

  // Filter cases
  const filteredCases = cases.filter((c) => {
    // If customer filtered to their own cases
    if (activeRole === 'customer' && filterMyCasesOnly && currentUser?.customerId) {
      if (c.customer.id !== currentUser.customerId && c.customer.email.toLowerCase() !== currentUser.email.toLowerCase()) {
        return false;
      }
    }

    // Service Centre match
    if (selectedCentreId !== 'ALL' && c.serviceCentreId !== selectedCentreId) {
      return false;
    }

    // Stage filter match
    if (activeStageFilter !== 'ALL' && c.currentStage !== activeStageFilter) {
      return false;
    }

    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchNumber = c.caseNumber.toLowerCase().includes(q);
      const matchCustomer = c.customer.name.toLowerCase().includes(q);
      const matchPlate = c.vehicle.licensePlate.toLowerCase().includes(q);
      const matchVehicle = `${c.vehicle.make} ${c.vehicle.model}`.toLowerCase().includes(q);
      const matchVin = c.vehicle.vin.toLowerCase().includes(q);
      const matchIssue = (c.reportedIssues || '').toLowerCase().includes(q);
      return matchNumber || matchCustomer || matchPlate || matchVehicle || matchVin || matchIssue;
    }

    return true;
  });

  // KPI Metrics Calculation
  const totalActive = cases.filter((c) => c.currentStage !== 'RESOLVED').length;
  const pendingIntake = cases.filter((c) => c.currentStage === 'INTAKE').length;
  const inInspection = cases.filter((c) => c.currentStage === 'INSPECTION_ESTIMATE').length;
  const pendingApproval = cases.filter((c) => c.currentStage === 'CUSTOMER_APPROVAL').length;
  const inExecution = cases.filter((c) => c.currentStage === 'SERVICE_EXECUTION').length;
  const readyPickup = cases.filter((c) => c.currentStage === 'QUALITY_COMPLETION').length;
  const completedCount = cases.filter((c) => c.currentStage === 'RESOLVED').length;

  const STAGES_LIST: { id: CaseStage; label: string; count: number }[] = [
    { id: 'INTAKE', label: '1. Intake', count: pendingIntake },
    { id: 'INSPECTION_ESTIMATE', label: '2. Inspection', count: inInspection },
    { id: 'CUSTOMER_APPROVAL', label: '3. Approval', count: pendingApproval },
    { id: 'SERVICE_EXECUTION', label: '4. In Bay', count: inExecution },
    { id: 'QUALITY_COMPLETION', label: '5. Ready', count: readyPickup },
    { id: 'RESOLVED', label: '6. Closed', count: completedCount },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Role-Specific Portal Greeting Banner */}
      {currentUser && (
        <div className={`p-4 sm:p-5 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs ${
          activeRole === 'customer' 
            ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
            : activeRole === 'service_advisor'
            ? 'bg-blue-50/90 border-blue-200 text-blue-950'
            : activeRole === 'technician'
            ? 'bg-amber-50/90 border-amber-200 text-amber-950'
            : 'bg-purple-50/90 border-purple-200 text-purple-950'
        }`}>
          <div className="flex items-start sm:items-center space-x-3.5">
            <div className={`h-11 w-11 rounded-xl flex items-center justify-center font-bold text-white shadow-md shrink-0 ${
              activeRole === 'customer' 
                ? 'bg-emerald-600'
                : activeRole === 'service_advisor'
                ? 'bg-blue-600'
                : activeRole === 'technician'
                ? 'bg-amber-600'
                : 'bg-purple-700'
            }`}>
              {activeRole === 'customer' && <Car className="w-6 h-6" />}
              {activeRole === 'service_advisor' && <ClipboardList className="w-6 h-6" />}
              {activeRole === 'technician' && <Wrench className="w-6 h-6" />}
              {activeRole === 'manager' && <ShieldAlert className="w-6 h-6" />}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-base sm:text-lg font-extrabold tracking-tight">
                  Welcome, {currentUser.name}
                </h2>
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                  activeRole === 'customer' 
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                    : activeRole === 'service_advisor'
                    ? 'bg-blue-100 text-blue-800 border-blue-300'
                    : activeRole === 'technician'
                    ? 'bg-amber-100 text-amber-800 border-amber-300'
                    : 'bg-purple-100 text-purple-800 border-purple-300'
                }`}>
                  {currentUser.roleTitle} {currentUser.bayNumber ? `• ${currentUser.bayNumber}` : ''}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                {activeRole === 'customer' && 'Manage your vehicle service requests, review inspection diagnostics, and authorize repair estimates.'}
                {activeRole === 'service_advisor' && 'Front-desk triage: Perform 18-point inspections, calculate parts & labor estimates, and route work orders.'}
                {activeRole === 'technician' && `Workshop station: Execute assigned repair orders, log wrench time, and complete diagnostic tests in ${currentUser.bayNumber || 'Bay 02'}.`}
                {activeRole === 'manager' && 'Operations command: Supervise regional SLA compliance, stage bottlenecks, and quality release standards.'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            {activeRole === 'customer' && currentUser.customerId && (
              <button
                type="button"
                onClick={() => setFilterMyCasesOnly(!filterMyCasesOnly)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                  filterMyCasesOnly
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                    : 'bg-white text-emerald-800 border-emerald-300 hover:bg-emerald-100/50'
                }`}
              >
                {filterMyCasesOnly ? '✓ Viewing My Vehicles' : 'Filter My Vehicles'}
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowNewCaseModal(true)}
              className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-lg text-xs font-bold shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{activeRole === 'customer' ? 'Book Service' : 'Raise New Case'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Top Welcome & KPI Metrics Cards */}
      <div>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              Vehicle Service Case Workbasket
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Live case lifecycle pipeline for Urban Fleet Operations service centres.
            </p>
          </div>

          <div className="text-xs text-slate-500 font-medium">
            Showing <span className="font-bold text-slate-900">{filteredCases.length}</span> of {cases.length} cases
          </div>
        </div>

        {/* 5 KPI Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <div
            onClick={() => setActiveStageFilter('ALL')}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
              activeStageFilter === 'ALL'
                ? 'bg-blue-50/80 border-blue-300 ring-2 ring-blue-500/20'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Total Active</span>
            <span className="text-2xl font-black text-slate-900 mt-0.5 block">{totalActive}</span>
            <span className="text-[10px] text-blue-600 font-medium">All Open Cases</span>
          </div>

          <div
            onClick={() => setActiveStageFilter('INTAKE')}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
              activeStageFilter === 'INTAKE'
                ? 'bg-blue-50/80 border-blue-300 ring-2 ring-blue-500/20'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">1. Intake Triage</span>
            <span className="text-2xl font-black text-blue-600 mt-0.5 block">{pendingIntake}</span>
            <span className="text-[10px] text-slate-500">Awaiting Inspection</span>
          </div>

          <div
            onClick={() => setActiveStageFilter('INSPECTION_ESTIMATE')}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
              activeStageFilter === 'INSPECTION_ESTIMATE'
                ? 'bg-blue-50/80 border-blue-300 ring-2 ring-blue-500/20'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">2. In Diagnostics</span>
            <span className="text-2xl font-black text-indigo-600 mt-0.5 block">{inInspection}</span>
            <span className="text-[10px] text-slate-500">Advisor Quoting</span>
          </div>

          <div
            onClick={() => setActiveStageFilter('CUSTOMER_APPROVAL')}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
              activeStageFilter === 'CUSTOMER_APPROVAL'
                ? 'bg-blue-50/80 border-blue-300 ring-2 ring-blue-500/20'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">3. Pending Approval</span>
            <span className="text-2xl font-black text-amber-600 mt-0.5 block">{pendingApproval}</span>
            <span className="text-[10px] text-slate-500">Customer Review</span>
          </div>

          <div
            onClick={() => setActiveStageFilter('SERVICE_EXECUTION')}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
              activeStageFilter === 'SERVICE_EXECUTION'
                ? 'bg-blue-50/80 border-blue-300 ring-2 ring-blue-500/20'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">4. In Service Bay</span>
            <span className="text-2xl font-black text-amber-700 mt-0.5 block">{inExecution}</span>
            <span className="text-[10px] text-slate-500">Technician Active</span>
          </div>

          <div
            onClick={() => setActiveStageFilter('QUALITY_COMPLETION')}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
              activeStageFilter === 'QUALITY_COMPLETION'
                ? 'bg-blue-50/80 border-blue-300 ring-2 ring-blue-500/20'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">5. Ready for Pickup</span>
            <span className="text-2xl font-black text-emerald-600 mt-0.5 block">{readyPickup}</span>
            <span className="text-[10px] text-emerald-700 font-semibold">Notified / QC Done</span>
          </div>
        </div>
      </div>

      {/* Filter Bar & Controls */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search by Case ID (e.g. CAS-1042), Customer, License Plate, VIN, Make/Model..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 text-slate-900"
          />
        </div>

        {/* Stage Filter Buttons */}
        <div className="hidden lg:flex items-center space-x-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
          <button
            onClick={() => setActiveStageFilter('ALL')}
            className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
              activeStageFilter === 'ALL'
                ? 'bg-white text-slate-900 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Stages ({cases.length})
          </button>
          {STAGES_LIST.map((stage) => (
            <button
              key={stage.id}
              onClick={() => setActiveStageFilter(stage.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                activeStageFilter === stage.id
                  ? 'bg-white text-blue-700 shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {stage.label} ({stage.count})
            </button>
          ))}
        </div>

        {/* View Mode Toggle: List vs Kanban */}
        <div className="flex items-center space-x-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
          <button
            onClick={() => setViewMode('list')}
            className={`p-1.5 rounded-md transition-colors ${
              viewMode === 'list' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
            }`}
            title="List View"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('kanban')}
            className={`p-1.5 rounded-md transition-colors ${
              viewMode === 'kanban' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-800'
            }`}
            title="Kanban Board View"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Cases Display: List vs Kanban */}
      {viewMode === 'list' ? (
        /* Tabular List View */
        <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                  <th className="py-3 px-4">Case #</th>
                  <th className="py-3 px-4">Customer & Priority</th>
                  <th className="py-3 px-4">Vehicle Telemetry</th>
                  <th className="py-3 px-4">Service Category & Symptoms</th>
                  <th className="py-3 px-4">Current Stage & Status</th>
                  <th className="py-3 px-4">Quote / Invoice</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredCases.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-10 text-slate-400">
                      No service cases found matching criteria.
                    </td>
                  </tr>
                ) : (
                  filteredCases.map((c) => {
                    return (
                      <tr
                        key={c.id}
                        onClick={() => setSelectedCaseId(c.id)}
                        className="hover:bg-blue-50/50 cursor-pointer transition-colors group"
                      >
                        {/* Case Number & Timestamp */}
                        <td className="py-3.5 px-4 font-semibold">
                          <div className="font-mono font-bold text-blue-600 group-hover:underline">
                            {c.caseNumber}
                          </div>
                          <span className="text-[10px] text-slate-400 block mt-0.5">
                            {new Date(c.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </td>

                        {/* Customer & Priority */}
                        <td className="py-3.5 px-4">
                          <span className="font-bold text-slate-900 block">{c.customer.name}</span>
                          <div className="flex items-center space-x-1.5 mt-0.5">
                            <span
                              className={`text-[9px] font-bold px-1.5 py-0.2 rounded uppercase ${
                                c.priority === 'Urgent'
                                  ? 'bg-rose-100 text-rose-800'
                                  : c.priority === 'Fleet Priority'
                                  ? 'bg-purple-100 text-purple-800'
                                  : 'bg-slate-100 text-slate-600'
                              }`}
                            >
                              {c.priority}
                            </span>
                            <span className="text-[10px] text-slate-500">{c.customer.membershipTier}</span>
                          </div>
                        </td>

                        {/* Vehicle Telemetry */}
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-800">
                            {c.vehicle.year} {c.vehicle.make} {c.vehicle.model}
                          </div>
                          <div className="flex items-center space-x-2 text-[10px] font-mono text-slate-500 mt-0.5">
                            <span className="bg-slate-100 px-1 rounded text-slate-700 font-bold">
                              {c.vehicle.licensePlate}
                            </span>
                            <span>{c.vehicle.mileage.toLocaleString()} mi</span>
                          </div>
                        </td>

                        {/* Service Category & Issue */}
                        <td className="py-3.5 px-4 max-w-xs">
                          <span className="font-semibold text-slate-800 block truncate">
                            {c.serviceCategory}
                          </span>
                          <span className="text-[11px] text-slate-500 block truncate">
                            {c.reportedIssues || 'Scheduled maintenance inspection'}
                          </span>
                        </td>

                        {/* Current Stage & Status */}
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${
                              c.currentStage === 'RESOLVED'
                                ? 'bg-emerald-100 text-emerald-800'
                                : c.currentStage === 'QUALITY_COMPLETION'
                                ? 'bg-purple-100 text-purple-800'
                                : c.currentStage === 'SERVICE_EXECUTION'
                                ? 'bg-amber-100 text-amber-900'
                                : c.currentStage === 'CUSTOMER_APPROVAL'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-slate-100 text-slate-800'
                            }`}
                          >
                            {c.status}
                          </span>
                          <span className="block text-[10px] text-slate-400 mt-0.5">
                            Stage: {c.currentStage}
                          </span>
                        </td>

                        {/* Amount */}
                        <td className="py-3.5 px-4">
                          <span className="font-mono font-bold text-slate-900 text-xs">
                            {c.totalEstimateAmount > 0 ? `$${c.totalEstimateAmount.toFixed(2)}` : 'Estimating...'}
                          </span>
                          {c.approvalStatus === 'Approved' && (
                            <span className="text-[10px] text-emerald-600 block font-semibold">
                              ✓ Approved
                            </span>
                          )}
                        </td>

                        {/* Action Button */}
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCaseId(c.id);
                            }}
                            className="inline-flex items-center space-x-1 text-xs font-bold text-blue-600 hover:text-blue-800 bg-blue-50 group-hover:bg-blue-600 group-hover:text-white px-2.5 py-1 rounded-lg transition-colors"
                          >
                            <span>Open Case</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Kanban Stage Board View */
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 items-start">
          {STAGES_LIST.map((stageItem) => {
            const stageCases = filteredCases.filter((c) => c.currentStage === stageItem.id);

            return (
              <div key={stageItem.id} className="bg-slate-100/80 rounded-xl p-3 border border-slate-200 flex flex-col">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-200">
                  <span className="font-bold text-xs text-slate-800">{stageItem.label}</span>
                  <span className="text-xs font-mono font-bold bg-white text-slate-600 px-1.5 py-0.5 rounded shadow-2xs">
                    {stageCases.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {stageCases.map((c) => (
                    <div
                      key={c.id}
                      onClick={() => setSelectedCaseId(c.id)}
                      className="bg-white p-3 rounded-lg border border-slate-200 shadow-2xs hover:shadow-xs hover:border-blue-400 cursor-pointer transition-all text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-blue-600">{c.caseNumber}</span>
                        <span
                          className={`text-[9px] font-bold px-1 rounded uppercase ${
                            c.priority === 'Urgent' ? 'bg-rose-100 text-rose-800' : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {c.priority}
                        </span>
                      </div>

                      <div className="font-bold text-slate-900 truncate">
                        {c.vehicle.year} {c.vehicle.make} {c.vehicle.model}
                      </div>

                      <div className="text-[11px] text-slate-500 truncate">
                        {c.customer.name}
                      </div>

                      <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10px]">
                        <span className="font-mono font-bold text-slate-700">
                          {c.totalEstimateAmount > 0 ? `$${c.totalEstimateAmount.toFixed(2)}` : 'In Progress'}
                        </span>
                        <span className="text-blue-600 font-semibold flex items-center">
                          Open →
                        </span>
                      </div>
                    </div>
                  ))}

                  {stageCases.length === 0 && (
                    <div className="py-6 text-center text-slate-400 text-[11px]">
                      No cases in this stage
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
