import React from 'react';
import { QueryItem, Category, Platform } from '../types';
import { TrendingUp, TrendingDown, Minus, BrainCircuit, Smartphone, Globe, Video, Hash, Bot } from 'lucide-react';

interface QueryListProps {
  items: QueryItem[];
  title: string;
  onAnalyze: (item: QueryItem) => void;
}

const QueryList: React.FC<QueryListProps> = ({ items, title, onAnalyze }) => {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-400" />;
      default: return <Minus className="w-4 h-4 text-slate-400" />;
    }
  };

  const getCategoryColor = (cat: Category) => {
    switch (cat) {
      case 'Tech': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'News': return 'bg-red-500/10 text-red-400 border-red-500/20';
      case 'Crypto': return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20';
      case 'Health': return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'Entertainment': return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  const getPlatformIcon = (platform: Platform) => {
      switch(platform) {
          case 'YouTube': return <Video className="w-3 h-3" />;
          case 'Twitter': return <Hash className="w-3 h-3" />;
          case 'AI Tools': return <Bot className="w-3 h-3" />;
          case 'Instagram': 
          case 'TikTok':
            return <Smartphone className="w-3 h-3" />;
          default: return <Globe className="w-3 h-3" />;
      }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden flex flex-col h-[600px] shadow-lg">
      <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center sticky top-0 z-10 backdrop-blur-sm">
        <h3 className="font-semibold text-slate-100 flex items-center gap-2">
          {title}
        </h3>
        <span className="text-xs text-slate-500 font-mono">TOP {items.length}</span>
      </div>
      <div className="overflow-y-auto flex-1 p-2 space-y-1 custom-scrollbar">
        {items.map((item, index) => (
          <div key={item.id} className="group flex items-center justify-between p-3 hover:bg-slate-800/50 rounded-lg transition-colors border border-transparent hover:border-slate-700 cursor-default">
            <div className="flex items-center gap-4 flex-1 min-w-0">
              <span className="text-slate-600 font-mono w-6 text-center shrink-0">{index + 1}</span>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-slate-200 text-sm truncate pr-2">{item.text}</p>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                   <span className={`text-[10px] px-1.5 py-0.5 rounded border ${getCategoryColor(item.category)}`}>
                    {item.category}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded border border-slate-700 bg-slate-800 text-slate-300">
                    {getPlatformIcon(item.platform)}
                    {item.platform}
                  </span>
                  <span className="text-xs text-slate-500">{item.volume.toLocaleString()}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3 shrink-0">
              {getTrendIcon(item.trend)}
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onAnalyze(item);
                }}
                className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-neon-blue hover:bg-slate-700 transition-all opacity-60 hover:opacity-100 cursor-pointer border border-slate-700 hover:border-blue-500/50"
                title="Analyze with Gemini AI"
              >
                <BrainCircuit className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QueryList;