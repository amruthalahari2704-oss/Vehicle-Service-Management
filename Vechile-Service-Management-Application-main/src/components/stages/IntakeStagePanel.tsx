import React from 'react';
import { ServiceCase } from '../../types';
import { useServiceCase } from '../../context/ServiceCaseContext';
import { 
  FileText, 
  Car, 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  Clock, 
  AlertCircle, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { SERVICE_CENTRES } from '../../data/serviceCentres';

interface IntakeStagePanelProps {
  serviceCase: ServiceCase;
}

export const IntakeStagePanel: React.FC<IntakeStagePanelProps> = ({ serviceCase }) => {
  const { jumpToStage, activeRole } = useServiceCase();

  const serviceCentre = SERVICE_CENTRES.find((s) => s.id === serviceCase.serviceCentreId) || SERVICE_CENTRES[0];

  return (
    <div className="space-y-5">
      {/* Stage Header Info Banner */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4.5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100/80 px-2 py-0.5 rounded">
              Stage 1: Request Intake & Triage
            </span>
            <span className="text-xs text-slate-500">Case ID: {serviceCase.caseNumber}</span>
          </div>
          <h2 className="text-lg font-bold text-slate-900 mt-1">Vehicle Service Request Details</h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Customer reported vehicle symptoms and scheduled appointment at {serviceCentre.name}.
          </p>
        </div>

        {/* Action Button to advance to Inspection */}
        <button
          onClick={() => jumpToStage(serviceCase.id, 'INSPECTION_ESTIMATE')}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-sm transition-all"
        >
          <span>Begin Multi-Point Inspection</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Customer & Scheduling Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 mb-4">
            <User className="w-4 h-4 text-blue-600" />
            <h3 className="font-bold text-sm text-slate-900">Customer & Contact Information</h3>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-500 block">Customer Name</span>
              <span className="font-bold text-slate-900 text-sm">{serviceCase.customer.name}</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="text-slate-500 block">Phone</span>
                <span className="font-medium text-slate-800 flex items-center gap-1 mt-0.5">
                  <Phone className="w-3 h-3 text-slate-400" />
                  {serviceCase.customer.phone}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Email</span>
                <span className="font-medium text-slate-800 flex items-center gap-1 mt-0.5 truncate">
                  <Mail className="w-3 h-3 text-slate-400" />
                  {serviceCase.customer.email}
                </span>
              </div>
            </div>

            <div>
              <span className="text-slate-500 block">Account Tier & Communication</span>
              <div className="flex items-center space-x-2 mt-1">
                <span className="bg-purple-50 text-purple-700 font-bold px-2 py-0.5 rounded border border-purple-200">
                  {serviceCase.customer.membershipTier}
                </span>
                <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded border border-slate-200">
                  Notify via {serviceCase.customer.preferredChannel}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <span className="text-slate-500 block">Service Centre Assignment</span>
              <span className="font-medium text-slate-800 flex items-center gap-1.5 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                {serviceCentre.name} ({serviceCentre.address})
              </span>
            </div>
          </div>
        </div>

        {/* Vehicle Information Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 mb-4">
            <Car className="w-4 h-4 text-blue-600" />
            <h3 className="font-bold text-sm text-slate-900">Vehicle Specifications</h3>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-slate-500 block">Make / Model</span>
              <span className="font-bold text-slate-900 text-sm">
                {serviceCase.vehicle.year} {serviceCase.vehicle.make} {serviceCase.vehicle.model}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">License Plate</span>
              <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 inline-block mt-0.5">
                {serviceCase.vehicle.licensePlate}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">VIN</span>
              <span className="font-mono text-slate-700 text-[11px] truncate block mt-0.5">
                {serviceCase.vehicle.vin}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Current Odometer</span>
              <span className="font-semibold text-slate-900 mt-0.5 block">
                {serviceCase.vehicle.mileage.toLocaleString()} miles
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Powertrain</span>
              <span className="font-medium text-slate-800 mt-0.5 block">
                {serviceCase.vehicle.fuelType} • {serviceCase.vehicle.transmission}
              </span>
            </div>
            <div>
              <span className="text-slate-500 block">Drop-off Mode</span>
              <span className="font-medium text-slate-800 mt-0.5 block">
                {serviceCase.customerDropoffType}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Reported Symptoms & Service Scope */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 mb-4">
          <AlertCircle className="w-4 h-4 text-amber-600" />
          <h3 className="font-bold text-sm text-slate-900">Service Category & Customer Reported Symptoms</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="md:col-span-1 bg-slate-50 p-3.5 rounded-lg border border-slate-200">
            <span className="text-slate-500 block">Requested Service Package</span>
            <span className="font-bold text-slate-900 text-sm mt-1 block">
              {serviceCase.serviceCategory}
            </span>
            <span className="text-[11px] text-slate-500 mt-2 block">
              Preferred Date: <strong>{serviceCase.customerPreferredDate}</strong>
            </span>
          </div>

          <div className="md:col-span-2 bg-amber-50/60 p-3.5 rounded-lg border border-amber-200/80">
            <span className="text-amber-900 font-bold block mb-1">Customer Description of Issue</span>
            <p className="text-slate-800 text-xs leading-relaxed">
              "{serviceCase.reportedIssues || 'Routine servicing requested with standard checkups.'}"
            </p>
          </div>
        </div>

        {/* Pega Automation Note */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span className="flex items-center gap-1 text-emerald-700 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Automatic Case Intake Confirmation & Tracking Link Dispatched to Customer
          </span>
          <span>SLA Clock Active (Target: {serviceCase.slaTargetHours} Hours)</span>
        </div>
      </div>
    </div>
  );
};
