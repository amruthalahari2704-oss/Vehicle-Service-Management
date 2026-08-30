import React, { useState } from 'react';
import { useServiceCase } from '../context/ServiceCaseContext';
import { 
  X, 
  Car, 
  User, 
  Wrench, 
  MapPin, 
  Calendar, 
  AlertTriangle, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { SERVICE_CENTRES } from '../data/serviceCentres';
import { ServiceCategory, CasePriority } from '../types';

const VEHICLE_PRESETS = [
  { make: 'Toyota', model: 'Camry LE', year: 2023, vin: '4T1B11HK2PU819201', plate: '8ABC123', mileage: 28500, fuel: 'Gasoline' },
  { make: 'Tesla', model: 'Model 3 Standard', year: 2024, vin: '5YJ3E1EB9PF901284', plate: 'EV-8840', mileage: 14200, fuel: 'Electric' },
  { make: 'Ford', model: 'Transit 250 Cargo Van', year: 2022, vin: '1FTBR1Y88NKA19283', plate: 'FLT-5519', mileage: 51200, fuel: 'Gasoline' },
  { make: 'Honda', model: 'CR-V Hybrid', year: 2023, vin: '7FARW2H82PE019284', plate: '6XYZ902', mileage: 33100, fuel: 'Hybrid' },
];

export const NewCaseModal: React.FC = () => {
  const { showNewCaseModal, setShowNewCaseModal, createCase } = useServiceCase();

  // Form State
  const [customerName, setCustomerName] = useState('Elena Ramirez');
  const [customerEmail, setCustomerEmail] = useState('elena.ramirez@example.com');
  const [customerPhone, setCustomerPhone] = useState('+1 (555) 304-9811');
  const [customerChannel, setCustomerChannel] = useState<'SMS' | 'Email' | 'Both'>('Both');
  const [membershipTier, setMembershipTier] = useState<'Standard' | 'Fleet VIP' | 'Corporate'>('Standard');

  const [make, setMake] = useState('Toyota');
  const [model, setModel] = useState('Camry LE');
  const [year, setYear] = useState<number>(2023);
  const [licensePlate, setLicensePlate] = useState('8ABC123');
  const [vin, setVin] = useState('4T1B11HK2PU819201');
  const [mileage, setMileage] = useState<number>(28500);
  const [fuelType, setFuelType] = useState<'Gasoline' | 'Diesel' | 'Hybrid' | 'Electric'>('Gasoline');

  const [serviceCategory, setServiceCategory] = useState<ServiceCategory>('Routine Maintenance');
  const [reportedIssues, setReportedIssues] = useState(
    'Scheduled 30,000-mile engine oil change, tire rotation, and multi-point safety inspection.'
  );
  const [serviceCentreId, setServiceCentreId] = useState(SERVICE_CENTRES[0].id);
  const [priority, setPriority] = useState<CasePriority>('Standard');
  const [dropoffType, setDropoffType] = useState<'In-Person Drop-off' | 'Valet Pickup' | 'Towed In'>('In-Person Drop-off');
  const [preferredDate, setPreferredDate] = useState('2026-08-30');

  if (!showNewCaseModal) return null;

  const handleApplyPreset = (preset: typeof VEHICLE_PRESETS[0]) => {
    setMake(preset.make);
    setModel(preset.model);
    setYear(preset.year);
    setVin(preset.vin);
    setLicensePlate(preset.plate);
    setMileage(preset.mileage);
    setFuelType(preset.fuel as any);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName || !make || !model || !licensePlate) {
      alert('Please fill out customer and vehicle details.');
      return;
    }

    createCase({
      customer: {
        id: `CUST-${Date.now()}`,
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        address: 'Metro Urban Area',
        preferredChannel: customerChannel,
        membershipTier,
      },
      vehicle: {
        vin: vin || `1VIN${Date.now()}`,
        make,
        model,
        year,
        licensePlate,
        mileage,
        fuelType,
        color: 'Silver / Slate',
        transmission: 'Automatic',
      },
      serviceCategory,
      reportedIssues,
      customerPreferredDate: preferredDate,
      customerDropoffType: dropoffType,
      serviceCentreId,
      priority,
    });

    setShowNewCaseModal(false);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-5 flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 text-blue-200 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Pega Case Intake Flow</span>
            </div>
            <h2 className="text-lg font-black mt-0.5">Raise New Vehicle Service Request</h2>
          </div>
          <button
            onClick={() => setShowNewCaseModal(false)}
            className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 text-xs">
          {/* Quick Preset Selector */}
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
            <span className="text-[11px] font-bold text-slate-700 block mb-1.5">
              Quick Fill Demo Vehicles:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {VEHICLE_PRESETS.map((p) => (
                <button
                  type="button"
                  key={p.vin}
                  onClick={() => handleApplyPreset(p)}
                  className="bg-white hover:bg-blue-50 hover:text-blue-700 border border-slate-200 hover:border-blue-300 px-2.5 py-1 rounded text-[11px] font-semibold transition-colors"
                >
                  {p.year} {p.make} {p.model} ({p.fuel})
                </button>
              ))}
            </div>
          </div>

          {/* Section 1: Customer Contact */}
          <div>
            <div className="flex items-center space-x-1.5 font-bold text-slate-900 mb-2 border-b border-slate-100 pb-1">
              <User className="w-4 h-4 text-blue-600" />
              <span>Customer Information</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-500 mb-1 font-semibold">Full Name *</label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-semibold">Mobile Phone (SMS) *</label>
                <input
                  type="text"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-semibold">Email Address *</label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-800"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Vehicle Specs */}
          <div>
            <div className="flex items-center space-x-1.5 font-bold text-slate-900 mb-2 border-b border-slate-100 pb-1">
              <Car className="w-4 h-4 text-blue-600" />
              <span>Vehicle Details</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-slate-500 mb-1 font-semibold">Make</label>
                <input
                  type="text"
                  required
                  value={make}
                  onChange={(e) => setMake(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-semibold">Model</label>
                <input
                  type="text"
                  required
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-semibold">Year</label>
                <input
                  type="number"
                  required
                  value={year}
                  onChange={(e) => setYear(parseInt(e.target.value) || 2023)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-800 font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-semibold">License Plate *</label>
                <input
                  type="text"
                  required
                  value={licensePlate}
                  onChange={(e) => setLicensePlate(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-blue-700 font-mono font-bold"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-slate-500 mb-1 font-semibold">VIN (17-chars)</label>
                <input
                  type="text"
                  value={vin}
                  onChange={(e) => setVin(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-800 font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-semibold">Odometer (Miles)</label>
                <input
                  type="number"
                  value={mileage}
                  onChange={(e) => setMileage(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-800 font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-semibold">Powertrain</label>
                <select
                  value={fuelType}
                  onChange={(e: any) => setFuelType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-800 font-medium"
                >
                  <option value="Gasoline">Gasoline</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Electric">Electric (EV)</option>
                  <option value="Diesel">Diesel</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Service Scope & Service Centre */}
          <div>
            <div className="flex items-center space-x-1.5 font-bold text-slate-900 mb-2 border-b border-slate-100 pb-1">
              <Wrench className="w-4 h-4 text-blue-600" />
              <span>Service Request & Scheduling</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-slate-500 mb-1 font-semibold">Service Category</label>
                <select
                  value={serviceCategory}
                  onChange={(e: any) => setServiceCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-800 font-medium"
                >
                  <option value="Routine Maintenance">Routine Maintenance</option>
                  <option value="Brake System">Brake System</option>
                  <option value="Engine & Powertrain">Engine & Powertrain</option>
                  <option value="Battery & Electrical">Battery & Electrical</option>
                  <option value="Tires & Wheel Alignment">Tires & Wheel Alignment</option>
                  <option value="Climate Control / AC">Climate Control / AC</option>
                  <option value="Suspension & Steering">Suspension & Steering</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-semibold">Service Centre Hub</label>
                <select
                  value={serviceCentreId}
                  onChange={(e) => setServiceCentreId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-800 font-medium"
                >
                  {SERVICE_CENTRES.map((sc) => (
                    <option key={sc.id} value={sc.id}>
                      {sc.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-slate-500 mb-1 font-semibold">Priority SLA</label>
                <select
                  value={priority}
                  onChange={(e: any) => setPriority(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2 text-slate-800 font-medium"
                >
                  <option value="Standard">Standard (24h SLA)</option>
                  <option value="Fleet Priority">Fleet Priority (8h SLA)</option>
                  <option value="Urgent">Urgent Expedited (4h SLA)</option>
                </select>
              </div>
            </div>

            <div className="mt-3">
              <label className="block text-slate-500 mb-1 font-semibold">
                Customer Reported Symptoms & Notes:
              </label>
              <textarea
                rows={2}
                value={reportedIssues}
                onChange={(e) => setReportedIssues(e.target.value)}
                placeholder="Describe any sounds, vibrations, warning lights or service requests..."
                className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-slate-800"
              />
            </div>
          </div>

          {/* Modal Footer */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowNewCaseModal(false)}
              className="px-4 py-2 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-lg shadow-sm transition-all active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Create Case & Dispatch Intake SMS</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
