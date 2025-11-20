import React, { useState } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, Map, User, Calendar, MessageSquare, LogOut } from 'lucide-react';
import { HomePage } from './pages/Home';
import { FindBuddyPage } from './pages/FindBuddy';
import { ItineraryPage } from './pages/ItineraryGenerator';
import { CURRENT_USER } from './constants';

const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link
      to={to}
      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
        isActive 
          ? 'bg-primary text-white shadow-lg shadow-primary/30' 
          : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </Link>
  );
};

const Sidebar = () => {
  return (
    <aside className="w-64 bg-white h-screen fixed left-0 top-0 border-r border-gray-100 hidden md:flex flex-col z-50">
      <div className="p-8">
        <div className="flex items-center space-x-2 text-primary mb-8">
          <Map size={32} strokeWidth={2.5} />
          <span className="text-2xl font-bold tracking-tight">TravelBuddy</span>
        </div>
        
        <nav className="space-y-2">
          <NavItem to="/" icon={Home} label="Dashboard" />
          <NavItem to="/find-buddy" icon={User} label="Find Buddies" />
          <NavItem to="/itinerary" icon={Calendar} label="AI Planner" />
          <NavItem to="/messages" icon={MessageSquare} label="Messages" />
        </nav>
      </div>

      <div className="mt-auto p-8 border-t border-gray-50">
        <div className="flex items-center space-x-3 mb-4">
          <img 
            src={CURRENT_USER.avatar} 
            alt="Profile" 
            className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100"
          />
          <div>
            <p className="text-sm font-bold text-gray-900">{CURRENT_USER.name}</p>
            <p className="text-xs text-gray-500">Free Plan</p>
          </div>
        </div>
        <button className="flex items-center space-x-2 text-gray-400 hover:text-red-500 transition-colors text-sm font-medium">
          <LogOut size={16} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

const MobileNav = () => {
    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 flex justify-around p-4 pb-6">
             <Link to="/" className="p-2 text-gray-500 hover:text-primary"><Home size={24} /></Link>
             <Link to="/find-buddy" className="p-2 text-gray-500 hover:text-primary"><User size={24} /></Link>
             <Link to="/itinerary" className="p-2 text-gray-500 hover:text-primary"><Calendar size={24} /></Link>
        </nav>
    )
}

const App = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-gray-50">
        <Sidebar />
        <main className="md:ml-64 min-h-screen pb-20 md:pb-0">
          <div className="max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/find-buddy" element={<FindBuddyPage />} />
              <Route path="/itinerary" element={<ItineraryPage />} />
              <Route path="/messages" element={<div className="p-8 text-center text-gray-500">Message Center Coming Soon</div>} />
            </Routes>
          </div>
        </main>
        <MobileNav />
      </div>
    </HashRouter>
  );
};

export default App;