import React, { useState, useEffect } from 'react';
import { QueryItem, RegionalTimeFrame } from '../types';
import { getRegionalData, REGIONS } from '../services/mockDataService';
import { MapPin, Calendar, TrendingUp, Search } from 'lucide-react';

const TIME_FRAMES: RegionalTimeFrame[] = ['Today', 'Tomorrow', 'Yesterday', 'Weekend', 'Month'];

const CountryTrends: React.FC = () => {
  const [selectedRegion, setSelectedRegion] = useState<string>(REGIONS[0]);
  const [selectedTimeFrame, setSelectedTimeFrame] = useState<RegionalTimeFrame>('Today');
  const [data, setData] = useState<QueryItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    // Simulate network delay for realism
    const timer = setTimeout(() => {
      setData(getRegionalData(selectedRegion, selectedTimeFrame));
      setIsLoading(false);
    }, 400);
    return () => clearTimeout(timer);
  }, [selectedRegion, selectedTimeFrame]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl flex flex-col h-full shadow-lg overflow-hidden">
      <div className="p-4 border-b border-slate-800 bg-slate-900/95 backdrop-blur sticky top-0 z-20">
        <div className="flex flex-col gap-3 mb-4">
          <h3 className="font-semibold text-slate-100 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-neon-green" />
            Regional Insights
          </h3>
          {/* Region Selector - Flex Wrap for better clickability */}
          <div className="flex flex-wrap gap-2">
            {REGIONS.map(region => (
              <button
                key={region}
                onClick={() => setSelectedRegion(region)}
                className={`px-3 py-1 text-[10px] uppercase font-bold rounded transition-all cursor-pointer ${
                  selectedRegion === region 
                    ? 'bg-slate-100 text-slate-900 shadow-lg scale-105' 
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {/* Time Frame Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide border-b border-slate-800/50">
          {TIME_FRAMES.map(tf => (
            <button
              key={tf}
              onClick={() => setSelectedTimeFrame(tf)}
              className={`px-3 py-1.5 text-xs rounded-full transition-all border flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                selectedTimeFrame === tf
                  ? 'bg-blue-600/20 border-blue-500 text-blue-400 font-medium'
                  : 'bg-slate-800 border-transparent text-slate-400 hover:bg-slate-750 hover:text-slate-200'
              }`}
            >
               {tf === 'Tomorrow' && <Calendar className="w-3 h-3" />}
               {tf}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2 relative min-h-[300px] custom-scrollbar">
        {isLoading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50 z-10">
             <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="space-y-2">
             <div className="flex justify-between px-3 text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-2">
                <span>Top 10 Queries</span>
                <span>Volume</span>
             </div>
             {data.map((item, index) => (
               <div key={item.id} className="flex items-center gap-3 p-3 bg-slate-800/30 border border-slate-700/50 rounded-lg hover:bg-slate-800 hover:border-slate-600 transition-all group cursor-pointer">
                  <div className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold font-mono ${
                      index < 3 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-slate-700 text-slate-400'
                  }`}>
                    {index + 1}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-slate-200 truncate">{item.text}</p>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] text-slate-500 bg-slate-900 px-1.5 rounded">{item.category}</span>
                        {item.text.toLowerCase().includes('tomorrow') && (
                            <span className="text-[10px] text-purple-400 bg-purple-900/30 px-1.5 rounded border border-purple-500/20">Prediction</span>
                        )}
                    </div>
                  </div>

                  <div className="text-right">
                     <p className="text-xs font-bold text-slate-300">{item.volume.toLocaleString()}</p>
                     <div className={`text-[10px] flex items-center justify-end gap-0.5 ${
                         item.trend === 'up' ? 'text-green-400' : item.trend === 'down' ? 'text-red-400' : 'text-slate-500'
                     }`}>
                        {item.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : null}
                        {item.trend === 'up' ? '+12%' : '0%'}
                     </div>
                  </div>
               </div>
             ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CountryTrends;