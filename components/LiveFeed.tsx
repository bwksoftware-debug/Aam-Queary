import React, { useEffect, useRef, useState } from 'react';
import { QueryItem } from '../types';
import { ArrowUpRight, Search } from 'lucide-react';

interface LiveFeedProps {
  latestQuery: QueryItem | null;
}

const LiveFeed: React.FC<LiveFeedProps> = ({ latestQuery }) => {
  const [feed, setFeed] = useState<QueryItem[]>([]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (latestQuery) {
      setFeed(prev => [latestQuery, ...prev].slice(0, 20)); // Keep last 20
    }
  }, [latestQuery]);

  return (
    <div className="w-full bg-slate-900/50 border-y border-slate-800 overflow-hidden h-12 flex items-center relative">
        <div className="absolute left-0 top-0 bottom-0 bg-slate-900 z-10 px-4 flex items-center text-neon-green font-mono text-sm font-bold tracking-wider shadow-[10px_0_20px_-5px_rgba(0,0,0,0.5)]">
            <span className="animate-pulse mr-2">●</span> LIVE
        </div>
        
        <div className="flex items-center gap-8 animate-marquee whitespace-nowrap pl-24">
            {feed.map((item) => (
                <div key={item.id} className="flex items-center gap-2 text-slate-300 text-sm opacity-80 hover:opacity-100 transition-opacity cursor-default">
                    <Search className="w-3 h-3 text-slate-500" />
                    <span className="font-medium text-white">{item.text}</span>
                    <span className={`text-xs px-1.5 py-0.5 rounded ${
                        item.trend === 'up' ? 'bg-green-500/20 text-green-400' : 'bg-slate-700 text-slate-400'
                    }`}>
                        {item.volume.toLocaleString()}
                    </span>
                    <span className="text-xs text-slate-600 uppercase">[{item.region}]</span>
                </div>
            ))}
             {/* Duplicate for seamless loop visual effect (simplified here) */}
             {feed.length === 0 && <span className="text-slate-600 italic">Waiting for incoming stream...</span>}
        </div>
    </div>
  );
};

export default LiveFeed;