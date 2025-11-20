import React, { useState } from 'react';
import { MOCK_USERS, CURRENT_USER } from '../constants';
import { checkCompatibility } from '../services/geminiService';
import { User, LoadingState } from '../types';
import { CheckCircle, XCircle, Sparkles, MapPin, Loader2, User as UserIcon } from 'lucide-react';

export const FindBuddyPage = () => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [compatibility, setCompatibility] = useState<{ score: number; analysis: string } | null>(null);
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);

  const handleAnalyze = async (user: User) => {
    setSelectedUser(user);
    setCompatibility(null);
    setStatus(LoadingState.LOADING);
    
    const result = await checkCompatibility(CURRENT_USER, user);
    setCompatibility(result);
    setStatus(LoadingState.SUCCESS);
  };

  return (
    <div className="p-6 md:p-12 max-w-6xl mx-auto">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Find Your Travel Buddy</h1>
        <p className="text-gray-500 mt-2">Connect with travelers who share your interests and travel style.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* List of Users */}
        <div className="space-y-6">
          {MOCK_USERS.map((user) => (
            <div 
              key={user.id} 
              className={`bg-white p-6 rounded-2xl border transition-all cursor-pointer ${
                selectedUser?.id === user.id 
                  ? 'border-primary ring-2 ring-primary/20 shadow-lg' 
                  : 'border-gray-100 hover:border-gray-200 hover:shadow-md'
              }`}
              onClick={() => {
                  if (selectedUser?.id !== user.id) {
                      setSelectedUser(user);
                      setCompatibility(null);
                      setStatus(LoadingState.IDLE);
                  }
              }}
            >
              <div className="flex items-start space-x-4">
                <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full object-cover" />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 flex items-center">
                        {user.name}
                        {user.verified && <CheckCircle size={16} className="ml-1 text-blue-500" fill="currentColor" stroke="white" />}
                        </h3>
                        <div className="flex items-center text-gray-500 text-sm mt-1">
                        <MapPin size={12} className="mr-1" />
                        {user.location}
                        </div>
                    </div>
                    <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2.5 py-1 rounded-full">
                        {user.travelStyle}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mt-3 text-sm">{user.bio}</p>
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {user.interests.map(interest => (
                      <span key={interest} className="text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded-md border border-gray-100">
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compatibility Panel */}
        <div className="lg:sticky lg:top-8 h-fit">
          {selectedUser ? (
            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8 overflow-hidden relative">
               {/* Decorative Background */}
               <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-primary/5 rounded-full blur-2xl"></div>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-900">AI Compatibility Check</h2>
                    <Sparkles className="text-secondary" />
                </div>

                <div className="flex items-center space-x-4 mb-8 bg-gray-50 p-4 rounded-xl">
                    <div className="flex -space-x-3">
                        <img src={CURRENT_USER.avatar} className="w-10 h-10 rounded-full border-2 border-white" alt="Me" />
                        <img src={selectedUser.avatar} className="w-10 h-10 rounded-full border-2 border-white" alt="Them" />
                    </div>
                    <div className="text-sm text-gray-600">
                        Checking match between <span className="font-semibold text-gray-900">You</span> and <span className="font-semibold text-gray-900">{selectedUser.name}</span>
                    </div>
                </div>

                {status === LoadingState.IDLE && (
                    <button 
                        onClick={() => handleAnalyze(selectedUser)}
                        className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2"
                    >
                        <Sparkles size={18} />
                        <span>Analyze Match with Gemini</span>
                    </button>
                )}

                {status === LoadingState.LOADING && (
                    <div className="flex flex-col items-center justify-center py-12 space-y-4">
                        <Loader2 className="animate-spin text-primary" size={40} />
                        <p className="text-gray-500 text-sm animate-pulse">Analyzing travel styles and interests...</p>
                    </div>
                )}

                {status === LoadingState.SUCCESS && compatibility && (
                    <div className="animate-fade-in">
                        <div className="flex items-center justify-center mb-6">
                             <div className="relative">
                                <svg className="w-32 h-32 transform -rotate-90">
                                    <circle
                                        className="text-gray-100"
                                        strokeWidth="8"
                                        stroke="currentColor"
                                        fill="transparent"
                                        r="58"
                                        cx="64"
                                        cy="64"
                                    />
                                    <circle
                                        className={`${compatibility.score > 70 ? 'text-green-500' : compatibility.score > 40 ? 'text-secondary' : 'text-red-500'} transition-all duration-1000 ease-out`}
                                        strokeWidth="8"
                                        strokeDasharray={365}
                                        strokeDashoffset={365 - (365 * compatibility.score) / 100}
                                        strokeLinecap="round"
                                        stroke="currentColor"
                                        fill="transparent"
                                        r="58"
                                        cx="64"
                                        cy="64"
                                    />
                                </svg>
                                <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center flex-col">
                                    <span className="text-3xl font-bold text-gray-900">{compatibility.score}%</span>
                                    <span className="text-xs text-gray-500 uppercase font-medium">Match</span>
                                </div>
                             </div>
                        </div>
                        
                        <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                            <h4 className="text-sm font-bold text-gray-900 mb-2">AI Analysis</h4>
                            <p className="text-sm text-gray-600 leading-relaxed">{compatibility.analysis}</p>
                        </div>

                        <button className="w-full mt-6 border-2 border-gray-900 text-gray-900 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors">
                            Start Chat with {selectedUser.name.split(' ')[0]}
                        </button>
                    </div>
                )}
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-gray-400 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 p-12 text-center">
                <div>
                    <UserIcon size={48} className="mx-auto mb-4 opacity-20" />
                    <p>Select a traveler to see<br/>your AI compatibility score</p>
                </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};