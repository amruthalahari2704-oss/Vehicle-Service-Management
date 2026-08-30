import React, { useState } from 'react';
import { ServiceCase } from '../../types';
import { useServiceCase } from '../../context/ServiceCaseContext';
import { 
  CheckCircle2, 
  Star, 
  FileText, 
  Printer, 
  Car, 
  ShieldCheck, 
  Award,
  Calendar,
  DollarSign,
  HeartHandshake
} from 'lucide-react';

interface ResolvedDeliveryPanelProps {
  serviceCase: ServiceCase;
}

export const ResolvedDeliveryPanel: React.FC<ResolvedDeliveryPanelProps> = ({ serviceCase }) => {
  const { resolveAndDeliver, activeRole } = useServiceCase();

  const [rating, setRating] = useState<number>(serviceCase.customerRating || 5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [feedback, setFeedback] = useState<string>(serviceCase.customerFeedback || '');
  const [isSaved, setIsSaved] = useState<boolean>(!!serviceCase.customerPickupDate);

  const handleSaveResolution = () => {
    resolveAndDeliver(serviceCase.id, rating, feedback);
    setIsSaved(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Resolved Hero Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-emerald-200 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4" />
            <span>Stage 6: Case Resolved & Vehicle Handover Complete</span>
          </div>
          <h2 className="text-xl font-black mt-1">Service Lifecycle Completed</h2>
          <p className="text-xs text-emerald-100 mt-0.5">
            Vehicle has been verified, customer received keys, and digital maintenance log is updated.
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors border border-white/30"
        >
          <Printer className="w-4 h-4" />
          <span>Print Final Invoice</span>
        </button>
      </div>

      {/* Customer Satisfaction Rating (CSAT) */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 mb-4">
          <HeartHandshake className="w-5 h-5 text-emerald-600" />
          <div>
            <h3 className="font-bold text-sm text-slate-900">Customer Satisfaction & Service Review</h3>
            <p className="text-xs text-slate-500">Feedback captured from customer pickup portal</p>
          </div>
        </div>

        <div className="space-y-4 max-w-xl">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2">
              Overall Service Experience Rating:
            </label>
            <div className="flex items-center space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="p-1 text-slate-300 hover:scale-110 transition-transform"
                >
                  <Star
                    className={`w-7 h-7 ${
                      (hoverRating || rating) >= star
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-slate-200'
                    }`}
                  />
                </button>
              ))}
              <span className="font-bold text-sm text-slate-800 ml-2">
                {rating === 5 ? 'Exceptional (5/5)' : rating === 4 ? 'Great (4/5)' : `${rating}/5 Stars`}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Customer Feedback & Comments:
            </label>
            <textarea
              rows={3}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="e.g. Prompt turnaround and clear explanation of inspection findings..."
              className="w-full text-xs p-2.5 border border-slate-300 rounded-lg bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <button
            onClick={handleSaveResolution}
            className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-lg text-xs font-bold shadow-xs transition-colors"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Save Feedback & Finalize Case Archive</span>
          </button>
        </div>
      </div>

      {/* Digital Service Logbook & Warranty Summary */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs">
        <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 mb-4">
          <FileText className="w-5 h-5 text-blue-600" />
          <h3 className="font-bold text-sm text-slate-900">Vehicle Digital Service Record & Next Maintenance Due</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Vehicle Identity
            </span>
            <div className="font-bold text-slate-900 text-sm">
              {serviceCase.vehicle.year} {serviceCase.vehicle.make} {serviceCase.vehicle.model}
            </div>
            <div className="font-mono text-slate-600 text-[11px]">
              VIN: {serviceCase.vehicle.vin}
            </div>
            <div className="text-slate-600 text-[11px]">
              Odometer: <strong>{serviceCase.vehicle.mileage.toLocaleString()} miles</strong>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Warranty Coverage
            </span>
            <div className="font-bold text-emerald-700 text-sm flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              12-Month / 12,000-Mile Guarantee
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              All installed OEM parts and labor are backed by Urban Fleet Operations National Warranty.
            </p>
          </div>

          <div className="bg-blue-50/60 p-4 rounded-xl border border-blue-200 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 block">
              Next Recommended Service
            </span>
            <div className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-blue-600" />
              6 Months / {(serviceCase.vehicle.mileage + 5000).toLocaleString()} Miles
            </div>
            <p className="text-slate-600 text-[11px] leading-relaxed">
              Routine 5k interval: Oil condition check, tire rotation balance, and brake fluid moisture scan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
