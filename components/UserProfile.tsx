
import React from 'react';
import { X, User, CreditCard, BarChart, LogOut, Zap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface UserProfileProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenUpgrade: () => void;
}

export const UserProfile: React.FC<UserProfileProps> = ({ isOpen, onClose, onOpenUpgrade }) => {
  const { user, logout, remainingSearches } = useAuth();
  
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-[150] flex justify-end">
       <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={onClose} />
       
       <div className="relative w-full max-w-md h-full bg-slate-900 border-l border-slate-800 shadow-2xl p-6 animate-in slide-in-from-right duration-300">
          <button onClick={onClose} className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors">
             <X className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-4 mb-12 mt-4">
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center border-2 border-slate-700">
                  <User className="w-8 h-8 text-slate-400" />
              </div>
              <div>
                  <h3 className="text-xl font-bold text-white">{user.name}</h3>
                  <p className="text-slate-500 text-sm">{user.email}</p>
                  <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase tracking-wider border border-blue-500/20">
                      {user.plan} Plan
                  </div>
              </div>
          </div>

          <div className="space-y-6">
              {/* Usage Stats */}
              <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800">
                  <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                      <BarChart className="w-4 h-4" /> Daily Usage
                  </h4>
                  
                  <div className="mb-2 flex justify-between text-sm">
                      <span className="text-white font-medium">{user.dailySearches} searches used</span>
                      <span className="text-slate-500">{user.plan === 'free' ? '3 limit' : 'Unlimited'}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${remainingSearches === 0 && user.plan === 'free' ? 'bg-red-500' : 'bg-blue-500'}`} 
                        style={{ width: user.plan === 'free' ? `${(user.dailySearches / 3) * 100}%` : '5%' }}
                      ></div>
                  </div>
                  {user.plan === 'free' && remainingSearches === 0 && (
                      <p className="mt-3 text-red-400 text-xs flex items-center gap-1">
                          <X className="w-3 h-3" /> Limit reached for today
                      </p>
                  )}
              </div>

              {/* Actions */}
              <div className="space-y-2">
                   {user.plan === 'free' && (
                       <button 
                         onClick={() => { onClose(); onOpenUpgrade(); }}
                         className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-90 text-white p-4 rounded-xl flex items-center justify-between font-bold shadow-lg transition-all group"
                       >
                           <span className="flex items-center gap-3"><Zap className="w-5 h-5" /> Upgrade to Pro</span>
                           <span className="bg-white/20 px-2 py-1 rounded text-xs group-hover:bg-white/30 transition-colors">Get Unlimited</span>
                       </button>
                   )}
                   
                   <button className="w-full bg-slate-800 hover:bg-slate-700 text-white p-4 rounded-xl flex items-center gap-3 font-medium transition-colors border border-slate-700">
                       <CreditCard className="w-5 h-5 text-slate-400" /> Manage Subscription
                   </button>
              </div>
          </div>

          <div className="absolute bottom-6 left-6 right-6">
              <button 
                onClick={logout}
                className="w-full py-4 text-slate-500 hover:text-red-400 flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest transition-colors"
              >
                  <LogOut className="w-4 h-4" /> Sign Out
              </button>
          </div>
       </div>
    </div>
  );
};
