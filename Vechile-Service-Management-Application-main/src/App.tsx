import React from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ServiceCaseProvider, useServiceCase } from './context/ServiceCaseContext';
import { Header } from './components/Header';
import { CaseDashboard } from './components/CaseDashboard';
import { CaseDetailView } from './components/CaseDetailView';
import { NewCaseModal } from './components/NewCaseModal';
import { DataModelExplorer } from './components/DataModelExplorer';
import { NotificationToastContainer } from './components/NotificationToastContainer';
import { LoginPage } from './components/auth/LoginPage';

const MainAppContent: React.FC = () => {
  const { selectedCaseId } = useServiceCase();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Header />
      
      <main className="flex-1 pb-16">
        {selectedCaseId ? <CaseDetailView /> : <CaseDashboard />}
      </main>

      {/* Floating Interactive Modals & Toast Stream */}
      <NewCaseModal />
      <DataModelExplorer />
      <NotificationToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <ServiceCaseProvider>
        <MainAppContent />
      </ServiceCaseProvider>
    </AuthProvider>
  );
}

