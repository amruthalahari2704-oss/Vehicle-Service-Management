import React, { useState } from 'react';
import { 
  Wrench, 
  ShieldAlert, 
  Plus, 
  Database, 
  RefreshCw, 
  Building2, 
  Car, 
  ChevronRight,
  ClipboardList,
  LogOut,
  User,
  ChevronDown,
  Sparkles
} from 'lucide-react';
import { useServiceCase } from '../context/ServiceCaseContext';
import { useAuth } from '../context/AuthContext';
import { SERVICE_CENTRES } from '../data/serviceCentres';
import { UserRole } from '../types';

export const Header: React.FC = () => {
  const {
    selectedCentreId,
    setSelectedCentreId,
    setShowDataModelModal,
    setShowNewCaseModal,
    resetDemoData,
    selectedCase,
    setSelectedCaseId
  } = useServiceCase();

  const { currentUser, activeRole, switchRole, logout } = useAuth();
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  const roles: { role: UserRole; label: string; icon: any; color: string; badge: string }[] = [
    { role: 'customer', label: 'Customer Portal', icon: Car, color: 'bg-emerald-50 text-emerald-700 border-emerald-300', badge: 'Client' },
    { role: 'service_advisor', label: 'Service Advisor', icon: ClipboardList, color: 'bg-blue-50 text-blue-700 border-blue-300', badge: 'Advisor' },
    { role: 'technician', label: 'Technical Bay', icon: Wrench, color: 'bg-amber-50 text-amber-700 border-amber-300', badge: 'Tech' },
    { role: 'manager', label: 'Fleet Supervisor', icon: ShieldAlert, color: 'bg-purple-50 text-purple-700 border-purple-300', badge: 'Supervisor' },
  ];

  const currentRoleInfo = roles.find((r) => r.role === activeRole) || roles[0];
  const CurrentIcon = currentRoleInfo.icon;

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      {/* Top Brand Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo & Context */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setSelectedCaseId(null)}>
            <div className="h-10 w-10 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-xs">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-lg text-slate-900 tracking-tight">URBAN FLEET</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 uppercase tracking-wide">
                  Pega Lifecycle™
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Vehicle Service & Operations Management</p>
            </div>
          </div>

          {/* Center: Service Centre Selector */}
          <div className="hidden lg:flex items-center space-x-2 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs">
            <Building2 className="w-4 h-4 text-slate-500 ml-2" />
            <select
              value={selectedCentreId}
              onChange={(e) => setSelectedCentreId(e.target.value)}
              className="bg-transparent border-none text-xs font-medium text-slate-700 focus:ring-0 cursor-pointer pr-6 py-1"
            >
              <option value="ALL">All Service Centres (Global View)</option>
              {SERVICE_CENTRES.map((sc) => (
                <option key={sc.id} value={sc.id}>
                  {sc.name} ({sc.city})
                </option>
              ))}
            </select>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Pega Data Model & Lifecycle Architecture Modal */}
            <button
              onClick={() => setShowDataModelModal(true)}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 transition-colors"
              title="View Pega Case Lifecycle & Data Modeling Specifications"
            >
              <Database className="w-3.5 h-3.5 text-blue-600" />
              <span>Data Model & Lifecycle</span>
            </button>

            {/* Reset Demo Data */}
            <button
              onClick={resetDemoData}
              className="p-1.5 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors text-xs flex items-center"
              title="Reset to initial demo cases"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            {/* Raise New Service Request Button */}
            <button
              onClick={() => setShowNewCaseModal(true)}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xs transition-all active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Raise Service Request</span>
              <span className="sm:hidden">New Request</span>
            </button>

            {/* Current User & Logout Menu */}
            <div className="relative pl-1 sm:pl-2 border-l border-slate-200">
              <div className="flex items-center space-x-2">
                <div 
                  onClick={() => setShowRoleMenu(!showRoleMenu)}
                  className="flex items-center space-x-2 px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 cursor-pointer transition-colors"
                  title="Switch Role Portal"
                >
                  <div className="h-7 w-7 rounded-md bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                    {currentUser?.avatar || currentUser?.name.slice(0, 2).toUpperCase() || 'U'}
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-xs font-bold text-slate-800 leading-tight">
                      {currentUser?.name || 'Authorized User'}
                    </p>
                    <p className="text-[10px] text-slate-500 leading-tight">
                      {currentUser?.roleTitle || currentRoleInfo.label}
                    </p>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </div>

                <button
                  onClick={logout}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-all text-xs flex items-center"
                  title="Sign Out to Login Portal"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>

              {/* Role Switcher Dropdown */}
              {showRoleMenu && (
                <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white border border-slate-200 shadow-xl py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3 py-1.5 border-b border-slate-100">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Switch Role Portal
                    </p>
                    <p className="text-xs text-slate-600 font-medium mt-0.5">
                      Logged in as <span className="font-bold text-slate-900">{currentUser?.name}</span>
                    </p>
                  </div>

                  <div className="py-1">
                    {roles.map(({ role, label, icon: Icon, badge }) => {
                      const isActive = activeRole === role;
                      return (
                        <button
                          key={role}
                          onClick={() => {
                            switchRole(role);
                            setShowRoleMenu(false);
                          }}
                          className={`w-full px-3 py-2 text-left flex items-center justify-between text-xs transition-colors ${
                            isActive
                              ? 'bg-blue-50/80 text-blue-900 font-bold'
                              : 'text-slate-700 hover:bg-slate-50 font-medium'
                          }`}
                        >
                          <div className="flex items-center space-x-2.5">
                            <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                            <span>{label}</span>
                          </div>
                          {isActive && (
                            <span className="text-[10px] bg-blue-600 text-white font-bold px-1.5 py-0.5 rounded-full">
                              Active
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-1 border-t border-slate-100">
                    <button
                      onClick={() => {
                        logout();
                        setShowRoleMenu(false);
                      }}
                      className="w-full px-3 py-2 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center space-x-2 transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out to Role Login Page</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sub-bar: Role Perspective Switcher & Active Context */}
        <div className="py-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center space-x-2">
            <span className="text-slate-500 font-medium">Active Portal View:</span>
            <div className="inline-flex rounded-lg p-0.5 bg-slate-100 border border-slate-200">
              {roles.map(({ role, label, icon: Icon }) => {
                const isActive = activeRole === role;
                return (
                  <button
                    key={role}
                    onClick={() => switchRole(role)}
                    className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-900 shadow-xs border border-slate-200 font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Breadcrumb or Active Case pointer */}
          {selectedCase && (
            <div className="flex items-center space-x-1.5 text-xs text-slate-500">
              <span 
                onClick={() => setSelectedCaseId(null)}
                className="hover:text-blue-600 cursor-pointer font-medium hover:underline"
              >
                All Cases
              </span>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <span className="font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                {selectedCase.caseNumber}
              </span>
              <span className="text-slate-600 font-medium hidden sm:inline">
                ({selectedCase.vehicle.year} {selectedCase.vehicle.make} {selectedCase.vehicle.model})
              </span>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
