import React from 'react';

export const SkeletonCard = () => (
  <div className="bg-slate-800/30 rounded-3xl border border-slate-800 overflow-hidden animate-pulse">
    {/* Header Skeleton */}
    <div className="px-6 py-4 border-b border-slate-700/50 flex justify-between items-center gap-4 bg-slate-900/30">
      <div className="h-6 w-1/3 bg-slate-700/50 rounded"></div>
      <div className="h-6 w-24 bg-slate-700/50 rounded-full"></div>
    </div>

    {/* Content Grid */}
    <div className="grid md:grid-cols-2 gap-0 relative">
       {/* Divider Line */}
       <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-px bg-slate-700/50"></div>

       {/* Then Column */}
       <div className="p-6 md:pr-10">
          <div className="flex items-center gap-2 mb-4">
             <div className="h-4 w-4 bg-slate-700/50 rounded-full"></div>
             <div className="h-3 w-16 bg-slate-700/50 rounded"></div>
          </div>
          <div className="space-y-3 pl-4 border-l-2 border-slate-700/30">
              <div className="h-4 w-full bg-slate-700/30 rounded"></div>
              <div className="h-4 w-5/6 bg-slate-700/30 rounded"></div>
              <div className="h-4 w-4/6 bg-slate-700/30 rounded"></div>
          </div>
          <div className="mt-4 space-y-2">
             <div className="h-2 w-full bg-slate-800 rounded"></div>
             <div className="h-2 w-3/4 bg-slate-800 rounded"></div>
          </div>
       </div>

       {/* Now Column */}
       <div className="p-6 md:pl-10 bg-slate-800/10">
          <div className="flex items-center gap-2 mb-4">
             <div className="h-4 w-4 bg-slate-700/50 rounded-full"></div>
             <div className="h-3 w-16 bg-slate-700/50 rounded"></div>
          </div>
          <div className="space-y-3 pl-4 border-l-2 border-slate-700/30">
              <div className="h-4 w-full bg-slate-700/30 rounded"></div>
              <div className="h-4 w-5/6 bg-slate-700/30 rounded"></div>
              <div className="h-4 w-4/6 bg-slate-700/30 rounded"></div>
          </div>
          <div className="mt-4 space-y-2">
             <div className="h-2 w-full bg-slate-800 rounded"></div>
             <div className="h-2 w-3/4 bg-slate-800 rounded"></div>
          </div>
       </div>
    </div>

    {/* Footer Skeleton */}
    <div className="px-6 py-4 bg-slate-950/30 border-t border-slate-700/50">
       <div className="h-4 w-1/2 bg-slate-700/50 rounded"></div>
    </div>
  </div>
);
