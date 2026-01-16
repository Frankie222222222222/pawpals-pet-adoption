
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Discovery from './screens/Discovery';
import PetDetails from './screens/PetDetails';
import Onboarding from './screens/Onboarding';
import Signup from './screens/Signup';
import Login from './screens/Login';
import Application from './screens/Application';
import Profile from './screens/Profile';
import PetLife from './screens/PetLife';

const BottomNav: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const navItems = [
    { label: 'Feed', icon: 'home', path: '/feed' },
    { label: 'Explore', icon: 'explore', path: '/discovery' },
    { label: 'Adopt', icon: 'pets', path: '/application' },
    { label: 'Profile', icon: 'person', path: '/profile' }
  ];

  if (['/', '/signup', '/login'].includes(location.pathname) || location.pathname.startsWith('/pet/')) {
    return null;
  }

  return (
    <footer className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto bg-white/90 dark:bg-background-dark/90 backdrop-blur-lg border-t border-zinc-100 dark:border-zinc-800 px-6 py-3 flex items-center justify-between z-40">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button 
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-primary' : 'text-zinc-400'}`}
          >
            <span className={`material-symbols-outlined ${isActive ? 'filled-icon' : ''}`}>{item.icon}</span>
            <span className="text-[10px] font-bold">{item.label}</span>
          </button>
        );
      })}
    </footer>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="max-w-[480px] mx-auto min-h-screen bg-background-light dark:bg-background-dark relative flex flex-col shadow-2xl overflow-x-hidden">
        <Routes>
          <Route path="/" element={<Onboarding />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/discovery" element={<Discovery />} />
          <Route path="/feed" element={<PetLife />} />
          <Route path="/pet/:id" element={<PetDetails />} />
          <Route path="/application" element={<Application />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
        <BottomNav />
      </div>
    </HashRouter>
  );
};

export default App;
