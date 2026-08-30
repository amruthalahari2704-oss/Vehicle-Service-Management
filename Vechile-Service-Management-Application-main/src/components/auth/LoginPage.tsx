import React, { useState } from 'react';
import { 
  Car, 
  ClipboardList, 
  Wrench, 
  ShieldAlert, 
  Lock, 
  Mail, 
  ArrowRight, 
  CheckCircle2, 
  Building2, 
  Eye, 
  EyeOff, 
  Sparkles,
  Info,
  Layers,
  Clock,
  ShieldCheck,
  UserCheck
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { PORTAL_ROLE_CONFIGS, DEMO_USERS } from '../../data/authUsers';
import { SERVICE_CENTRES } from '../../data/serviceCentres';
import { UserRole } from '../../types';

export const LoginPage: React.FC = () => {
  const { selectedPortalRole, setSelectedPortalRole, login, loginAsUser } = useAuth();
  
  const [email, setEmail] = useState<string>(PORTAL_ROLE_CONFIGS[selectedPortalRole].defaultEmail);
  const [password, setPassword] = useState<string>(PORTAL_ROLE_CONFIGS[selectedPortalRole].defaultPass);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [rememberMe, setRememberMe] = useState<boolean>(true);
  const [selectedCentre, setSelectedCentre] = useState<string>('SC-CENTRAL');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const activeConfig = PORTAL_ROLE_CONFIGS[selectedPortalRole];
  const demoUsersForRole = DEMO_USERS[selectedPortalRole];

  const handleRoleChange = (role: UserRole) => {
    setSelectedPortalRole(role);
    setEmail(PORTAL_ROLE_CONFIGS[role].defaultEmail);
    setPassword(PORTAL_ROLE_CONFIGS[role].defaultPass);
    setErrorMessage(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim()) {
      setErrorMessage('Please enter your email or username.');
      return;
    }
    if (!password.trim()) {
      setErrorMessage('Please enter your password.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const success = login(selectedPortalRole, email, password);
      setIsLoading(false);
      if (!success) {
        setErrorMessage('Authentication failed. Please check your credentials or pick a demo user.');
      }
    }, 450);
  };

  const handleQuickLogin = (user: typeof demoUsersForRole[0]) => {
    setIsLoading(true);
    setTimeout(() => {
      loginAsUser(user);
      setIsLoading(false);
    }, 300);
  };

  const portalRoles: { id: UserRole; title: string; subtitle: string; icon: any; color: string; ringColor: string }[] = [
    {
      id: 'customer',
      title: 'Customer Portal',
      subtitle: 'Vehicle Owners & Fleet Clients',
      icon: Car,
      color: 'bg-emerald-600 text-white',
      ringColor: 'ring-emerald-500'
    },
    {
      id: 'service_advisor',
      title: 'Service Advisor',
      subtitle: 'Inspection & Estimations',
      icon: ClipboardList,
      color: 'bg-blue-600 text-white',
      ringColor: 'ring-blue-500'
    },
    {
      id: 'technician',
      title: 'Technical Bay',
      subtitle: 'Mechanics & Diagnostic Bays',
      icon: Wrench,
      color: 'bg-amber-600 text-white',
      ringColor: 'ring-amber-500'
    },
    {
      id: 'manager',
      title: 'Fleet Supervisor',
      subtitle: 'Operations & SLA Governance',
      icon: ShieldAlert,
      color: 'bg-purple-700 text-white',
      ringColor: 'ring-purple-500'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-blue-500 selection:text-white">
      {/* Background Ambience / Subtle Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(37,99,235,0.15),rgba(255,255,255,0))] pointer-events-none" />

      {/* Top Brand Bar */}
      <header className="relative z-10 border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-md px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-9 w-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/30">
            <Wrench className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-black tracking-wider text-base text-white">URBAN FLEET OPERATIONS</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-400/30 uppercase tracking-wider">
                Pega Lifecycle™
              </span>
            </div>
            <p className="text-xs text-slate-400">Enterprise Multi-Role Service Management Architecture</p>
          </div>
        </div>

        <div className="hidden sm:flex items-center space-x-4 text-xs text-slate-400">
          <div className="flex items-center space-x-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-300 font-medium">Lifecycle Engine Active</span>
          </div>
          <div className="h-4 w-px bg-slate-800" />
          <span>v2.4 Enterprise Build</span>
        </div>
      </header>

      {/* Main Login Canvas */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col justify-center">
        
        {/* Title & Gateway Info */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700 text-xs font-semibold text-blue-300 mb-3 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>Role-Based Authentication & Workstation Access</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Vehicle Service Management Portal
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            Select your assigned role portal below to access customized Pega case workflows, tools, and telemetry.
          </p>
        </div>

        {/* 4-Role Portal Selectors (Tabs / Cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {portalRoles.map((portal) => {
            const isSelected = selectedPortalRole === portal.id;
            const Icon = portal.icon;
            return (
              <button
                key={portal.id}
                type="button"
                onClick={() => handleRoleChange(portal.id)}
                className={`relative p-3.5 sm:p-4 rounded-xl text-left transition-all duration-200 border cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-900 border-slate-600 ring-2 ' + portal.ringColor + ' shadow-xl shadow-slate-950/80 scale-[1.02]'
                    : 'bg-slate-900/60 border-slate-800/90 hover:bg-slate-800/80 hover:border-slate-700 text-slate-300 opacity-80 hover:opacity-100'
                }`}
              >
                {isSelected && (
                  <span className="absolute top-2.5 right-2.5 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                )}
                <div className="flex items-center space-x-3 mb-2.5">
                  <div className={`h-9 w-9 rounded-lg flex items-center justify-center shadow-md ${portal.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white tracking-tight leading-snug">
                      {portal.title}
                    </h3>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 line-clamp-1">
                  {portal.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Portal Panel (2-Column: Quick Demo Login + Secure Form) */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Column: Role Details & Quick 1-Click Demo Profiles */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2.5 mb-3">
                <span className={`text-xs font-bold px-2.5 py-1 rounded-md border ${activeConfig.colorScheme.badgeBg}`}>
                  {activeConfig.badge}
                </span>
                <span className="text-xs text-slate-400">Pega Role View</span>
              </div>
              <h2 className="text-xl font-extrabold text-white tracking-tight mb-2">
                {activeConfig.headline}
              </h2>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                {activeConfig.description}
              </p>

              {/* Role Responsibilities List */}
              <div className="space-y-2 mb-6">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Role Capabilities & Responsibilities:
                </p>
                {activeConfig.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Demo 1-Click Logins */}
            <div className="pt-4 border-t border-slate-800">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>1-Click Demo Personas</span>
                </span>
                <span className="text-[10px] text-slate-500">Click to enter immediately</span>
              </div>

              <div className="space-y-2">
                {demoUsersForRole.map((user) => (
                  <button
                    key={user.id}
                    type="button"
                    onClick={() => handleQuickLogin(user)}
                    disabled={isLoading}
                    className="w-full text-left p-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-blue-500/60 transition-all flex items-center justify-between group cursor-pointer"
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className="h-8 w-8 rounded-md bg-blue-600/20 border border-blue-500/30 text-blue-300 font-bold text-xs flex items-center justify-center">
                        {user.avatar || user.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white group-hover:text-blue-300 transition-colors">
                          {user.name}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {user.roleTitle} {user.bayNumber ? `• ${user.bayNumber}` : ''}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-blue-400 group-hover:translate-x-1 transition-transform flex items-center space-x-1">
                      <span>Sign in</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Credentials Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-slate-900/40">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
                <div>
                  <h3 className="text-base font-bold text-white">
                    Sign In to {activeConfig.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {activeConfig.loginInstruction}
                  </p>
                </div>
                <div className="h-8 w-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
              </div>

              {errorMessage && (
                <div className="mb-5 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center space-x-2">
                  <Info className="w-4 h-4 shrink-0 text-rose-400" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <form onSubmit={handleFormSubmit} className="space-y-4">
                {/* Email / Username */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    {selectedPortalRole === 'customer' ? 'Customer Email / Phone' : 'Staff Workstation Email / Username'}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={activeConfig.defaultEmail}
                      className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-semibold text-slate-300">
                      Password
                    </label>
                    <span className="text-[11px] text-blue-400 hover:underline cursor-pointer">
                      Demo mode: any password works
                    </span>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-10 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Optional Service Centre Selection for Staff */}
                {selectedPortalRole !== 'customer' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Service Centre Workstation
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                      <select
                        value={selectedCentre}
                        onChange={(e) => setSelectedCentre(e.target.value)}
                        className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer"
                      >
                        {SERVICE_CENTRES.map((sc) => (
                          <option key={sc.id} value={sc.id}>
                            {sc.name} — {sc.city} ({sc.code})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* Remember Me & Quick fill */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <label className="flex items-center space-x-2 text-slate-400 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded bg-slate-800 border-slate-700 text-blue-600 focus:ring-blue-500 h-3.5 w-3.5"
                    />
                    <span>Remember this device session</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setEmail(activeConfig.defaultEmail);
                      setPassword(activeConfig.defaultPass);
                    }}
                    className="text-slate-400 hover:text-slate-200 underline text-[11px]"
                  >
                    Reset default credentials
                  </button>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-bold text-xs tracking-wide shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
                  >
                    {isLoading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Authenticating with Pega Service Engine...</span>
                      </div>
                    ) : (
                      <>
                        <span>Access {activeConfig.title}</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Security Notice */}
            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
              <div className="flex items-center space-x-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                <span>Protected by Pega Access Control & Audit Trails</span>
              </div>
              <span>SOC2 & ISO 27001 Certified</span>
            </div>
          </div>
        </div>

        {/* Footer Lifecycle Stages Pill */}
        <div className="mt-8 pt-6 border-t border-slate-900 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center space-x-2">
            <Layers className="w-4 h-4 text-blue-400" />
            <span className="font-semibold text-slate-400">Pega Case Lifecycle:</span>
            <span className="hidden md:inline text-slate-500">
              Intake → Multi-Point Inspection → Customer Estimate Approval → Service Execution Bay → Quality Check → Vehicle Handover
            </span>
          </div>
          <div className="flex items-center space-x-1 text-slate-400">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            <span>24/7 Service Station Access</span>
          </div>
        </div>
      </main>

      {/* Clean Bottom Copyright */}
      <footer className="relative z-10 border-t border-slate-900 bg-slate-950 py-3 text-center text-xs text-slate-600">
        © 2026 Urban Fleet Operations. Built on Pega Platform™ Architecture for Vehicle Service & Fleet Operations.
      </footer>
    </div>
  );
};
