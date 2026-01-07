
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ProjectsView from './components/ProjectsView';
import AttendanceView from './components/AttendanceView';
import MaterialsView from './components/MaterialsView';
import ReportsView from './components/ReportsView';
import UserManagementView from './components/UserManagementView';
import SystemSettingsView from './components/SystemSettingsView';
import Login from './components/Login';
import { UserRole } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [role, setRole] = useState<UserRole>(UserRole.ADMIN);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check session on load (simulation)
    const savedAuth = localStorage.getItem('nf_auth');
    const savedRole = localStorage.getItem('nf_role');
    if (savedAuth === 'true' && savedRole) {
      setIsAuthenticated(true);
      setRole(savedRole as UserRole);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleLogin = (selectedRole: UserRole) => {
    setIsAuthenticated(true);
    setRole(selectedRole);
    localStorage.setItem('nf_auth', 'true');
    localStorage.setItem('nf_role', selectedRole);
    // Reset view to dashboard on new login
    setActiveView('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('nf_auth');
    localStorage.removeItem('nf_role');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard role={role} />;
      case 'projects':
        return <ProjectsView role={role} />;
      case 'attendance':
        return <AttendanceView />;
      case 'materials':
        return <MaterialsView />;
      case 'reports':
        return <ReportsView />;
      case 'users':
        return <UserManagementView />;
      case 'settings':
        return <SystemSettingsView />;
      default:
        return <Dashboard role={role} />;
    }
  };

  return (
    <Layout 
      activeView={activeView} 
      setActiveView={setActiveView} 
      role={role} 
      setRole={(newRole) => {
        setRole(newRole);
        localStorage.setItem('nf_role', newRole);
      }}
      isOnline={isOnline}
      onLogout={handleLogout}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
