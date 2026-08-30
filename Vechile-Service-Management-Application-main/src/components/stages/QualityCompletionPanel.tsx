import React, { useState } from 'react';
import { ServiceCase } from '../../types';
import { useServiceCase } from '../../context/ServiceCaseContext';
import { 
  ShieldCheck, 
  Send, 
  CheckCircle2, 
  FileText, 
  MessageSquare, 
  Mail, 
  Printer, 
  Sparkles, 
  Car,
  BellRing,
  ArrowRight
} from 'lucide-react';
import { SERVICE_ADVISORS, SERVICE_CENTRES } from '../../data/serviceCentres';

interface QualityCompletionPanelProps {
  serviceCase: ServiceCase;
}

export const QualityCompletionPanel: React.FC<QualityCompletionPanelProps> = ({ serviceCase }) => {
  const { passQcAndNotify, jumpToStage, activeRole } = useServiceCase();

  const [qcInspector, setQcInspector] = useState<string>(
    serviceCase.qcInspectorName || SERVICE_ADVISORS[0].name
  );
  const [qcRoadTestPassed, setQcRoadTestPassed] = useState<boolean>(true);
  const [qcTorqueVerified, setQcTorqueVerified] = useState<boolean>(true);
  const [qcCleanlinessPassed, setQcCleanlinessPassed] = useState<boolean>(true);
  const [qcDiagnosticCleared, setQcDiagnosticCleared] = useState<boolean>(true);

  const isQcPassed = serviceCase.qcChecklistComplete || serviceCase.status === 'Ready for Pickup';
  const serviceCentre = SERVICE_CENTRES.find((s) => s.id === serviceCase.serviceCentreId) || SERVICE_CENTRES[0];

  const handlePassQcAndNotify = () => {
    passQcAndNotify(serviceCase.id, qcInspector);
  };

  return (
    <div className="space-y-6">
      {/* QC Banner */}
      <div
        className={`rounded-xl p-5 shadow-xs flex flex-wrap items-center justify-between gap-4 ${
          isQcPassed
            ? 'bg-emerald-50 border border-emerald-200 text-emerald-950'
            : 'bg-gradient-to-r from-purple-600 to-indigo-700 text-white'
        }`}
      >
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span className={isQcPassed ? 'text-emerald-700' : 'text-purple-200'}>
              Stage 5: Quality Assurance & Automated Customer Notification
            </span>
          </div>
          <h2 className="text-xl font-bold mt-1">
            {isQcPassed ? 'Vehicle Verified & Ready for Pickup' : 'Post-Service Quality Control Sign-Off'}
          </h2>
          <p className={`text-xs mt-0.5 ${isQcPassed ? 'text-emerald-700' : 'text-purple-100'}`}>
            {isQcPassed
              ? `Automated completion notice dispatched to ${serviceCase.customer.name} via ${serviceCase.customer.preferredChannel}.`
              : 'Conduct final safety verification, road test, and trigger automated omnichannel customer pickup notice.'}
          </p>
        </div>

        {isQcPassed ? (
          <div className="flex items-center space-x-2 bg-emerald-600 text-white px-4 py-2 rounded-xl shadow-xs font-bold text-xs">
            <CheckCircle2 className="w-4 h-4" />
            <span>Ready for Customer Handover</span>
          </div>
        ) : (
          <button
            onClick={handlePassQcAndNotify}
            className="flex items-center space-x-2 bg-white text-purple-900 hover:bg-purple-50 px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all active:scale-95"
          >
            <BellRing className="w-4 h-4 text-purple-600" />
            <span>Pass QC & Notify Customer</span>
          </button>
        )}
      </div>

      {/* QC Verification Checklist */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 mb-4">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-purple-600" />
            <div>
              <h3 className="font-bold text-sm text-slate-900">Final Quality Control Sign-Off Checkpoints</h3>
              <p className="text-xs text-slate-500">Must be verified before releasing vehicle to customer</p>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-500">Sign-off Inspector:</span>
            <select
              value={qcInspector}
              onChange={(e) => setQcInspector(e.target.value)}
              disabled={isQcPassed}
              className="bg-slate-100 border border-slate-300 rounded-lg px-2.5 py-1 text-slate-800 font-semibold"
            >
              {SERVICE_ADVISORS.map((sa) => (
                <option key={sa.id} value={sa.name}>
                  {sa.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <label
            className={`p-3.5 rounded-lg border flex items-center space-x-3 cursor-pointer transition-colors ${
              qcRoadTestPassed ? 'bg-emerald-50/50 border-emerald-300' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <input
              type="checkbox"
              checked={qcRoadTestPassed}
              onChange={(e) => setQcRoadTestPassed(e.target.checked)}
              disabled={isQcPassed}
              className="w-4 h-4 text-purple-600 rounded"
            />
            <div>
              <span className="font-bold text-slate-900 block">Road Test & Brake Bedding Validation</span>
              <span className="text-slate-500 text-[11px]">Dynamic driving test at 30-55 mph; straight tracking verified.</span>
            </div>
          </label>

          <label
            className={`p-3.5 rounded-lg border flex items-center space-x-3 cursor-pointer transition-colors ${
              qcTorqueVerified ? 'bg-emerald-50/50 border-emerald-300' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <input
              type="checkbox"
              checked={qcTorqueVerified}
              onChange={(e) => setQcTorqueVerified(e.target.checked)}
              disabled={isQcPassed}
              className="w-4 h-4 text-purple-600 rounded"
            />
            <div>
              <span className="font-bold text-slate-900 block">Wheel Lug Nuts & Caliper Pin Torque Check</span>
              <span className="text-slate-500 text-[11px]">Calibrated torque wrench verification to OEM spec.</span>
            </div>
          </label>

          <label
            className={`p-3.5 rounded-lg border flex items-center space-x-3 cursor-pointer transition-colors ${
              qcCleanlinessPassed ? 'bg-emerald-50/50 border-emerald-300' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <input
              type="checkbox"
              checked={qcCleanlinessPassed}
              onChange={(e) => setQcCleanlinessPassed(e.target.checked)}
              disabled={isQcPassed}
              className="w-4 h-4 text-purple-600 rounded"
            />
            <div>
              <span className="font-bold text-slate-900 block">Vehicle Cleanliness & Protective Cover Removal</span>
              <span className="text-slate-500 text-[11px]">Floor mats cleaned, seat plastic and steering film removed.</span>
            </div>
          </label>

          <label
            className={`p-3.5 rounded-lg border flex items-center space-x-3 cursor-pointer transition-colors ${
              qcDiagnosticCleared ? 'bg-emerald-50/50 border-emerald-300' : 'bg-slate-50 border-slate-200'
            }`}
          >
            <input
              type="checkbox"
              checked={qcDiagnosticCleared}
              onChange={(e) => setQcDiagnosticCleared(e.target.checked)}
              disabled={isQcPassed}
              className="w-4 h-4 text-purple-600 rounded"
            />
            <div>
              <span className="font-bold text-slate-900 block">OBD-II DTC Scan & Service Reminder Reset</span>
              <span className="text-slate-500 text-[11px]">Zero active DTC error codes; dashboard interval updated.</span>
            </div>
          </label>
        </div>
      </div>

      {/* Automated Omnichannel Notification Preview & Delivery Log */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 mb-4">
          <MessageSquare className="w-5 h-5 text-blue-600" />
          <div>
            <h3 className="font-bold text-sm text-slate-900">Automated Customer Notification Engine</h3>
            <p className="text-xs text-slate-500">
              Pega Notification Broker automatically fires SMS & Email upon QC sign-off
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* SMS Notification Simulator */}
          <div className="bg-slate-900 text-white rounded-xl p-4 text-xs font-mono border border-slate-800 shadow-md">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-[11px] text-emerald-400 font-sans font-bold">
              <span className="flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5" />
                AUTOMATED SMS DISPATCH
              </span>
              <span>To: {serviceCase.customer.phone}</span>
            </div>
            <div className="mt-3 p-3 bg-slate-800 rounded-lg text-slate-200 text-xs leading-relaxed font-sans">
              "Hi {serviceCase.customer.name}, your {serviceCase.vehicle.year} {serviceCase.vehicle.make} {serviceCase.vehicle.model} ({serviceCase.vehicle.licensePlate}) is ready for pickup at {serviceCentre.name}. Total amount: ${serviceCase.totalEstimateAmount.toFixed(2)}. Pickup anytime today before 8:00 PM. Case: {serviceCase.caseNumber}."
            </div>
            <div className="mt-2 text-[10px] text-slate-400 flex justify-between font-sans">
              <span>Trigger: Event:QC_PASSED</span>
              <span>Status: {isQcPassed ? 'Delivered ✓✓' : 'Armed & Ready'}</span>
            </div>
          </div>

          {/* Email Notification Simulator */}
          <div className="bg-slate-50 rounded-xl p-4 text-xs border border-slate-200">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 text-[11px] text-blue-700 font-bold">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                EMAIL INVOICE DISPATCH
              </span>
              <span>To: {serviceCase.customer.email}</span>
            </div>
            <div className="mt-2 space-y-1 text-slate-700">
              <p className="font-bold text-slate-900">
                Subject: Service Complete - Invoice {serviceCase.invoiceNumber || 'INV-2026-8812'}
              </p>
              <p className="text-[11px] text-slate-600 pt-1">
                Dear {serviceCase.customer.name}, all authorized repair tasks have been completed and passed our 4-point quality inspection. Your itemized receipt and digital service history are ready.
              </p>
              <div className="pt-2 flex items-center justify-between text-[11px] font-semibold text-slate-800">
                <span>Location: {serviceCentre.address}</span>
                <span className="text-blue-600 font-bold">${serviceCase.totalEstimateAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action button to trigger or advance to pickup */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>Invoice Number: <strong>{serviceCase.invoiceNumber || 'Auto-generated on QC'}</strong></span>
          </div>

          {!isQcPassed ? (
            <button
              onClick={handlePassQcAndNotify}
              className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-lg text-xs font-bold shadow-sm transition-all active:scale-95"
            >
              <Send className="w-4 h-4" />
              <span>Complete Quality Sign-off & Dispatch Notice</span>
            </button>
          ) : (
            <button
              onClick={() => jumpToStage(serviceCase.id, 'RESOLVED')}
              className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg text-xs font-bold shadow-sm transition-all active:scale-95"
            >
              <span>Proceed to Vehicle Handover & CSAT Rating</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
