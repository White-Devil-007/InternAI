import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import NotificationCard from './components/NotificationCard';

import Dashboard from './pages/Dashboard';
import Jobs from './pages/Jobs';
import Resume from './pages/Resume';
import Tracker from './pages/Tracker';
import Profile from './pages/Profile';
import Login from './pages/Login';

import { useAuth } from './hooks/useAuth';

export function App() {
  const { user } = useAuth();
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  if (!user) {
    return <Login />;
  }

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <Navbar onOpenNotifications={() => setNotificationsOpen(!notificationsOpen)} />
        <NotificationCard isOpen={notificationsOpen} onClose={() => setNotificationsOpen(false)} />
        
        <main className="page-body">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/tracker" element={<Tracker />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
