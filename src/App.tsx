import { useState } from 'react';
import { Login } from './features/auth/Login';
import { Dashboard } from './components/Dashboard';
import { HRAdministration } from './components/RHadministration';

export default function App() {
  const [currentView, setCurrentView] = useState<'login' | 'dashboard' | 'hr-admin'>('login');

  const handleLogin = () => {
    setCurrentView('dashboard');
  };

  const handleBackToLogin = () => {
    setCurrentView('login');
  };

  const handleNavigateToHRAdmin = () => {
    setCurrentView('hr-admin');
  };

  const handleBackToDashboard = () => {
    setCurrentView('dashboard');
  };

  if (currentView === 'hr-admin') {
    return <HRAdministration onBackToLogin={handleBackToLogin} onBackToDashboard={handleBackToDashboard} />;
  }

  if (currentView === 'dashboard') {
    return <Dashboard onBackToLogin={handleBackToLogin} onNavigateToHRAdmin={handleNavigateToHRAdmin} />;
  }

  return <Login onLogin={handleLogin} />;
}



