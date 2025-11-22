import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  LayoutDashboard, 
  Globe, 
  Activity, 
  Cpu, 
  Search,
  X,
  BrainCircuit,
  Filter,
  BarChart3
} from 'lucide-react';
import { QueryItem, TimeFrame, ChartDataPoint, Category, Platform } from './types';
import { generateRandomQuery, generateInitialData } from './services/mockDataService';
import { analyzeTrend } from './services/geminiService';
import LiveFeed from './components/LiveFeed';
import TrendChart from './components/TrendChart';
import QueryList from './components/QueryList';
import CountryTrends from './components/CountryTrends';

const App: React.FC = () => {
  // State
  const [allQueries, setAllQueries] = useState<QueryItem[]>([]);
  const [timeFrame, setTimeFrame] = useState<TimeFrame>(TimeFrame.OneHour);
  const [latestQuery, setLatestQuery] = useState<QueryItem | null>(null);
  
  // Filters
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [activePlatform, setActivePlatform] = useState<Platform | 'All'>('All');
  
  // Analysis Modal State
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const [selectedQueryForAnalysis, setSelectedQueryForAnalysis] = useState<QueryItem | null>(null);

  // Initialization
  useEffect(() => {
    setAllQueries(generateInitialData(50));
  }, []);

  // Real-time Simulator
  useEffect(() => {
    const interval = setInterval(() => {
      const newQuery = generateRandomQuery();
      setLatestQuery(newQuery);
      setAllQueries(prev => {
        const updated = [newQuery, ...prev];
        // Keep array size manageable
        return updated.slice(0, 500); 
      });
    }, 2000); // New query every 2 seconds

    return () => clearInterval(interval);
  }, []);

  // Derived Data
  const filteredQueries = useMemo(() => {
    let result = allQueries;
    if (activeCategory !== 'All') {
      result = result.filter(q => q.category === activeCategory);
    }
    if (activePlatform !== 'All') {
        result = result.filter(q => q.platform === activePlatform);
    }
    return result;
  }, [allQueries, activeCategory, activePlatform]);

  const topQueries = useMemo(() => {
    return [...filteredQueries].sort((a, b) => b.volume - a.volume).slice(0, 100);
  }, [filteredQueries]);

  // Calculate Top Platforms for Sidebar List
  const topPlatforms = useMemo(() => {
    const stats: Record<string, number> = {};
    allQueries.forEach(q => {
      stats[q.platform] = (stats[q.platform] || 0) + q.volume;
    });
    return Object.entries(stats)
      .map(([name, vol]) => ({ name: name as Platform, volume: vol }))
      .sort((a, b) => b.volume - a.volume)
      .slice(0, 5);
  }, [allQueries]);

  const chartData: ChartDataPoint[] = useMemo(() => {
    // Simulate chart data based on timeframe
    const points = 20;
    const data: ChartDataPoint[] = [];
    const now = new Date();
    
    for (let i = 0; i < points; i++) {
      const timeLabel = new Date(now.getTime() - (points - i) * 60000 * (timeFrame === TimeFrame.TwentyFourHour ? 60 : 1));
      let label = '';
      if (timeFrame === TimeFrame.OneMin || timeFrame === TimeFrame.FiveMin) {
          label = timeLabel.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      } else {
          label = timeLabel.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
      
      // Aggregate volume for "visual" purposes
      const vol = Math.floor(Math.random() * 5000) + 2000;
      data.push({ name: label, value: vol });
    }
    return data;
  }, [timeFrame, latestQuery]); 

  // Handlers
  const handleAnalyze = useCallback(async (item: QueryItem) => {
    setSelectedQueryForAnalysis(item);
    setIsAnalyzing(true);
    setAnalysisResult(null);
    
    const result = await analyzeTrend(item.text, item.category);
    setAnalysisResult(result);
  }, []);

  const closeModal = () => {
    setIsAnalyzing(false);
    setSelectedQueryForAnalysis(null);
  };

  const categories: (Category | 'All')[] = ['All', 'Tech', 'News', 'Health', 'Entertainment', 'Sports', 'Study', 'Crypto'];
  const platforms: (Platform | 'All')[] = ['All', 'Google', 'YouTube', 'Facebook', 'Instagram', 'Twitter', 'TikTok', 'AI Tools', 'Reddit'];

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-200 font-sans pb-10">
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 h-16 flex items-center justify-between px-4 md:px-6 sticky top-0 z-50 shadow-md shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.5)]">
            <Activity className="text-white w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent hidden sm:block">
            SearchPulse
          </h1>
          <h1 className="text-xl font-bold text-white sm:hidden">Pulse</h1>
        </div>

        <div className="hidden md:flex items-center gap-4 bg-slate-800/50 p-1 rounded-lg border border-slate-700">
           {/* Time Filters */}
           {Object.values(TimeFrame).map((tf) => (
             <button
               key={tf}
               onClick={() => setTimeFrame(tf)}
               className={`px-3 py-1 text-xs rounded-md transition-all font-medium ${
                 timeFrame === tf 
                   ? 'bg-blue-600 text-white shadow-md' 
                   : 'text-slate-400 hover:text-white hover:bg-slate-700'
               }`}
             >
               {tf}
             </button>
           ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-sm text-slate-300 font-mono hidden sm:inline-block">{allQueries.length.toLocaleString()} active nodes</span>
        </div>
      </header>

      {/* Real-time Ticker */}
      <div className="shrink-0">
        <LiveFeed latestQuery={latestQuery} />
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 flex flex-col lg:flex-row gap-6 w-full max-w-[1920px] mx-auto">
        
        {/* Left Column: Dashboard (60%) */}
        <div className="flex-[2] flex flex-col gap-6 min-w-0">
          
          {/* Hero Stats & Chart */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
            
            <div className="flex flex-wrap justify-between items-start mb-6 gap-4">
              <div>
                <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-400" />
                  Global Search Volume
                </h2>
                <p className="text-sm text-slate-400 mt-1">Aggregated real-time query velocity</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-white font-mono">
                    {(chartData[chartData.length - 1]?.value || 0).toLocaleString()}
                </p>
                <p className="text-xs text-green-400 font-medium flex items-center justify-end gap-1">
                  <span className="inline-block w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[6px] border-b-green-400"></span>
                  +12.5%
                </p>
              </div>
            </div>

            <TrendChart data={chartData} />
          </div>

          {/* Filters Section */}
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 space-y-4">
             <div className="flex items-center gap-2 text-slate-400 mb-2">
                <Filter className="w-4 h-4" />
                <span className="text-sm font-semibold uppercase tracking-wider">Filters</span>
             </div>
             
             {/* Categories */}
             <div className="overflow-x-auto pb-2 custom-scrollbar">
                <div className="flex gap-2">
                    {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-3 py-1.5 rounded-full border text-xs whitespace-nowrap transition-all cursor-pointer ${
                        activeCategory === cat
                            ? 'bg-white text-slate-950 border-white font-bold shadow-md'
                            : 'bg-slate-900 text-slate-400 border-slate-700 hover:border-slate-500 hover:text-slate-200'
                        }`}
                    >
                        {cat}
                    </button>
                    ))}
                </div>
             </div>

             {/* Platforms */}
             <div className="overflow-x-auto pb-2 custom-scrollbar">
                <div className="flex gap-2">
                    {platforms.map(plat => (
                    <button
                        key={plat}
                        onClick={() => setActivePlatform(plat)}
                        className={`px-3 py-1.5 rounded-full border text-xs whitespace-nowrap transition-all cursor-pointer ${
                        activePlatform === plat
                            ? 'bg-indigo-500 text-white border-indigo-500 font-bold shadow-md'
                            : 'bg-slate-900 text-slate-400 border-slate-700 hover:border-indigo-500/50 hover:text-indigo-300'
                        }`}
                    >
                        {plat === 'All' ? 'All Platforms' : plat}
                    </button>
                    ))}
                </div>
             </div>
          </div>

          {/* Top Questions (Detailed) */}
           <div className="flex-1">
             <QueryList 
                items={topQueries} 
                title={`Trending in ${activeCategory === 'All' ? 'All Categories' : activeCategory} • ${activePlatform === 'All' ? 'All Platforms' : activePlatform}`} 
                onAnalyze={handleAnalyze}
             />
           </div>

        </div>

        {/* Right Column: Insights & Regional (40%) */}
        <div className="flex-1 flex flex-col gap-6 min-w-[300px]">
          
          {/* Top Platforms List (New Feature based on request) */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-100 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-indigo-400" />
                    Top Platforms
                </h3>
                <span className="text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-400">Realtime Vol</span>
              </div>
              <div className="space-y-3">
                  {topPlatforms.map((p, idx) => (
                      <div key={p.name} className="flex items-center justify-between group cursor-pointer">
                          <div className="flex items-center gap-3">
                             <span className="text-slate-600 font-mono text-xs w-3">{idx + 1}</span>
                             <span className="text-sm text-slate-300 font-medium group-hover:text-white">{p.name}</span>
                          </div>
                          <div className="flex items-center gap-3 w-1/2">
                             <div className="h-1.5 flex-1 bg-slate-800 rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-indigo-500 rounded-full" 
                                    style={{ width: `${(p.volume / (topPlatforms[0].volume || 1)) * 100}%` }}
                                ></div>
                             </div>
                             <span className="text-xs text-slate-500 font-mono w-12 text-right">{(p.volume / 1000).toFixed(1)}k</span>
                          </div>
                      </div>
                  ))}
              </div>
          </div>

          {/* Featured Insight Card */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 border border-indigo-500/30 rounded-xl p-6 relative overflow-hidden shrink-0">
             <div className="absolute top-4 right-4 opacity-20">
                <Cpu className="w-12 h-12 text-white" />
             </div>
             <h3 className="text-indigo-200 font-bold mb-2">AI Insight</h3>
             <p className="text-sm text-indigo-100/80 leading-relaxed">
               Google platform queries are dominating the Tech category. YouTube is seeing a surge in "Entertainment" related to recent movie trailers.
             </p>
             <button className="mt-4 text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-2 rounded transition-colors font-medium cursor-pointer">
               Generate Full Report
             </button>
          </div>

          {/* Regional Trends */}
          <div className="h-[600px]">
             <CountryTrends />
          </div>
        </div>
      </main>

      {/* Analysis Modal */}
      {isAnalyzing && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up flex flex-col max-h-[90vh]">
                <div className="p-6 border-b border-slate-800 flex justify-between items-center shrink-0">
                    <h2 className="text-lg font-bold text-white flex items-center gap-2">
                        <BrainCircuit className="text-neon-purple w-5 h-5" />
                        Gemini Analysis
                    </h2>
                    <button onClick={closeModal} className="text-slate-400 hover:text-white cursor-pointer">
                        <X className="w-5 h-5" />
                    </button>
                </div>
                <div className="p-6 overflow-y-auto custom-scrollbar">
                    <div className="mb-4">
                        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Query</p>
                        <p className="text-xl text-white font-medium">{selectedQueryForAnalysis?.text}</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                            <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-300">{selectedQueryForAnalysis?.category}</span>
                             <span className="text-xs bg-indigo-900/50 px-2 py-1 rounded text-indigo-300 border border-indigo-500/30">{selectedQueryForAnalysis?.platform}</span>
                            <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-300">{selectedQueryForAnalysis?.volume.toLocaleString()} searches</span>
                        </div>
                    </div>
                    
                    <div className="bg-slate-950 rounded-lg p-4 border border-slate-800 min-h-[100px]">
                        {analysisResult ? (
                            <p className="text-slate-300 leading-relaxed text-sm">
                                {analysisResult}
                            </p>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-20 gap-2">
                                <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                                <span className="text-xs text-blue-400 animate-pulse">Analyzing trend context...</span>
                            </div>
                        )}
                    </div>
                </div>
                <div className="p-4 bg-slate-900/50 border-t border-slate-800 flex justify-end shrink-0">
                    <button onClick={closeModal} className="px-4 py-2 text-sm text-slate-300 hover:text-white transition-colors cursor-pointer">Close</button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default App;