import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../utils/api';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [systemHealth, setSystemHealth] = useState({
    status: 'checking',
    search_api: { status: 'Checking...', quota_remaining: 5000 },
    email_server: { status: 'Checking...', daily_limit: 500 }
  });

  const [activeTask, setActiveTask] = useState(null);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Welcome to Singing Bowl Export Desk', time: 'Just now', read: false },
    { id: 2, title: 'SerpAPI Fallback Engine Active', time: '5m ago', read: false }
  ]);

  const fetchHealth = async () => {
    try {
      const data = await api.get('/health');
      setSystemHealth(data);
    } catch (err) {
      console.error('Failed to fetch system health:', err);
    }
  };

  useEffect(() => {
    fetchHealth();
    const interval = setInterval(fetchHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  const markNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider value={{
      systemHealth,
      fetchHealth,
      activeTask,
      setActiveTask,
      notifications,
      markNotificationsRead
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
