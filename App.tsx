
import React, { useState, useEffect, useRef } from 'react';
import { SearchSection } from './components/SearchSection';
import { ComparisonCard } from './components/ComparisonCard';
import { SkeletonCard } from './components/SkeletonCard';
import { VideoGrid } from './components/VideoGrid';
import { LandingPage } from './components/LandingPage';
import { checkPolitician } from './services/gemini';
import { FactCheckResult, SearchState, Language } from './types';
import { ArrowLeft, Share2, Menu, X, Globe, AlertCircle, Check, ChevronDown, ChevronUp, Download, Twitter, Linkedin, AlertTriangle, User, LogIn, Lock } from 'lucide-react';
import { LanguageProvider, useLanguage } from './utils/i18n';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AuthModal } from './components/AuthModal';
import { UpgradeModal } from './components/UpgradeModal';
import { UserProfile } from './components/UserProfile';
import { ShareModal } from './components/ShareModal';

// Extend Window interface for html2canvas
declare global {
  interface Window {
    html2canvas: any;
  }
}

// Inner App component that uses the context
const MainApp: React.FC = () => {
  const [state, setState] = useState<SearchState>({
    status: 'idle',
    data: null
  });
  const [currentTerm, setCurrentTerm] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [toast, setToast] = useState<{msg: string, visible: boolean} | null>(null);
  const [visibleCount, setVisibleCount] = useState(2);
  const [isDownloading, setIsDownloading] = useState(false);
  const [showDisclaimer, setShowDisclaimer] = useState(true);
  
  // Auth & UI States
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  
  const resultsRef = useRef<HTMLDivElement>(null);
  
  const { language, setLanguage, t } = useLanguage();
  const { user, incrementSearchCount } = useAuth();

  // Load history on mount
  useEffect(() => {
    const saved = localStorage.getItem('tn_search_history');
    if (saved) {
        try {
            setHistory(JSON.parse(saved));
        } catch (e) {
            console.error("Failed to parse history");
        }
    }

    // Check URL parameters for deep linking
    try {
      const params = new URLSearchParams(window.location.search);
      const query = params.get('q');
      if (query) {
          // Note: Deep link search might bypass auth check initially, 
          // but for this implementation we will allow it once anonymously or prompt.
          // For now, let's treat it as a standard search attempt.
          // We defer this call until after render to ensure context is ready, 
          // but useEffect is fine. We just need to handle the gating inside handleSearch.
      }
    } catch (e) {
      console.debug("Could not read URL params");
    }
  }, []);

  // Reset visible count when new data arrives
  useEffect(() => {
    if (state.data) {
      setVisibleCount(2);
    }
  }, [state.data]);

  const showToast = (msg: string) => {
    setToast({ msg, visible: true });
    setTimeout(() => setToast(prev => prev ? { ...prev, visible: false } : null), 3000);
  };

  const saveToHistory = (term: string) => {
     const cleanTerm = term.trim();
     if (!cleanTerm) return;
     
     // Remove duplicates and keep top 5
     const newHistory = [cleanTerm, ...history.filter(h => h.toLowerCase() !== cleanTerm.toLowerCase())].slice(0, 5);
     setHistory(newHistory);
     localStorage.setItem('tn_search_history', JSON.stringify(newHistory));
  };

  const removeHistoryItem = (termToRemove: string) => {
      const newHistory = history.filter(h => h !== termToRemove);
      setHistory(newHistory);
      localStorage.setItem('tn_search_history', JSON.stringify(newHistory));
  };

  const clearHistory = () => {
      setHistory([]);
      localStorage.removeItem('tn_search_history');
  };

  const updateUrl = (term: string) => {
      try {
        if (window.location.protocol === 'blob:') return;
        const url = new URL(window.location.href);
        if (term) {
            url.searchParams.set('q', term);
        } else {
            url.searchParams.delete('q');
        }
        window.history.pushState({}, '', url.toString());
      } catch (e) {
        console.debug("URL update suppressed:", e);
      }
  };

  const handleSearch = async (term: string) => {
    // Feature Gating Logic
    if (!user) {
        // Guest User - Prompt Login
        setAuthMode('register');
        setShowAuthModal(true);
        // Optionally allow 1 free search here if we wanted to be lenient, 
        // but strict gating is better for demonstrating the feature.
        showToast("Please create a free account to search.");
        return;
    }

    if (!incrementSearchCount()) {
        setShowUpgradeModal(true);
        showToast("Daily search limit reached.");
        return;
    }

    setCurrentTerm(term);
    setState({ status: 'loading', data: null });
    updateUrl(term);

    try {
      const result = await checkPolitician(term, language);
      setState({ status: 'success', data: result });
      saveToHistory(term);
    } catch (error) {
      setState({ status: 'error', data: null, error: t.results.errorMsg });
    }
  };

  const handleShareClick = () => {
      setShowShareModal(true);
  };

  const handleDownloadImage = async () => {
    // Only allow Pro users to download HD images (Example gating)
    if (user?.plan === 'free') {
        setShowUpgradeModal(true);
        showToast("Image download is a Pro feature.");
        return;
    }

    if (!resultsRef.current || !window.html2canvas) return;
    
    setIsDownloading(true);
    showToast("Generating image...");

    try {
      await new Promise(resolve => setTimeout(resolve, 100));

      const canvas = await window.html2canvas(resultsRef.current, {
        backgroundColor: '#0f172a', 
        useCORS: true,
        allowTaint: true,
        scale: 2,
        logging: false,
        onclone: (clonedDoc: Document) => {
           const el = clonedDoc.getElementById('results-container');
           if (el) {
             el.style.padding = '40px'; 
             el.style.backgroundImage = 'linear-gradient(to bottom right, #0f172a, #1e293b)';
             
             const disclaimer = clonedDoc.createElement('div');
             disclaimer.innerText = "Generated by AI. Verify with original sources.";
             disclaimer.style.textAlign = 'center';
             disclaimer.style.opacity = '0.5';
             disclaimer.style.fontSize = '10px';
             disclaimer.style.marginTop = '20px';
             disclaimer.style.color = 'white';
             el.appendChild(disclaimer);
           }
        }
      });

      const link = document.createElement('a');
      link.download = `Then-Now-${state.data?.politicianName.replace(/\s+/g, '-')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      showToast("Download started!");
    } catch (err) {
      console.error("Screenshot failed", err);
      showToast("Failed to generate image.");
    } finally {
      setIsDownloading(false);
    }
  };

  // Live Translation Effect
  useEffect(() => {
    if (state.status === 'success' && currentTerm) {
      handleSearch(currentTerm);
    }
  }, [language]);

  const resetSearch = () => {
    setState({ status: 'idle', data: null });
    setCurrentTerm('');
    updateUrl('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Landing Page Prop Handler
  const handlePricingClick = (plan: 'free' | 'pro') => {
      if (user) {
          if (plan === 'pro' && user.plan !== 'pro') {
              setShowUpgradeModal(true);
          }
      } else {
          setAuthMode('register');
          setShowAuthModal(true);
      }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a]">
      {/* Modals */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} defaultMode={authMode} />
      <UpgradeModal isOpen={showUpgradeModal} onClose={() => setShowUpgradeModal(false)} />
      <UserProfile isOpen={showProfile} onClose={() => setShowProfile(false)} onOpenUpgrade={() => setShowUpgradeModal(true)} />
      <ShareModal 
        isOpen={showShareModal} 
        onClose={() => setShowShareModal(false)} 
        url={window.location.href}
        title={`Then-Now Fact Check: ${state.data?.politicianName}`}
      />

      {/* Toast Notification */}
      {toast && (
          <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] bg-slate-800 text-white px-6 py-3 rounded-full shadow-2xl border border-slate-700 flex items-center gap-3 transition-all duration-300 ${toast.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <Check className="w-4 h-4 text-green-400" />
              <span className="text-sm font-medium">{toast.msg}</span>
          </div>
      )}

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Section */}
            <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer group" onClick={resetSearch}>
               <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-red-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-105 transition-transform duration-200">
                 TN
               </div>
               <div className="flex flex-col">
                 <span className="font-extrabold text-xl tracking-tighter text-white group-hover:text-blue-400 transition-colors leading-none">
                   Then-Now
                 </span>
                 <span className="text-[10px] font-bold text-blue-500 tracking-widest uppercase">Public Beta</span>
               </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
               <a href="#how-it-works" onClick={resetSearch} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">{t.nav.howItWorks}</a>
               <a href="#discover" onClick={resetSearch} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">{t.nav.discover}</a>
               <a href="#pricing" onClick={resetSearch} className="text-sm font-medium text-slate-400 hover:text-white transition-colors">{t.nav.pricing}</a>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
               {/* Language Selector */}
               <div className="hidden md:flex items-center bg-slate-800 rounded-full p-1 border border-slate-700">
                  {(['en', 'fr', 'es'] as Language[]).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`px-3 py-1 rounded-full text-xs font-bold uppercase transition-all ${
                        language === lang 
                        ? 'bg-blue-600 text-white shadow-sm' 
                        : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
               </div>

               {/* Auth / Profile Button */}
               {user ? (
                   <button 
                     onClick={() => setShowProfile(true)}
                     className="hidden md:flex items-center gap-2 pl-2 pr-4 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-full border border-slate-700 transition-all"
                   >
                       <div className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
                           {user.name.charAt(0).toUpperCase()}
                       </div>
                       <span className="text-sm font-medium text-white">{user.name.split(' ')[0]}</span>
                       {user.plan === 'pro' && <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>}
                   </button>
               ) : (
                   <div className="hidden md:flex items-center gap-3">
                       <button 
                         onClick={() => { setAuthMode('login'); setShowAuthModal(true); }}
                         className="text-sm font-bold text-slate-400 hover:text-white transition-colors"
                       >
                           Log In
                       </button>
                       <button 
                         onClick={() => { setAuthMode('register'); setShowAuthModal(true); }}
                         className="bg-white text-slate-950 px-5 py-2 rounded-full font-bold text-sm hover:bg-slate-200 transition-colors"
                       >
                           {t.nav.getStarted}
                       </button>
                   </div>
               )}
              
              {/* Mobile Menu Button */}
              <button 
                className="md:hidden p-2 text-slate-400 hover:text-white"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800">
            <div className="px-4 pt-2 pb-6 space-y-4">
               {/* Mobile Auth */}
               {!user ? (
                   <div className="grid grid-cols-2 gap-3 mb-6 pb-6 border-b border-slate-800">
                       <button 
                         onClick={() => { setAuthMode('login'); setShowAuthModal(true); setIsMenuOpen(false); }}
                         className="py-3 bg-slate-800 text-white rounded-xl font-bold text-sm"
                       >
                           Log In
                       </button>
                       <button 
                         onClick={() => { setAuthMode('register'); setShowAuthModal(true); setIsMenuOpen(false); }}
                         className="py-3 bg-blue-600 text-white rounded-xl font-bold text-sm"
                       >
                           Sign Up
                       </button>
                   </div>
               ) : (
                    <button 
                        onClick={() => { setShowProfile(true); setIsMenuOpen(false); }}
                        className="w-full flex items-center gap-3 py-3 border-b border-slate-800 mb-2"
                    >
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                           {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="text-left">
                            <div className="font-bold text-white">{user.name}</div>
                            <div className="text-xs text-slate-400">{user.email}</div>
                        </div>
                    </button>
               )}

               <div className="flex gap-2 pb-4 border-b border-slate-800">
                  {(['en', 'fr', 'es'] as Language[]).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setLanguage(lang)}
                      className={`flex-1 py-2 rounded-lg text-sm font-bold uppercase transition-all ${
                        language === lang 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
               </div>

               <a href="#how-it-works" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-400 hover:text-white">{t.nav.howItWorks}</a>
               <a href="#discover" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-400 hover:text-white">{t.nav.discover}</a>
               <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-400 hover:text-white">{t.nav.pricing}</a>
               
               {(state.status === 'success' || state.status === 'loading') && (
                 <button 
                   onClick={() => { resetSearch(); setIsMenuOpen(false); }}
                   className="w-full text-left py-3 text-base font-medium text-blue-400 flex items-center gap-2"
                 >
                   <ArrowLeft className="w-4 h-4" /> {t.nav.newSearch}
                 </button>
               )}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 pt-24 pb-12">
        {state.status === 'idle' && (
          <div className="animate-in fade-in duration-700">
             <SearchSection 
               onSearch={handleSearch} 
               isLoading={false} 
               history={history}
               onClearHistory={clearHistory}
               onRemoveHistoryItem={removeHistoryItem}
             />
             <LandingPage onPricingAction={handlePricingClick} />
          </div>
        )}

        {/* LOADING STATE */}
        {state.status === 'loading' && (
          <div className="animate-in fade-in duration-300 pt-8">
             <header className="mb-12 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-slate-800 border border-slate-700 text-slate-400 text-xs font-bold uppercase tracking-widest animate-pulse">
                <span className="w-2 h-2 rounded-full bg-slate-500"></span>
                {t.hero.analyzing}
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-slate-700 mb-4 tracking-tight animate-pulse">
                {currentTerm || "Politician"}
              </h2>
              <div className="h-6 w-full max-w-md bg-slate-800 rounded animate-pulse"></div>
            </header>

            <div className="space-y-8">
               <SkeletonCard />
               <SkeletonCard />
            </div>
          </div>
        )}

        {state.status === 'error' && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
             <div className="bg-red-950/20 border border-red-900/50 p-8 rounded-3xl max-w-md backdrop-blur-sm">
                <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-red-400 mb-3">{t.results.failed}</h2>
                <p className="text-slate-400 mb-8">{state.error}</p>
                <button 
                  onClick={resetSearch}
                  className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-xl transition-all font-semibold"
                >
                  {t.results.tryAgain}
                </button>
             </div>
          </div>
        )}

        {state.status === 'success' && state.data && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out pt-8">
            
            {/* Trust & Safety Disclaimer */}
            {showDisclaimer && (
              <div className="mb-8 bg-blue-900/20 border border-blue-800 rounded-xl p-4 flex items-start gap-3 relative animate-in fade-in slide-in-from-top-2">
                <AlertTriangle className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <div className="pr-8">
                  <h4 className="text-blue-200 font-bold text-sm mb-1">AI-Generated Analysis</h4>
                  <p className="text-blue-300/80 text-xs leading-relaxed">
                    This report utilizes artificial intelligence to summarize public records. While we cross-reference with live data, errors or hallucinations may occur. Please verify important claims with the provided source links.
                  </p>
                </div>
                <button onClick={() => setShowDisclaimer(false)} className="absolute top-2 right-2 text-blue-400/50 hover:text-blue-300">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Capture Area */}
            <div id="results-container" ref={resultsRef} className="bg-[#0f172a]">
                <header className="mb-12">
                   <div className="flex flex-col md:flex-row gap-8 items-center mb-10">
                      {/* Photo Placeholders - Then & Now */}
                      <div className="flex -space-x-8 hover:space-x-4 transition-all duration-500 shrink-0">
                         <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full border-4 border-slate-900 overflow-hidden shadow-2xl z-10 group bg-slate-800">
                            <img 
                              src={`https://tse1.mm.bing.net/th?q=${encodeURIComponent(state.data.politicianName)}+young+portrait&w=200&h=200&c=7`}
                              alt="Then"
                              crossOrigin="anonymous"
                              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                              onError={(e) => {
                                  e.currentTarget.src = `https://ui-avatars.com/api/?name=${state.data!.politicianName}&background=334155&color=fff&size=200`
                              }}
                            />
                            <div className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[10px] font-bold text-center py-1 uppercase tracking-widest backdrop-blur-sm">{t.card.then}</div>
                         </div>
                         <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full border-4 border-slate-900 overflow-hidden shadow-2xl z-20 group bg-slate-800">
                            <img 
                               src={`https://tse1.mm.bing.net/th?q=${encodeURIComponent(state.data.politicianName)}+2024+portrait&w=200&h=200&c=7`}
                               alt="Now"
                               crossOrigin="anonymous"
                               className="w-full h-full object-cover"
                               onError={(e) => {
                                  e.currentTarget.src = `https://ui-avatars.com/api/?name=${state.data!.politicianName}&background=2563eb&color=fff&size=200`
                               }}
                            />
                            <div className="absolute bottom-0 inset-x-0 bg-blue-600/80 text-white text-[10px] font-bold text-center py-1 uppercase tracking-widest backdrop-blur-sm">{t.card.now}</div>
                         </div>
                      </div>

                      <div className="text-center md:text-left flex-1">
                          <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mx-auto md:mx-0">
                            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                            {t.results.badge}
                          </div>
                          <h2 className="text-4xl md:text-6xl font-black text-white mb-2 tracking-tight">
                            {state.data.politicianName}
                          </h2>
                          <p className="text-slate-400 text-lg md:text-xl max-w-2xl font-light">
                            {t.results.subtitle}
                          </p>
                      </div>
                  </div>
                </header>

                <div className="space-y-8">
                  {state.data.comparisons.slice(0, visibleCount).map((item, index) => (
                    <ComparisonCard 
                      key={index} 
                      data={item} 
                      index={index} 
                      politicianName={state.data!.politicianName}
                      onToast={showToast}
                    />
                  ))}
                </div>
                
                {/* Branding Footer for Image Export */}
                <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-slate-400 gap-4">
                   <div className="flex items-center gap-3">
                       <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-red-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-lg">
                         TN
                       </div>
                       <div>
                         <span className="block font-bold text-white text-sm">Then-Now</span>
                         <span className="text-xs text-slate-500">AI Political Fact Checker</span>
                       </div>
                   </div>
                   <div className="flex flex-wrap justify-center gap-6 text-xs font-medium uppercase tracking-wide">
                      <div className="flex items-center gap-2 hover:text-white transition-colors">
                        <Twitter className="w-4 h-4 text-blue-400" />
                        @ThenNowApp
                      </div>
                      <div className="flex items-center gap-2 hover:text-white transition-colors">
                        <Linkedin className="w-4 h-4 text-blue-600" />
                        Then-Now Platform
                      </div>
                      <div className="flex items-center gap-2 hover:text-white transition-colors">
                        <Globe className="w-4 h-4 text-emerald-400" />
                        then-now.app
                      </div>
                   </div>
                </div>
            </div>

            {/* Show More Button (Outside Ref) */}
            {state.data.comparisons.length > 2 && (
              <div className="flex justify-center mt-10">
                  <button
                    onClick={() => setVisibleCount(prev => prev === 2 ? state.data!.comparisons.length : 2)}
                    className="group flex items-center gap-2 px-8 py-3 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-blue-500/50 rounded-full text-white font-semibold transition-all shadow-lg hover:shadow-blue-500/20"
                  >
                     {visibleCount === 2 ? (
                        <>
                          <span className="text-sm">Show {state.data.comparisons.length - 2} More Results</span>
                          <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform text-blue-400" />
                        </>
                     ) : (
                        <>
                          <span className="text-sm">Show Less</span>
                          <ChevronUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform text-blue-400" />
                        </>
                     )}
                  </button>
              </div>
            )}

            <VideoGrid sources={state.data.sources} />
            
            <div className="mt-20 text-center border-t border-slate-800 pt-12 flex flex-col sm:flex-row justify-center gap-4">
                 <button 
                    onClick={handleShareClick}
                    className="inline-flex items-center justify-center gap-2 text-white hover:text-blue-400 transition-colors text-sm font-bold uppercase tracking-widest bg-blue-600 hover:bg-slate-800 px-8 py-4 rounded-full border border-transparent hover:border-slate-600 shadow-xl hover:shadow-none min-w-[200px]"
                  >
                    <Share2 className="w-5 h-5" /> {t.results.share}
                 </button>
                 
                 <button 
                    onClick={handleDownloadImage}
                    disabled={isDownloading}
                    className="inline-flex items-center justify-center gap-2 text-slate-300 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest bg-slate-800 hover:bg-slate-700 px-8 py-4 rounded-full border border-slate-700 hover:border-blue-500 shadow-lg hover:shadow-none min-w-[200px]"
                  >
                    {isDownloading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                         <div className="flex items-center gap-2">
                             {user?.plan === 'free' && <Lock className="w-4 h-4 text-yellow-500" />}
                             <Download className="w-5 h-5" />
                         </div>
                    )}
                    {user?.plan === 'free' ? 'Unlock Download' : 'Download PNG'}
                 </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full py-12 border-t border-slate-900 bg-slate-950 text-center relative z-10">
        <div className="flex justify-center mb-6">
           <a 
              href="#about" 
              onClick={(e) => { 
                e.preventDefault(); 
                setState({ status: 'idle', data: null });
                updateUrl('');
                setTimeout(() => {
                  const el = document.getElementById('about');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="text-slate-400 hover:text-white transition-colors text-sm font-semibold uppercase tracking-widest border-b border-transparent hover:border-blue-500 pb-1"
            >
              {t.nav.about}
           </a>
        </div>
        <div className="flex items-center justify-center gap-2 mb-8 opacity-50">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-600 to-red-600 rounded-md flex items-center justify-center text-white text-xs font-bold">TN</div>
            <span className="font-bold text-white">Then-Now</span>
        </div>
        <div className="flex justify-center gap-8 mb-4 text-xs text-slate-500">
           <button className="hover:text-slate-300 transition-colors">Privacy Policy</button>
           <button className="hover:text-slate-300 transition-colors">Terms of Service</button>
           <button className="hover:text-slate-300 transition-colors">Cookie Settings</button>
        </div>
        <p className="text-slate-600 text-sm">{t.footer}</p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AuthProvider>
        <LanguageProvider>
            <MainApp />
        </LanguageProvider>
    </AuthProvider>
  );
};

export default App;
