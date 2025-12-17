
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import CostCalculator from './pages/CostCalculator';
import Settings from './pages/Settings';
import Sales from './pages/Sales';
import Reports from './pages/Reports';
import { User } from './types';
import { storageService } from './services/storageService';
import { LanguageProvider } from './LanguageContext';
import { ToastProvider } from './components/ToastContext';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);

  // Check for existing session
  useEffect(() => {
    const storedUser = localStorage.getItem('rattan_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      // Ensure the user session is considered authenticated when restoring
      if (parsedUser && parsedUser.id) {
          setUser({ ...parsedUser, isAuthenticated: true });
      }
    }
  }, []);

  const handleLogin = (newUser: User) => {
    const safeUser = { ...newUser, isAuthenticated: true };
    setUser(safeUser);
    localStorage.setItem('rattan_user', JSON.stringify(safeUser));
  };

  const handleLogout = () => {
    setUser(null);
    storageService.clearSession();
  };

  return (
    <ToastProvider>
      <LanguageProvider>
          <HashRouter>
          {!user ? (
              <Login onLogin={handleLogin} />
          ) : (
              <Layout user={user} onLogout={handleLogout}>
              <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/inventory" element={<Inventory />} />
                  <Route path="/sales" element={<Sales />} />
                  <Route path="/reports" element={<Reports />} />
                  <Route path="/calculator" element={<CostCalculator />} />
                  <Route path="/settings" element={<Settings onUserUpdate={handleLogin} />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
              </Layout>
          )}
          </HashRouter>
      </LanguageProvider>
    </ToastProvider>
  );
};

export default App;
