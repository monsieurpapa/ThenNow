import React, { useState } from 'react';
import { ComparisonPoint } from '../types';
import { History, Clock, AlertCircle, CheckCircle2, HelpCircle, Copy, Flag, Check } from 'lucide-react';
import { useLanguage } from '../utils/i18n';

interface ComparisonCardProps {
  data: ComparisonPoint;
  index: number;
  politicianName: string;
  onToast: (msg: string) => void;
}

export const ComparisonCard: React.FC<ComparisonCardProps> = ({ data, index, politicianName, onToast }) => {
  const { t } = useLanguage();
  const [isReported, setIsReported] = useState(false);

  const getVerdictColor = (v: string) => {
    switch (v) {
      case 'Contradiction': return 'text-red-400 bg-red-950/30 border-red-900';
      case 'Evolution': return 'text-yellow-400 bg-yellow-950/30 border-yellow-900';
      case 'Consistent': return 'text-green-400 bg-green-950/30 border-green-900';
      default: return 'text-slate-400 bg-slate-900 border-slate-800';
    }
  };

  const getVerdictIcon = (v: string) => {
    switch (v) {
      case 'Contradiction': return <AlertCircle className="w-5 h-5" />;
      case 'Consistent': return <CheckCircle2 className="w-5 h-5" />;
      default: return <HelpCircle className="w-5 h-5" />;
    }
  };

  const handleCopy = () => {
    const text = `Then-Now Fact Check: ${politicianName} on ${data.topic}\n\nTHEN (${data.then.date}): "${data.then.statement}"\nNOW (${data.now.date}): "${data.now.statement}"\n\nVerdict: ${data.verdict}\nvia Then-Now App`;
    navigator.clipboard.writeText(text);
    onToast(t.results.shareSuccess);
  };

  const handleReport = () => {
    setIsReported(true);
    onToast(t.results.issueReported);
    // In a real app, this would send an API request
  };

  // Map the English verdict to the localized string
  const localizedVerdict = t.card.verdict[data.verdict] || data.verdict;

  return (
    <div 
      className="bg-slate-800/50 rounded-3xl border border-slate-700 overflow-hidden hover:border-slate-600 transition-all duration-300 backdrop-blur-sm relative group"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-700 flex flex-wrap justify-between items-center gap-4 bg-slate-900/50">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <span className="text-blue-500">#{index + 1}</span> {data.topic}
        </h3>
        <div className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 border ${getVerdictColor(data.verdict)}`}>
          {getVerdictIcon(data.verdict)}
          {localizedVerdict}
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid md:grid-cols-2 gap-0 relative">
        {/* Divider Line (Desktop) */}
        <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-transparent via-slate-600 to-transparent"></div>

        {/* THEN Column */}
        <div className="p-6 md:pr-10 relative">
          <div className="flex items-center gap-2 text-slate-400 mb-4 uppercase text-xs font-bold tracking-widest">
            <History className="w-4 h-4" /> {t.card.then} ({data.then.date})
          </div>
          <blockquote className="serif text-lg text-slate-200 italic mb-3 pl-4 border-l-2 border-slate-600">
            "{data.then.statement}"
          </blockquote>
          <p className="text-sm text-slate-500 leading-relaxed">
            {data.then.context}
          </p>
        </div>

        {/* NOW Column */}
        <div className="p-6 md:pl-10 bg-slate-800/30 relative">
           {/* Mobile Divider */}
           <div className="md:hidden w-full h-px bg-slate-700 my-4"></div>

          <div className="flex items-center gap-2 text-slate-400 mb-4 uppercase text-xs font-bold tracking-widest">
            <Clock className="w-4 h-4 text-orange-400" /> {t.card.now} ({data.now.date})
          </div>
          <blockquote className="serif text-lg text-white italic mb-3 pl-4 border-l-2 border-orange-500">
            "{data.now.statement}"
          </blockquote>
          <p className="text-sm text-slate-500 leading-relaxed">
            {data.now.context}
          </p>
        </div>
      </div>

      {/* Summary Footer */}
      <div className="px-6 py-4 bg-slate-950/50 border-t border-slate-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <p className="text-sm text-slate-400 flex-1">
          <span className="font-semibold text-blue-400">{t.card.analysis}:</span> {data.summary}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
           <button 
             onClick={handleCopy}
             className="p-2 rounded-full hover:bg-slate-800 text-slate-500 hover:text-white transition-colors"
             title={t.card.copyCard}
           >
             <Copy className="w-4 h-4" />
           </button>
           <button 
             onClick={handleReport}
             disabled={isReported}
             className={`p-2 rounded-full transition-colors ${isReported ? 'text-green-500' : 'hover:bg-slate-800 text-slate-500 hover:text-red-400'}`}
             title={isReported ? t.results.issueReported : t.results.reportIssue}
           >
             {isReported ? <Check className="w-4 h-4" /> : <Flag className="w-4 h-4" />}
           </button>
        </div>
      </div>
    </div>
  );
};
