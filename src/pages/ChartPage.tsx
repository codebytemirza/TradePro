import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/src/lib/api';
import { useAppStore } from '@/src/store/useAppStore';
import { TradingChart } from '@/src/components/chart/TradingChart';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Badge } from '@/src/components/ui/badge';

export function ChartPage() {
  const { symbol, timeframe, bars, filters, setSymbol, setTimeframe, setBars, setFilterCategories, setFilterElementTypes } = useAppStore();
  const [autoRefresh, setAutoRefresh] = useState(false);

  const { data, refetch, isFetching, error } = useQuery({
    queryKey: ['chartSnapshot', symbol, timeframe, bars, filters.categories, filters.elementTypes],
    queryFn: () => api.getChartSnapshot({
      symbol,
      timeframe,
      bars,
      categories: filters.categories.join(','),
      element_types: filters.elementTypes.join(',')
    }),
    refetchInterval: autoRefresh ? 5000 : false,
    staleTime: 2000,
  });

  const categoriesAvailable = ['swings', 'sweeps', 'bos', 'fvg', 'ob', '2cb', 'mb', 'ab'];

  const toggleCategory = (cat: string) => {
    if (filters.categories.includes(cat)) {
      setFilterCategories(filters.categories.filter(c => c !== cat));
    } else {
      setFilterCategories([...filters.categories, cat]);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-hidden bg-[#0b0e11] text-[#eaecef]">
      {/* Topbar */}
      <div className="h-14 bg-[#1e2329] border-b border-[#2b3139] flex items-center px-4 justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex flex-col border-r border-[#2b3139] pr-4">
            <span className="text-[10px] text-[#848e9c] font-medium uppercase">Symbol</span>
            <Input className="w-24 h-6 bg-transparent border-none text-sm font-bold text-[#eaecef] p-0 focus-visible:ring-0 shadow-none rounded-none" value={symbol} onChange={e => setSymbol(e.target.value)} />
          </div>
          
          <div className="flex gap-1 border-r border-[#2b3139] pr-4">
            {['1M', '5M', '15M', '1H', 'D1'].map(t => (
               <button 
                  key={t}
                  onClick={() => setTimeframe(t)}
                  className={`px-2 py-1 text-xs rounded transition-colors ${timeframe === t ? 'bg-[#f0b90b] text-[#0b0e11] font-bold' : 'bg-[#2b3139] text-[#eaecef] hover:bg-[#323a45]'}`}
               >
                 {t}
               </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#848e9c]">Bars:</span>
            <Input className="w-16 h-7 bg-[#2b3139] border-none text-xs rounded text-center text-[#eaecef] focus-visible:ring-[#f0b90b]" type="number" value={bars} onChange={e => setBars(Number(e.target.value))} />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#2b3139] px-3 py-1.5 rounded text-xs font-medium">
            <span className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-[#0ecb81] animate-pulse' : 'bg-[#474d57]'}`}></span>
            <label className="cursor-pointer flex items-center gap-2 select-none">
              <input type="checkbox" checked={autoRefresh} onChange={e => setAutoRefresh(e.target.checked)} className="hidden" />
              {autoRefresh ? "AUTO ON" : "AUTO OFF"}
            </label>
          </div>
          <button 
             onClick={() => refetch()} 
             disabled={isFetching}
             className="bg-[#f0b90b] text-[#0b0e11] px-4 py-1.5 rounded text-sm font-bold disabled:opacity-50 hover:bg-[#d8a60a] transition-colors"
          >
            {isFetching ? '...' : 'REFRESH'}
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Chart Area */}
        <div className="flex-1 overflow-hidden bg-[#0b0e11] relative chart-grid" style={{
          backgroundImage: 'linear-gradient(#1e2329 1px, transparent 1px), linear-gradient(90deg, #1e2329 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}>
          {error ? (
             <div className="flex items-center justify-center h-full text-[#f6465d] bg-[#0b0e11]/80 z-10 relative">Error loading chart data.</div>
          ) : data ? (
            <TradingChart candles={data.candles || []} markers={data.markers || []} />
          ) : (
             <div className="flex items-center justify-center h-full text-[#848e9c] bg-[#0b0e11]/80 z-10 relative">Loading chart data...</div>
          )}
          
          {data?.current_price && (
            <div className="absolute top-4 left-4 bg-[#1e2329]/90 backdrop-blur px-3 py-1.5 rounded-md shadow-sm border border-[#2b3139] text-[10px] font-mono font-medium text-[#0ecb81]">
              Price: {data.current_price.toFixed(2)}
            </div>
          )}
        </div>

        {/* Filter Panel */}
        <aside className="w-68 bg-[#1e2329] border-l border-[#2b3139] flex flex-col shrink-0">
          <div className="p-4 border-b border-[#2b3139]">
            <h3 className="text-xs font-bold text-[#848e9c] uppercase mb-4 tracking-wider">Element Filters</h3>
            <div className="flex flex-col gap-3">
              {categoriesAvailable.map(cat => {
                const isActive = filters.categories.includes(cat);
                const count = data?.counts?.[cat] || 0;
                return (
                  <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${isActive ? 'bg-[#2b3139] border-[#f0b90b]' : 'border-[#474d57] bg-[#2b3139] group-hover:border-[#f0b90b]'}`}>
                      {isActive && <div className="w-2 h-2 bg-[#f0b90b] rounded-sm"></div>}
                    </div>
                    <span className="text-sm text-[#eaecef] uppercase">{cat.replace(/_/g, ' ')}</span>
                    <span className="ml-auto text-xs text-[#848e9c]">{count}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
