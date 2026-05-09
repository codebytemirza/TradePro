import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { api } from '@/src/lib/api';
import { useAppStore } from '@/src/store/useAppStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/src/components/ui/card';
import { Button } from '@/src/components/ui/button';
import { Badge } from '@/src/components/ui/badge';
import { BarChart2, Activity, MessageSquare } from 'lucide-react';

export function Dashboard() {
  const { symbol, timeframe, bars } = useAppStore();
  const navigate = useNavigate();

  const { data: positions } = useQuery({
    queryKey: ['positions', symbol],
    queryFn: () => api.getPositions(symbol),
    staleTime: 5000,
  });

  const { data: snapshot } = useQuery({
    queryKey: ['dashboardSnapshot', symbol],
    queryFn: () => api.getChartSnapshot({ symbol, timeframe, bars: 100 }),
    staleTime: 10000,
  });

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[#eaecef]">Trading Dashboard</h1>
          <p className="text-[#848e9c] mt-1">Overview for {symbol}</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-[#848e9c] font-medium">Current Price</div>
          <div className="text-2xl font-mono font-bold text-[#0ecb81]">
             {snapshot?.current_price ? snapshot.current_price.toFixed(2) : '---'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <QuickActionCard 
          title="Open Chart" 
          description="View full interactive chart with elements"
          icon={<BarChart2 className="w-5 h-5 text-[#f0b90b]" />}
          onClick={() => navigate('/chart')} 
        />
        <QuickActionCard 
          title="Start Analysis" 
          description="Run automated agent scanning"
          icon={<Activity className="w-5 h-5 text-[#0ecb81]" />}
          onClick={() => navigate('/analysis')} 
        />
        <QuickActionCard 
          title="Chat Session" 
          description="Discuss strategy with AI"
          icon={<MessageSquare className="w-5 h-5 text-[#f0b90b]" />}
          onClick={() => navigate('/chat')} 
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Open Positions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-[#eaecef]">
              <thead className="text-xs text-[#848e9c] uppercase bg-[#181a20] border-y border-[#2b3139]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Symbol</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Volume</th>
                  <th className="px-4 py-3 font-semibold">Entry</th>
                  <th className="px-4 py-3 font-semibold">Current</th>
                  <th className="px-4 py-3 font-semibold">Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2b3139]">
                {!positions?.length ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-[#848e9c]">No open positions</td>
                  </tr>
                ) : (
                  positions.map((p: any, i: number) => (
                    <tr key={i} className="hover:bg-[#2b3139]">
                      <td className="px-4 py-3 font-medium">{p.symbol}</td>
                      <td className="px-4 py-3">
                        <Badge variant={p.type === 'buy' ? 'default' : 'destructive'}>
                           {p.type}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">{p.volume}</td>
                      <td className="px-4 py-3 font-mono">{p.entry_price}</td>
                      <td className="px-4 py-3 font-mono">{snapshot?.current_price || '-'}</td>
                      <td className={`px-4 py-3 font-mono font-medium ${p.profit >= 0 ? 'text-[#0ecb81]' : 'text-[#f6465d]'}`}>
                        {p.profit >= 0 ? '+' : ''}{p.profit}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
      
    </div>
  );
}

function QuickActionCard({ title, description, icon, onClick }: { title: string, description: string, icon: React.ReactNode, onClick: () => void }) {
  return (
    <Card className="cursor-pointer hover:border-[#f0b90b] transition-all group" onClick={onClick}>
      <CardContent className="p-5">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-[#2b3139] rounded-lg group-hover:bg-[#181a20] transition-colors border border-[#2b3139] group-hover:border-[#f0b90b]">
            {icon}
          </div>
          <h3 className="font-semibold text-[#eaecef]">{title}</h3>
        </div>
        <p className="text-xs text-[#848e9c] ml-11">{description}</p>
      </CardContent>
    </Card>
  )
}
