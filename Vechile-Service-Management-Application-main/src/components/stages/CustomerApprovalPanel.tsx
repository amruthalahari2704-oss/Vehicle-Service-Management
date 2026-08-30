import React, { useState } from 'react';
import { ServiceCase } from '../../types';
import { useServiceCase } from '../../context/ServiceCaseContext';
import { 
  CheckCircle2, 
  XCircle, 
  FileCheck, 
  PenTool, 
  ShieldCheck, 
  Clock, 
  AlertTriangle,
  Info,
  DollarSign,
  Lock,
  ArrowRight
} from 'lucide-react';

interface CustomerApprovalPanelProps {
  serviceCase: ServiceCase;
}

export const CustomerApprovalPanel: React.FC<CustomerApprovalPanelProps> = ({ serviceCase }) => {
  const { submitCustomerApproval, activeRole } = useServiceCase();

  // Selected items initialized to all mandatory items + pre-approved optional items
  const [selectedItemIds, setSelectedItemIds] = useState<string[]>(() => {
    return serviceCase.estimateLineItems
      .filter((i) => i.isMandatory || i.isApproved)
      .map((i) => i.id);
  });

  const [signatureName, setSignatureName] = useState<string>(
    serviceCase.customerSignature || serviceCase.customer.name
  );
  const [approvalNotes, setApprovalNotes] = useState<string>(
    serviceCase.customerApprovalNotes || ''
  );
  const [rejectionReason, setRejectionReason] = useState<string>('');
  const [agreedTerms, setAgreedTerms] = useState<boolean>(true);
  const [showRejectDialog, setShowRejectDialog] = useState<boolean>(false);

  // Dynamic cost calculation based on customer selections
  const activeItems = serviceCase.estimateLineItems.filter((i) =>
    selectedItemIds.includes(i.id)
  );

  const partsTotal = activeItems
    .filter((i) => i.type === 'part')
    .reduce((sum, i) => sum + i.total, 0);

  const laborTotal = activeItems
    .filter((i) => i.type === 'labor')
    .reduce((sum, i) => sum + i.total, 0);

  const feesTotal = activeItems
    .filter((i) => i.type !== 'part' && i.type !== 'labor')
    .reduce((sum, i) => sum + i.total, 0);

  const subtotal = partsTotal + laborTotal + feesTotal;
  const taxableBase = Math.max(0, subtotal - (serviceCase.discountAmount || 0));
  const tax = Math.round(taxableBase * 0.0825 * 100) / 100;
  const totalPayable = Math.round((taxableBase + tax) * 100) / 100;

  const isAlreadyApproved = serviceCase.approvalStatus === 'Approved';
  const isRejected = serviceCase.approvalStatus === 'Rejected';

  const handleToggleItem = (id: string, isMandatory: boolean) => {
    if (isMandatory) return; // Cannot toggle off mandatory safety repairs
    if (selectedItemIds.includes(id)) {
      setSelectedItemIds(selectedItemIds.filter((itemId) => itemId !== id));
    } else {
      setSelectedItemIds([...selectedItemIds, id]);
    }
  };

  const handleApprove = () => {
    if (!signatureName.trim()) {
      alert('Please enter your full name as digital authorization signature.');
      return;
    }
    if (!agreedTerms) {
      alert('Please agree to the service terms and authorization statement.');
      return;
    }
    submitCustomerApproval(serviceCase.id, selectedItemIds, signatureName, approvalNotes, true);
  };

  const handleReject = () => {
    submitCustomerApproval(
      serviceCase.id, 
      selectedItemIds, 
      signatureName, 
      approvalNotes, 
      false, 
      rejectionReason || 'Customer requested revision on estimate pricing/scope'
    );
    setShowRejectDialog(false);
  };

  return (
    <div className="space-y-6">
      {/* Approval Status Header */}
      <div
        className={`rounded-xl p-5 shadow-xs flex flex-wrap items-center justify-between gap-4 ${
          isAlreadyApproved
            ? 'bg-emerald-50 border border-emerald-200 text-emerald-950'
            : isRejected
            ? 'bg-rose-50 border border-rose-200 text-rose-950'
            : 'bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 text-slate-900'
        }`}
      >
        <div>
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider">
            <FileCheck className="w-4 h-4 text-blue-600" />
            <span className="text-blue-700">Stage 3: Customer Authorization & Quote Sign-off</span>
          </div>
          <h2 className="text-xl font-bold mt-1">
            {isAlreadyApproved
              ? 'Estimate Approved by Customer'
              : isRejected
              ? 'Estimate Declined / Revision Requested'
              : 'Review Service Estimate & Authorize Work'}
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            {isAlreadyApproved
              ? `Signed by ${serviceCase.customerSignature} on ${serviceCase.approvalTimestamp ? new Date(serviceCase.approvalTimestamp).toLocaleDateString() : 'today'}.`
              : 'Please review the inspection findings, select optional items, and authorize work execution.'}
          </p>
        </div>

        {/* Total Price Callout */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs text-right min-w-[160px]">
          <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Authorized Amount</span>
          <span className="text-2xl font-black text-blue-600 font-mono">${totalPayable.toFixed(2)}</span>
          <span className="text-[10px] text-slate-500 block">Incl. taxes & discounts</span>
        </div>
      </div>

      {/* Advisor Inspection Finding Summary for Customer */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 mb-4">
          <Info className="w-4 h-4 text-blue-600" />
          <h3 className="font-bold text-sm text-slate-900">Service Advisor Diagnostic Findings</h3>
        </div>

        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs">
          <p className="text-slate-800 leading-relaxed font-medium">
            "{serviceCase.inspectionNotes || 'Standard vehicle multi-point inspection performed. Components requiring maintenance are itemized below.'}"
          </p>
          <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500 pt-2 border-t border-slate-200/60">
            <span>Inspector: <strong>{serviceCase.serviceAdvisorName || 'Sarah Jenkins'}</strong></span>
            <span>Health Score: <strong>{serviceCase.inspectionScore || 85}%</strong></span>
          </div>
        </div>
      </div>

      {/* Itemized Estimate Review with Checkbox Selection */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 mb-4">
          <div>
            <h3 className="font-bold text-sm text-slate-900">Itemized Estimate Breakdown</h3>
            <p className="text-xs text-slate-500">
              Mandatory items are required for vehicle safety. Optional recommendations can be toggled.
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded">
            {activeItems.length} of {serviceCase.estimateLineItems.length} Items Selected
          </span>
        </div>

        <div className="space-y-2.5">
          {serviceCase.estimateLineItems.map((item) => {
            const isSelected = selectedItemIds.includes(item.id);

            return (
              <div
                key={item.id}
                onClick={() => !isAlreadyApproved && handleToggleItem(item.id, item.isMandatory)}
                className={`p-3.5 rounded-lg border text-xs transition-all flex items-center justify-between gap-4 ${
                  isSelected
                    ? 'bg-blue-50/40 border-blue-300'
                    : 'bg-slate-50/60 border-slate-200 opacity-60'
                } ${!isAlreadyApproved && !item.isMandatory ? 'cursor-pointer hover:border-blue-400' : ''}`}
              >
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    disabled={isAlreadyApproved || item.isMandatory}
                    onChange={() => handleToggleItem(item.id, item.isMandatory)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer disabled:opacity-80"
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-900 text-xs">{item.description}</span>
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.2 rounded uppercase ${
                          item.isMandatory
                            ? 'bg-slate-200 text-slate-700'
                            : 'bg-purple-100 text-purple-800 border border-purple-200'
                        }`}
                      >
                        {item.isMandatory ? 'Mandatory' : 'Optional Recommendation'}
                      </span>
                    </div>
                    {item.partNumber && (
                      <span className="text-[10px] font-mono text-slate-400 block mt-0.5">
                        OEM Part: {item.partNumber}
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="font-bold text-sm text-slate-900 font-mono">${item.total.toFixed(2)}</span>
                  <span className="text-[10px] text-slate-400 block">
                    {item.type === 'labor' ? `${item.laborHours} labor hrs` : `Qty: ${item.quantity}`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Cost Summary Breakdown */}
        <div className="mt-5 pt-4 border-t border-slate-100 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-slate-600 pb-3 border-b border-slate-200">
            <div>
              <span className="block text-slate-500">Parts Subtotal:</span>
              <span className="font-mono font-bold text-slate-900 text-sm">${partsTotal.toFixed(2)}</span>
            </div>
            <div>
              <span className="block text-slate-500">Labor Subtotal:</span>
              <span className="font-mono font-bold text-slate-900 text-sm">${laborTotal.toFixed(2)}</span>
            </div>
            <div>
              <span className="block text-slate-500">VIP / Fleet Discount:</span>
              <span className="font-mono font-bold text-emerald-600 text-sm">
                -${(serviceCase.discountAmount || 0).toFixed(2)}
              </span>
            </div>
            <div>
              <span className="block text-slate-500">Estimated Tax (8.25%):</span>
              <span className="font-mono font-bold text-slate-900 text-sm">${tax.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3">
            <span className="font-bold text-slate-900 text-sm">Total Authorized Budget:</span>
            <span className="font-mono font-black text-blue-600 text-lg">${totalPayable.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Digital Authorization & Signature Section */}
      {!isAlreadyApproved ? (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-100">
            <PenTool className="w-4 h-4 text-blue-600" />
            <h3 className="font-bold text-sm text-slate-900">Customer Authorization & Electronic Sign-off</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Full Name / Authorized Signer:
              </label>
              <input
                type="text"
                value={signatureName}
                onChange={(e) => setSignatureName(e.target.value)}
                placeholder="e.g. Jessica Reynolds"
                className="w-full text-xs p-2.5 border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 font-semibold"
              />
              <span className="text-[10px] text-slate-400 mt-1 block">
                Typing your full legal name serves as a binding electronic signature under Pega ESIGN policy.
              </span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Customer Notes / Special Instructions (Optional):
              </label>
              <input
                type="text"
                value={approvalNotes}
                onChange={(e) => setApprovalNotes(e.target.value)}
                placeholder="e.g. Please preserve replaced brake pads for inspection..."
                className="w-full text-xs p-2.5 border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Terms checkbox */}
          <div className="pt-2">
            <label className="flex items-start space-x-2 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={agreedTerms}
                onChange={(e) => setAgreedTerms(e.target.checked)}
                className="rounded text-blue-600 mt-0.5"
              />
              <span>
                I authorize Urban Fleet Operations to perform the selected repair operations, procure necessary parts, and operate the vehicle for road testing and safety verification.
              </span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setShowRejectDialog(true)}
              className="px-4 py-2 rounded-lg text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors"
            >
              Request Revision / Decline
            </button>

            <button
              onClick={handleApprove}
              className="flex items-center space-x-2 px-6 py-2.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Approve & Authorize Service Execution (${totalPayable.toFixed(2)})</span>
            </button>
          </div>
        </div>
      ) : (
        /* Completed Sign-off Banner */
        <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-5 text-xs text-emerald-900 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm">Customer Approval Stored & Verified</h4>
              <p className="text-[11px] text-emerald-700 mt-0.5">
                Authorized by <strong>{serviceCase.customerSignature}</strong> on{' '}
                {serviceCase.approvalTimestamp ? new Date(serviceCase.approvalTimestamp).toLocaleString() : 'today'}.
              </p>
            </div>
          </div>

          <div className="font-mono text-emerald-800 font-bold bg-emerald-100/70 px-3 py-1.5 rounded-lg border border-emerald-300">
            Work Order Dispatched to Bay
          </div>
        </div>
      )}

      {/* Reject / Revision Dialog */}
      {showRejectDialog && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full p-5 shadow-2xl border border-slate-200 text-xs">
            <div className="flex items-center space-x-2 text-rose-600 font-bold text-sm mb-2">
              <AlertTriangle className="w-5 h-5" />
              <span>Request Quote Revision / Decline Service</span>
            </div>
            <p className="text-slate-600 mb-3">
              Please specify the reason for declining or requesting changes. Your service advisor will be prompted to update the estimate.
            </p>
            <textarea
              rows={3}
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="e.g. Total cost exceeds budget; please defer non-critical items..."
              className="w-full p-2.5 border border-slate-300 rounded-lg text-xs mb-4"
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setShowRejectDialog(false)}
                className="px-3 py-1.5 rounded text-slate-600 hover:bg-slate-100 font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleReject}
                className="px-4 py-1.5 rounded bg-rose-600 hover:bg-rose-700 text-white font-bold"
              >
                Submit Decline / Revision
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
