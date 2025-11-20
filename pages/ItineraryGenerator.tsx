import React, { useState } from 'react';
import { generateTripItinerary } from '../services/geminiService';
import { Itinerary, LoadingState } from '../types';
import { Map, Calendar, DollarSign, Heart, Sparkles, Loader2, ChevronDown, ChevronUp, Printer, MapPin } from 'lucide-react';

export const ItineraryPage = () => {
  const [formData, setFormData] = useState({
    destination: 'Paris, France',
    days: 3,
    budget: 'Moderate',
    interests: 'Art, Food, History'
  });
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);
  const [expandedDay, setExpandedDay] = useState<number | null>(1);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(LoadingState.LOADING);
    setItinerary(null);
    
    const result = await generateTripItinerary(
      formData.destination,
      formData.days,
      formData.budget,
      formData.interests.split(',').map(i => i.trim())
    );

    if (result) {
      setItinerary(result);
      setStatus(LoadingState.SUCCESS);
    } else {
      setStatus(LoadingState.ERROR);
    }
  };

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Input Form */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-center space-x-2 mb-6 text-primary">
              <Sparkles size={24} />
              <h2 className="text-xl font-bold text-gray-900">Plan Your Trip</h2>
            </div>
            
            <form onSubmit={handleGenerate} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Destination</label>
                <div className="relative">
                  <Map className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    value={formData.destination}
                    onChange={(e) => setFormData({...formData, destination: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    placeholder="e.g. Tokyo, Japan"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Duration (Days)</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="number" 
                    min="1"
                    max="14"
                    value={formData.days}
                    onChange={(e) => setFormData({...formData, days: parseInt(e.target.value)})}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Budget Level</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <select 
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white appearance-none"
                  >
                    <option>Budget</option>
                    <option>Moderate</option>
                    <option>Luxury</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Interests</label>
                <div className="relative">
                  <Heart className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    value={formData.interests}
                    onChange={(e) => setFormData({...formData, interests: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    placeholder="e.g. Museums, Hiking"
                  />
                </div>
              </div>

              <button 
                type="submit"
                disabled={status === LoadingState.LOADING}
                className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {status === LoadingState.LOADING ? (
                    <>
                        <Loader2 className="animate-spin mr-2" size={20} />
                        Generating...
                    </>
                ) : (
                    'Generate Itinerary'
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Results Display */}
        <div className="lg:col-span-8">
          {status === LoadingState.IDLE && (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-3xl bg-gray-50/50">
              <Map size={64} className="opacity-20 mb-4" />
              <p className="text-lg font-medium">Enter your details to generate a custom trip plan</p>
            </div>
          )}

          {status === LoadingState.LOADING && (
             <div className="h-full min-h-[400px] flex flex-col items-center justify-center">
                <div className="relative w-24 h-24 mb-8">
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-gray-100 rounded-full"></div>
                    <div className="absolute top-0 left-0 w-full h-full border-4 border-primary rounded-full border-t-transparent animate-spin"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-800">Crafting your perfect trip...</h3>
                <p className="text-gray-500 mt-2">Our AI is looking for the best spots in {formData.destination}</p>
             </div>
          )}

          {status === LoadingState.SUCCESS && itinerary && (
            <div className="animate-fade-in space-y-6">
                <div className="flex justify-between items-end border-b border-gray-200 pb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{itinerary.title}</h1>
                        <p className="text-gray-500 mt-1 flex items-center">
                            <MapPin size={16} className="mr-1" /> {itinerary.destination} • {itinerary.days.length} Days
                        </p>
                    </div>
                    <button className="p-2 text-gray-400 hover:text-gray-900 transition-colors bg-gray-100 rounded-lg">
                        <Printer size={20} />
                    </button>
                </div>

                <div className="space-y-4">
                    {itinerary.days.map((day) => (
                        <div key={day.day} className="bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                            <button 
                                onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                                className="w-full flex items-center justify-between p-5 bg-gray-50/50 hover:bg-gray-50 transition-colors"
                            >
                                <div className="flex items-center space-x-4">
                                    <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                                        {day.day}
                                    </div>
                                    <h3 className="text-lg font-bold text-gray-900">{day.title}</h3>
                                </div>
                                {expandedDay === day.day ? <ChevronUp size={20} className="text-gray-400"/> : <ChevronDown size={20} className="text-gray-400"/>}
                            </button>
                            
                            {expandedDay === day.day && (
                                <div className="p-5 border-t border-gray-100">
                                    <div className="relative pl-8 border-l-2 border-gray-100 space-y-8 ml-4 py-2">
                                        {day.activities.map((act, idx) => (
                                            <div key={idx} className="relative">
                                                <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-white bg-primary shadow-sm"></div>
                                                <div className="flex flex-col sm:flex-row sm:items-baseline sm:space-x-4">
                                                    <span className="text-sm font-mono font-bold text-primary w-16 shrink-0">{act.time}</span>
                                                    <div>
                                                        <h4 className="font-bold text-gray-900">{act.activity}</h4>
                                                        <div className="text-sm text-gray-500 font-medium mt-0.5 flex items-center">
                                                            <MapPin size={12} className="mr-1" /> {act.location}
                                                        </div>
                                                        <p className="text-sm text-gray-600 mt-2 italic">"{act.notes}"</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
          )}

            {status === LoadingState.ERROR && (
                <div className="bg-red-50 text-red-800 p-8 rounded-2xl text-center border border-red-100">
                    <h3 className="text-lg font-bold mb-2">Oops! Something went wrong.</h3>
                    <p>We couldn't generate the itinerary. Please check your API Key or try again later.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};