import React from 'react';
import { MOCK_TRIPS, CURRENT_USER } from '../constants';
import { MapPin, Calendar, Users, ArrowRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HomePage = () => {
  return (
    <div className="p-6 md:p-12 space-y-10">
      {/* Hero Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {CURRENT_USER.name.split(' ')[0]}! 👋</h1>
          <p className="text-gray-500 mt-2">You have 2 upcoming trips and 3 new buddy matches.</p>
        </div>
        <Link 
          to="/itinerary"
          className="flex items-center space-x-2 bg-primary hover:bg-primary/90 text-white px-5 py-3 rounded-xl font-medium transition-all shadow-lg shadow-primary/25"
        >
          <Plus size={18} />
          <span>Plan New Trip</span>
        </Link>
      </header>

      {/* Featured Trips Grid */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-gray-900">Recommended Trips for You</h2>
          <Link to="/find-buddy" className="text-primary text-sm font-medium hover:underline flex items-center">
            View All <ArrowRight size={14} className="ml-1" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_TRIPS.map((trip) => (
            <div key={trip.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all group">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={trip.image} 
                  alt={trip.destination} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-800 flex items-center">
                  <MapPin size={12} className="mr-1 text-secondary" />
                  {trip.destination}
                </div>
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{trip.destination} Adventure</h3>
                  <span className="text-primary font-bold">${trip.budget}</span>
                </div>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{trip.description}</p>
                
                <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-gray-50">
                  <div className="flex items-center space-x-1">
                    <Calendar size={14} />
                    <span>{trip.startDate}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users size={14} />
                    <span>Looking for buddy</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats / Quick View */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-lg font-semibold opacity-90">Total Distance</h3>
            <p className="text-4xl font-bold mt-2">12,450 <span className="text-xl font-normal opacity-70">km</span></p>
        </div>
        <div className="bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-lg font-semibold opacity-90">Countries Visited</h3>
            <p className="text-4xl font-bold mt-2">14 <span className="text-xl font-normal opacity-70">countries</span></p>
        </div>
        <div className="bg-gradient-to-br from-secondary to-orange-500 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-lg font-semibold opacity-90">Trip Budget</h3>
            <p className="text-4xl font-bold mt-2">$4,200 <span className="text-xl font-normal opacity-70">saved</span></p>
        </div>
      </section>
    </div>
  );
};