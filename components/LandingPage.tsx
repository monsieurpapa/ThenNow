
import React from 'react';
import { ArrowUpRight, Database, Zap, ShieldCheck, Check, Fingerprint, Cpu } from 'lucide-react';
import { useLanguage } from '../utils/i18n';

interface LandingPageProps {
  onPricingAction?: (plan: 'free' | 'pro') => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onPricingAction }) => {
  const { t } = useLanguage();

  return (
    <div className="w-full">
        {/* Infinite Marquee Section */}
        <div className="w-full bg-slate-950 border-y border-white/5 overflow-hidden py-4">
            <div className="animate-marquee whitespace-nowrap flex gap-12 text-slate-500 font-mono text-xs md:text-sm tracking-[0.2em] uppercase font-bold">
                <span>{t.landing.marquee}</span>
                <span>•</span>
                <span>{t.landing.marquee}</span>
            </div>
        </div>

        {/* How It Works / Value Prop */}
        <div id="how-it-works" className="py-24 border-b border-white/5 relative">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-blue-500/5 blur-3xl rounded-full pointer-events-none"></div>
            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-8 leading-[0.9]">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">{t.landing.faceFacts}</span>
                    </h2>
                    <p className="text-slate-400 text-lg md:text-xl max-w-md leading-relaxed mb-8">
                        {t.landing.faceFactsDesc}
                    </p>
                    <button className="text-white border-b border-blue-500 pb-1 hover:text-blue-400 transition-colors uppercase tracking-widest text-sm font-bold">
                        {t.landing.methodology}
                    </button>
                </div>
                <div className="space-y-6">
                    <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-blue-500/50 transition-all group">
                        <Database className="w-10 h-10 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="text-xl font-bold text-white mb-2">{t.landing.deepArchives}</h3>
                        <p className="text-slate-500 leading-relaxed">{t.landing.deepArchivesDesc}</p>
                    </div>
                     <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 hover:border-purple-500/50 transition-all group">
                        <Zap className="w-10 h-10 text-purple-500 mb-4 group-hover:scale-110 transition-transform" />
                        <h3 className="text-xl font-bold text-white mb-2">{t.landing.realTime}</h3>
                        <p className="text-slate-500 leading-relaxed">{t.landing.realTimeDesc}</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Discover / Grid */}
        <div id="discover" className="py-24">
            <div className="flex justify-between items-end mb-12 px-2">
                <div>
                    <span className="text-blue-500 font-mono text-xs tracking-widest uppercase mb-2 block">{t.landing.featured}</span>
                    <h3 className="text-3xl md:text-4xl font-bold text-white">{t.landing.trendingAnalysis}</h3>
                </div>
                <button className="text-slate-400 hover:text-white flex items-center gap-2 text-sm font-semibold transition-colors">
                    {t.landing.viewArchive} <ArrowUpRight className="w-4 h-4" />
                </button>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
                {[
                    { name: "Economic Policy", date: "2016 vs 2024", img: "https://images.unsplash.com/photo-1526304640152-d4619684e484?auto=format&fit=crop&q=80&w=800" },
                    { name: "Foreign Relations", date: "2008 vs 2023", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800" },
                    { name: "Energy & Climate", date: "1990 vs 2024", img: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&q=80&w=800" }
                ].map((item, i) => (
                    <div key={i} className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-slate-900 cursor-pointer border border-slate-800">
                        <img src={item.img} alt={item.name} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-30 group-hover:scale-105 transition-all duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
                        <div className="absolute inset-0 flex flex-col justify-end p-8">
                            <span className="inline-block px-2 py-1 bg-blue-500/20 text-blue-300 text-[10px] font-bold uppercase tracking-widest rounded mb-3 w-fit backdrop-blur-sm">
                                {item.date}
                            </span>
                            <h4 className="text-2xl font-bold text-white leading-tight mb-2 group-hover:translate-x-1 transition-transform">{item.name}</h4>
                            <div className="w-8 h-1 bg-blue-500 rounded-full group-hover:w-16 transition-all duration-300"></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Pricing Section */}
        <div id="pricing" className="py-24 border-t border-white/5 bg-slate-950 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-blue-600/5 blur-[100px] pointer-events-none"></div>
            
            <div className="text-center mb-16 relative z-10">
                <span className="text-blue-500 font-mono text-xs tracking-widest uppercase mb-2 block">Membership</span>
                <h3 className="text-3xl md:text-5xl font-bold text-white mb-4">{t.landing.pricing.title}</h3>
                <p className="text-slate-400 max-w-lg mx-auto">{t.landing.pricing.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4 relative z-10">
                {/* Free Plan */}
                <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-8 hover:bg-slate-900/60 transition-colors flex flex-col">
                    <div className="mb-6">
                        <h4 className="text-lg font-bold text-slate-300 mb-2">{t.landing.pricing.free.title}</h4>
                        <div className="text-4xl font-black text-white">{t.landing.pricing.free.price}</div>
                    </div>
                    <ul className="space-y-4 mb-8 flex-1">
                        {t.landing.pricing.free.features.map((feature, i) => (
                            <li key={i} className="flex items-center gap-3 text-slate-400 text-sm">
                                <Check className="w-4 h-4 text-slate-600" /> {feature}
                            </li>
                        ))}
                    </ul>
                    <button 
                        onClick={() => onPricingAction && onPricingAction('free')}
                        className="w-full py-3 rounded-xl border border-slate-700 text-white font-bold hover:bg-slate-800 transition-colors"
                    >
                        {t.landing.pricing.cta}
                    </button>
                </div>

                {/* Pro Plan */}
                <div className="bg-slate-900 border border-blue-500/30 rounded-2xl p-8 relative shadow-2xl shadow-blue-900/20 transform md:-translate-y-4">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white">Most Popular</div>
                    <div className="mb-6">
                        <h4 className="text-lg font-bold text-blue-400 mb-2">{t.landing.pricing.pro.title}</h4>
                        <div className="flex items-baseline gap-1">
                            <span className="text-4xl font-black text-white">{t.landing.pricing.pro.price}</span>
                            <span className="text-slate-500 text-sm">{t.landing.pricing.pro.period}</span>
                        </div>
                    </div>
                    <ul className="space-y-4 mb-8 flex-1">
                        {t.landing.pricing.pro.features.map((feature, i) => (
                            <li key={i} className="flex items-center gap-3 text-slate-300 text-sm">
                                <Check className="w-4 h-4 text-blue-500" /> {feature}
                            </li>
                        ))}
                    </ul>
                    <button 
                         onClick={() => onPricingAction && onPricingAction('pro')}
                         className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold hover:opacity-90 transition-opacity shadow-lg shadow-blue-600/20"
                    >
                        {t.landing.pricing.cta}
                    </button>
                </div>

                {/* Enterprise Plan */}
                <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-8 hover:bg-slate-900/60 transition-colors flex flex-col">
                    <div className="mb-6">
                        <h4 className="text-lg font-bold text-slate-300 mb-2">{t.landing.pricing.org.title}</h4>
                        <div className="text-4xl font-black text-white">{t.landing.pricing.org.price}</div>
                    </div>
                    <ul className="space-y-4 mb-8 flex-1">
                        {t.landing.pricing.org.features.map((feature, i) => (
                            <li key={i} className="flex items-center gap-3 text-slate-400 text-sm">
                                <Check className="w-4 h-4 text-purple-500" /> {feature}
                            </li>
                        ))}
                    </ul>
                    <button className="w-full py-3 rounded-xl border border-slate-700 text-white font-bold hover:bg-slate-800 transition-colors">
                        {t.landing.pricing.cta}
                    </button>
                </div>
            </div>
        </div>

        {/* FAQ Section */}
        <div id="faq" className="py-24 border-t border-white/5">
             <div className="text-center mb-16">
                 <h3 className="text-3xl font-bold text-white mb-4">{t.landing.faqTitle}</h3>
                 <p className="text-slate-400 max-w-lg mx-auto">{t.landing.faqDesc}</p>
             </div>
             
             <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {[
                    { q: t.landing.q1, a: t.landing.a1 },
                    { q: t.landing.q2, a: t.landing.a2 },
                    { q: "Can I use this for local politicians?", a: "Yes, as long as there is a digital footprint (articles, transcripts, videos) available online, our search grounding can find it." },
                    { q: "How are the 'verdicts' determined?", a: "Verdicts (Contradiction, Evolution, Consistent) are determined by analyzing the semantic difference between past and present statements in their specific contexts." }
                ].map((item, i) => (
                    <div key={i} className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-8 hover:bg-slate-800/60 transition-colors">
                        <h4 className="font-bold text-white mb-3 flex items-center gap-2">
                            <ShieldCheck className="w-5 h-5 text-emerald-500" />
                            {item.q}
                        </h4>
                        <p className="text-slate-400 text-sm leading-relaxed">{item.a}</p>
                    </div>
                ))}
             </div>
        </div>

        {/* About Section */}
        <div id="about" className="py-24 border-t border-white/5 bg-slate-900/30">
            <div className="max-w-7xl mx-auto px-4">
                <div className="mb-12">
                     <h3 className="text-3xl md:text-4xl font-black text-white mb-6">{t.landing.about.title}</h3>
                </div>
                
                <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 mb-2">
                             <div className="p-2 bg-blue-500/20 rounded-lg">
                                <Fingerprint className="w-6 h-6 text-blue-400" />
                             </div>
                             <h4 className="text-xl font-bold text-white">{t.landing.about.missionTitle}</h4>
                        </div>
                        <p className="text-slate-400 leading-relaxed text-lg">
                            {t.landing.about.mission}
                        </p>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3 mb-2">
                             <div className="p-2 bg-purple-500/20 rounded-lg">
                                <Cpu className="w-6 h-6 text-purple-400" />
                             </div>
                             <h4 className="text-xl font-bold text-white">{t.landing.about.techTitle}</h4>
                        </div>
                        <p className="text-slate-400 leading-relaxed text-lg">
                            {t.landing.about.tech}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}
