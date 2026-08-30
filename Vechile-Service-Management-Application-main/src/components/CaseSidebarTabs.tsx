import React, { useState } from 'react';
import { ServiceCase } from '../types';
import { 
  Car, 
  History, 
  MessageSquare, 
  Database, 
  CheckCircle2, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  FileCode,
  Copy,
  Check
} from 'lucide-react';

interface CaseSidebarTabsProps {
  serviceCase: ServiceCase;
}

export const CaseSidebarTabs: React.FC<CaseSidebarTabsProps> = ({ serviceCase }) => {
  const [activeTab, setActiveTab] = useState<'details' | 'notifications' | 'audit' | 'dataModel'>('audit');
  const [copiedJson, setCopiedJson] = useState<boolean>(false);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(serviceCase, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs flex flex-col h-full overflow-hidden">
      {/* Sidebar Tab Header */}
      <div className="flex items-center border-b border-slate-200 bg-slate-50/80 p-1.5 gap-1 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('audit')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center space-x-1.5 transition-all ${
            activeTab === 'audit'
              ? 'bg-white text-blue-700 shadow-xs border border-slate-200 font-bold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <History className="w-3.5 h-3.5" />
          <span>Audit Trail</span>
        </button>

        <button
          onClick={() => setActiveTab('notifications')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center space-x-1.5 transition-all relative ${
            activeTab === 'notifications'
              ? 'bg-white text-blue-700 shadow-xs border border-slate-200 font-bold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Notifications</span>
          {serviceCase.notifications.length > 0 && (
            <span className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">
              {serviceCase.notifications.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('details')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center space-x-1.5 transition-all ${
            activeTab === 'details'
              ? 'bg-white text-blue-700 shadow-xs border border-slate-200 font-bold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
        >
          <Car className="w-3.5 h-3.5" />
          <span>Vehicle</span>
        </button>

        <button
          onClick={() => setActiveTab('dataModel')}
          className={`flex-1 py-2 px-2.5 rounded-lg flex items-center justify-center space-x-1.5 transition-all ${
            activeTab === 'dataModel'
              ? 'bg-white text-blue-700 shadow-xs border border-slate-200 font-bold'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
          title="Inspect Pega Clipboard & JSON Data Layer"
        >
          <Database className="w-3.5 h-3.5" />
          <span>Data Layer</span>
        </button>
      </div>

      {/* Tab Content Body */}
      <div className="p-4 flex-1 overflow-y-auto max-h-[600px] text-xs">
        {/* TAB 1: AUDIT TRAIL */}
        {activeTab === 'audit' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="font-bold text-slate-900">Immutable Case History Log</span>
              <span className="text-[11px] text-slate-400">{serviceCase.auditTrail.length} Events</span>
            </div>

            <div className="relative pl-5 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
              {serviceCase.auditTrail.map((log) => (
                <div key={log.id} className="relative">
                  {/* Timeline bullet */}
                  <div className="absolute -left-5 top-1 w-2.5 h-2.5 rounded-full bg-blue-600 ring-4 ring-white"></div>

                  <div className="bg-slate-50 p-3 rounded-lg border border-slate-200/80">
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="font-bold text-slate-900 text-xs">{log.action}</span>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <p className="text-slate-700 text-[11px] leading-relaxed mb-1.5">
                      {log.details}
                    </p>

                    <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1.5 border-t border-slate-200/60">
                      <span className="font-medium">
                        By: <strong className="text-slate-800">{log.actor}</strong> ({log.actorRole})
                      </span>
                      {log.stageTo && (
                        <span className="font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-200">
                          {log.stageTo}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: AUTOMATED NOTIFICATIONS LOG */}
        {activeTab === 'notifications' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="font-bold text-slate-900">Omnichannel Notification Transmissions</span>
              <span className="text-[11px] text-slate-400">Pega Event Engine</span>
            </div>

            {serviceCase.notifications.length === 0 ? (
              <div className="text-center py-6 text-slate-400 text-xs">
                No notifications logged yet.
              </div>
            ) : (
              <div className="space-y-3">
                {serviceCase.notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="p-3.5 rounded-lg border border-slate-200 bg-slate-50 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          notif.channel === 'SMS'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            : notif.channel === 'Email'
                            ? 'bg-blue-100 text-blue-800 border border-blue-200'
                            : 'bg-purple-100 text-purple-800 border border-purple-200'
                        }`}
                      >
                        {notif.channel}
                      </span>
                      <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        {notif.status}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-bold text-slate-900 text-xs">{notif.subject}</h4>
                      <p className="text-[11px] text-slate-600 mt-1 leading-relaxed bg-white p-2 rounded border border-slate-200">
                        {notif.message}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
                      <span>Trigger: {notif.triggerEvent}</span>
                      <span>{new Date(notif.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: VEHICLE & CUSTOMER DETAILS */}
        {activeTab === 'details' && (
          <div className="space-y-4 text-xs">
            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 space-y-2">
              <span className="font-bold text-slate-900 block pb-1 border-b border-slate-200">
                Customer & Account Profile
              </span>
              <div className="space-y-1 text-slate-700">
                <div>Name: <strong className="text-slate-900">{serviceCase.customer.name}</strong></div>
                <div>Phone: <strong>{serviceCase.customer.phone}</strong></div>
                <div>Email: <strong>{serviceCase.customer.email}</strong></div>
                <div>Account Tier: <strong className="text-purple-700">{serviceCase.customer.membershipTier}</strong></div>
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 space-y-2">
              <span className="font-bold text-slate-900 block pb-1 border-b border-slate-200">
                Vehicle Telemetry & Specs
              </span>
              <div className="space-y-1 text-slate-700">
                <div>Model: <strong className="text-slate-900">{serviceCase.vehicle.year} {serviceCase.vehicle.make} {serviceCase.vehicle.model}</strong></div>
                <div>License Plate: <strong className="font-mono text-blue-700">{serviceCase.vehicle.licensePlate}</strong></div>
                <div>VIN: <strong className="font-mono text-slate-600 text-[11px]">{serviceCase.vehicle.vin}</strong></div>
                <div>Odometer: <strong>{serviceCase.vehicle.mileage.toLocaleString()} miles</strong></div>
                <div>Powertrain: <strong>{serviceCase.vehicle.fuelType} ({serviceCase.vehicle.transmission})</strong></div>
              </div>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 space-y-2">
              <span className="font-bold text-slate-900 block pb-1 border-b border-slate-200">
                Service Centre & Assignment
              </span>
              <div className="space-y-1 text-slate-700">
                <div>Centre: <strong>{serviceCase.serviceCentreId}</strong></div>
                <div>Service Advisor: <strong>{serviceCase.serviceAdvisorName || 'Unassigned'}</strong></div>
                <div>Technician: <strong>{serviceCase.assignedTechnicianName || 'Unassigned'}</strong></div>
                <div>Bay: <strong>{serviceCase.bayNumber || 'Unassigned'}</strong></div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: DATA LAYER / CLIPBOARD INSPECTOR */}
        {activeTab === 'dataModel' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-slate-900 block">Pega Clipboard Instance</span>
                <span className="text-[10px] text-slate-500 font-mono">pyWorkPage (UrbanFleet-Work-VehicleService)</span>
              </div>
              <button
                onClick={handleCopyJson}
                className="text-[11px] font-bold flex items-center gap-1 text-blue-600 hover:text-blue-800 bg-blue-50 px-2 py-1 rounded border border-blue-200"
              >
                {copiedJson ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedJson ? 'Copied' : 'Copy JSON'}</span>
              </button>
            </div>

            <div className="bg-slate-900 text-slate-200 p-3 rounded-lg font-mono text-[10px] overflow-x-auto max-h-[460px] leading-relaxed border border-slate-800">
              <pre>{JSON.stringify(serviceCase, null, 2)}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
