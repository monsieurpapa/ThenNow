
import React, { useState } from 'react';
import { X, Check, Loader2, Zap, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Plan } from '../types';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose }) => {
  const { user, upgradePlan } = useAuth();
  const [loadingPlan, setLoadingPlan] = useState<Plan | null>(null);

  if (!isOpen) return null;

  const handleUpgrade = async (plan: Plan) => {
    setLoadingPlan(plan);
    await upgradePlan(plan);
    setLoadingPlan(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-12 shadow-2xl overflow-y-auto max-h-[90vh] animate-in fade-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors z-10">
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">Upgrade Your Access</h2>
            <p className="text-slate-400 text-lg">Remove limits and unlock deep archives.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {/* Free Plan (Current) */}
            <div className={`rounded-2xl p-8 border ${user?.plan === 'free' ? 'bg-slate-800/50 border-blue-500' : 'bg-slate-950 border-slate-800'} relative`}>
                <h3 className="text-xl font-bold text-white mb-2">Citizen</h3>
                <div className="text-3xl font-black text-white mb-6">$0</div>
                <ul className="space-y-4 mb-8 text-sm text-slate-400">
                    <li className="flex items-center gap-3"><Check className="w-4 h-4 text-slate-600" /> 3 Searches / day</li>
                    <li className="flex items-center gap-3"><Check className="w-4 h-4 text-slate-600" /> Basic History</li>
                    <li className="flex items-center gap-3"><Check className="w-4 h-4 text-slate-600" /> Ad-supported</li>
                </ul>
                <button disabled className="w-full py-3 rounded-xl bg-slate-800 text-slate-500 font-bold border border-slate-700 cursor-not-allowed">
                    Current Plan
                </button>
            </div>

            {/* Pro Plan */}
            <div className="rounded-2xl p-8 border border-blue-500 bg-slate-900 relative shadow-2xl shadow-blue-900/20 transform md:-translate-y-4">
                <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl rounded-tr-xl uppercase tracking-widest">Recommended</div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    Activist <Zap className="w-5 h-5 text-yellow-400 fill-current" />
                </h3>
                <div className="text-3xl font-black text-white mb-6">$9 <span className="text-sm font-normal text-slate-500">/mo</span></div>
                <ul className="space-y-4 mb-8 text-sm text-slate-300">
                    <li className="flex items-center gap-3"><Check className="w-4 h-4 text-blue-500" /> <b>Unlimited</b> Searches</li>
                    <li className="flex items-center gap-3"><Check className="w-4 h-4 text-blue-500" /> HD Video Downloads</li>
                    <li className="flex items-center gap-3"><Check className="w-4 h-4 text-blue-500" /> Full Archive History</li>
                    <li className="flex items-center gap-3"><Check className="w-4 h-4 text-blue-500" /> Priority Support</li>
                </ul>
                <button 
                    onClick={() => handleUpgrade('pro')}
                    disabled={user?.plan === 'pro' || !!loadingPlan}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold hover:opacity-90 transition-all shadow-lg flex items-center justify-center gap-2"
                >
                    {loadingPlan === 'pro' ? <Loader2 className="w-5 h-5 animate-spin" /> : (user?.plan === 'pro' ? 'Active' : 'Upgrade Now')}
                </button>
            </div>
        </div>
        
        <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm">Need a Newsroom plan? <a href="#" className="text-blue-400 hover:underline">Contact Sales</a></p>
        </div>
      </div>
    </div>
  );
};
