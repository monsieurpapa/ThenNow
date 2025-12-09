import React, { useState } from 'react';
import { Source } from '../types';
import { Play, ExternalLink, Video, X, Search, Youtube } from 'lucide-react';
import { useLanguage } from '../utils/i18n';

interface VideoGridProps {
  sources: Source[];
}

export const VideoGrid: React.FC<VideoGridProps> = ({ sources }) => {
  const [activeVideo, setActiveVideo] = useState<Source | null>(null);
  const { t } = useLanguage();

  // Helper to extract Youtube ID
  const getYoutubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  // Helper to categorize source
  const getSourceType = (url: string) => {
    if (url.includes('youtube.com/results')) return 'smart_search';
    if (url.includes('youtube.com') || url.includes('youtu.be')) return 'youtube';
    if (url.match(/\.(mp4|webm)$/i)) return 'direct';
    return 'web';
  };

  // Prioritize video sources or known news sites
  // We include smart_search here so they show up in the grid
  const videoSources = sources.filter(s => 
    s.url.includes('youtube.com') || 
    s.url.includes('youtu.be') || 
    s.url.includes('cnn.com') || 
    s.url.includes('foxnews.com') ||
    s.url.includes('bbc.com') ||
    s.url.includes('msnbc.com') ||
    s.url.includes('france24.com') ||
    s.url.includes('euronews.com')
  );

  // Combine video sources with general sources, removing duplicates, capping at 4
  const displaySources = [...new Set([...videoSources, ...sources])].slice(0, 4);

  if (displaySources.length === 0) return null;

  return (
    <div className="mt-12 w-full">
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <Video className="w-5 h-5 text-red-500" /> {t.video.title}
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {displaySources.map((source, idx) => {
          const ytId = getYoutubeId(source.url);
          const type = getSourceType(source.url);
          
          return (
            <div 
              key={idx} 
              className="group relative bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shadow-lg cursor-pointer hover:border-blue-500/50 transition-all duration-300"
              onClick={() => (type === 'web' || type === 'smart_search') ? window.open(source.url, '_blank') : setActiveVideo(source)}
            >
              {/* Thumbnail Area */}
              <div className="aspect-video w-full bg-black relative overflow-hidden">
                {ytId ? (
                  <img 
                    src={`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`} 
                    alt={source.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  />
                ) : type === 'smart_search' ? (
                     <div className="w-full h-full bg-slate-800 relative flex flex-col items-center justify-center group-hover:bg-red-950/30 transition-colors">
                        <Youtube className="w-12 h-12 text-red-500 mb-2 opacity-80 group-hover:scale-110 transition-transform" />
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t.video.smartSearch}</span>
                     </div>
                ) : (
                  <div className="w-full h-full bg-slate-800 relative">
                     <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900"></div>
                     <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '20px 20px' }}></div>
                  </div>
                )}
                
                {/* Overlay Play Button (Only for actual videos) */}
                {(type === 'youtube' || type === 'direct') && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-600 group-hover:border-blue-500 transition-all duration-300">
                        <Play className="w-5 h-5 text-white fill-current" />
                    </div>
                    </div>
                )}
                 
                 {/* Smart Search Overlay Icon */}
                 {type === 'smart_search' && (
                     <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                         <ExternalLink className="w-8 h-8 text-white" />
                     </div>
                 )}

                {/* Duration/Type Badge */}
                <div className="absolute bottom-2 right-2 px-2 py-0.5 bg-black/80 backdrop-blur-sm rounded text-[10px] font-mono text-white/80 uppercase tracking-wider">
                    {type === 'youtube' ? t.video.youtube : type === 'smart_search' ? 'Search' : type === 'direct' ? t.video.video : t.video.source}
                </div>
              </div>
              
              {/* Text Content */}
              <div className="p-4 relative">
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <p className="text-sm font-medium text-slate-200 line-clamp-2 leading-snug mb-2 group-hover:text-blue-400 transition-colors">
                  {source.title.replace('Search: ', '')}
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  {type === 'smart_search' ? (
                       <span className="flex items-center gap-1 text-red-400"><Youtube className="w-3 h-3" /> YouTube Search</span>
                  ) : (
                    <>
                        <img src={`https://www.google.com/s2/favicons?domain=${new URL(source.url).hostname}&sz=32`} className="w-4 h-4 rounded-full opacity-70" alt="" />
                        <span className="truncate">{new URL(source.url).hostname.replace('www.', '')}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* In-App Video Player Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-in fade-in duration-200">
           <button 
             onClick={() => setActiveVideo(null)}
             className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors z-10"
           >
             <X className="w-6 h-6" />
           </button>

           <div className="w-full max-w-5xl bg-black rounded-2xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col max-h-[90vh]">
              {/* Video Player */}
              <div className="relative aspect-video w-full bg-black">
                  {getYoutubeId(activeVideo.url) ? (
                     <iframe
                        className="w-full h-full"
                        src={`https://www.youtube.com/embed/${getYoutubeId(activeVideo.url)}?autoplay=1&rel=0`}
                        title={activeVideo.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                  ) : (
                    <video 
                      controls 
                      autoPlay 
                      className="w-full h-full" 
                      src={activeVideo.url}
                    >
                      Your browser does not support the video tag.
                    </video>
                  )}
              </div>

              {/* Modal Footer */}
              <div className="p-6 bg-slate-900 border-t border-slate-800 flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{activeVideo.title}</h3>
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                        <span>{t.video.source}: {new URL(activeVideo.url).hostname}</span>
                    </div>
                  </div>
                  <a 
                    href={activeVideo.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm font-medium whitespace-nowrap"
                  >
                    {t.video.openOriginal} <ExternalLink className="w-4 h-4" />
                  </a>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};
