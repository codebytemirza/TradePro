import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/src/lib/api';
import { useAppStore } from '@/src/store/useAppStore';
import { Button } from '@/src/components/ui/button';
import { Input, Textarea } from '@/src/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { format } from 'date-fns';

export function AnalysisPage() {
  const { symbol, analysisSessionId, setAnalysisSessionId } = useAppStore();
  const queryClient = useQueryClient();
  const [initMsg, setInitMsg] = useState('');
  const [editJson, setEditJson] = useState('{\n  "decisions": [\n    {\n      "type": "edit",\n      "edited_action": {\n        "args": {\n          "direction": "buy",\n          "entry_price": 3300.1\n        }\n      }\n    }\n  ]\n}');

  // Polling status
  const { data: status } = useQuery({
    queryKey: ['analysisStatus', analysisSessionId],
    queryFn: () => api.getAnalysisStatus(analysisSessionId!),
    enabled: !!analysisSessionId,
    refetchInterval: 2000,
  });

  // Polling logs
  const { data: logsData } = useQuery({
    queryKey: ['analysisLogs', analysisSessionId],
    queryFn: () => api.getAnalysisLogs(analysisSessionId!),
    enabled: !!analysisSessionId,
    refetchInterval: 2000,
  });

  const startMutation = useMutation({
    mutationFn: () => api.startAnalysis({ symbol, message: initMsg }),
    onSuccess: (res) => {
      setAnalysisSessionId(res.session_id);
      setInitMsg('');
    }
  });

  const resumeMutation = useMutation({
    mutationFn: (payload: { decisions: any[] }) => api.resumeAnalysis(analysisSessionId!, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['analysisStatus'] });
    }
  });

  if (!analysisSessionId) {
    return (
      <div className="p-8 max-w-xl mx-auto mt-20">
        <Card>
          <CardHeader>
            <CardTitle>Start New Analysis</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1 block text-[#eaecef]">Symbol</label>
              <Input value={symbol} disabled />
              <p className="text-xs text-[#848e9c] mt-1">Change symbol in chart or dashboard.</p>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block text-[#eaecef]">Initial Context / Goal (optional)</label>
              <Textarea placeholder="E.g. Look for FVG sweep setups..." value={initMsg} onChange={e => setInitMsg(e.target.value)} />
            </div>
            <Button onClick={() => startMutation.mutate()} disabled={startMutation.isPending} className="w-full">
              {startMutation.isPending ? 'Starting...' : 'Start Agent'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col md:flex-row gap-4 p-4 text-[#eaecef] bg-[#0b0e11]">
      {/* Sidebar Info & Controls */}
      <div className="w-full md:w-80 flex flex-col gap-4">
        <Card>
          <CardHeader className="pb-3 border-b border-[#2b3139]">
            <CardTitle className="text-base flex justify-between items-center text-[#f0b90b]">
              Session Info
              <Button variant="outline" size="sm" onClick={() => setAnalysisSessionId(null)} className="h-7 text-xs">Reset</Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-3 space-y-2 text-sm">
            <div className="flex justify-between"><span>Phase:</span> <Badge variant={status?.phase === 'interrupt' ? 'destructive' : 'default'} className="uppercase text-[10px]">{status?.phase || 'Loading'}</Badge></div>
            <div className="flex justify-between"><span>Symbol:</span> <span className="font-medium text-[#0ecb81]">{symbol}</span></div>
            <div className="text-xs text-[#848e9c] break-all mt-4">Session ID: {analysisSessionId}</div>
          </CardContent>
        </Card>

        {status?.phase === 'interrupt' && (
          <Card className="border-[#f6465d] bg-[#1e2329]">
            <CardHeader className="pb-2 bg-[#f6465d]/10 border-b border-[#f6465d]/20">
              <CardTitle className="text-sm text-[#f6465d] flex items-center gap-2">Requires Input</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 mt-3">
              <p className="text-xs text-[#848e9c]">The agent is waiting for your decision.</p>
              <div className="flex gap-2">
                <Button size="sm" className="flex-1 bg-[#0ecb81] text-[#0b0e11] hover:bg-[#0ecb81]/80" onClick={() => resumeMutation.mutate({ decisions: [{ type: 'approve' }]})}>Approve</Button>
                <Button size="sm" variant="destructive" className="flex-1" onClick={() => resumeMutation.mutate({ decisions: [{ type: 'reject', message: 'Rejected by user' }]})}>Reject</Button>
              </div>
              <div>
                <label className="text-xs font-semibold mb-1 block text-[#eaecef]">Custom Edit (JSON)</label>
                <Textarea className="text-xs font-mono min-h-[140px]" value={editJson} onChange={e => setEditJson(e.target.value)} />
                <Button size="sm" variant="outline" className="w-full mt-2" onClick={() => {
                  try {
                    const parsed = JSON.parse(editJson);
                    resumeMutation.mutate(parsed);
                  } catch (e) {
                    alert('Invalid JSON');
                  }
                }}>Submit Edit</Button>
              </div>
            </CardContent>
          </Card>
        )}

        {status?.phase === 'done' && (
          <Card className="border-[#0ecb81] bg-[#1e2329]">
            <CardContent className="pt-4 space-y-2">
              <div className="font-semibold text-[#0ecb81] text-sm">Analysis Complete</div>
              <p className="text-sm text-[#eaecef]">{status.final_message || 'The agent has reached a conclusion.'}</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Main Logs Window */}
      <div className="flex-1 bg-[#0b0e11] border border-[#2b3139] rounded-lg overflow-hidden flex flex-col shadow-sm">
        <div className="bg-[#181a20] border-b border-[#2b3139] p-3 font-semibold text-sm flex justify-between items-center text-[#eaecef]">
          Agent Logs
          <Badge variant="outline" className="bg-[#2b3139] border-none">{logsData?.logs?.length || 0} Entries</Badge>
        </div>
        <div className="flex-1 overflow-y-auto p-4 font-mono text-[11px] space-y-1 text-[#0ecb81] scrollbar-hide">
          {logsData?.logs?.map((log, i) => (
            <div key={i} className="flex gap-3">
              <div className="text-[#848e9c] shrink-0 select-none">[{format(new Date(log.timestamp), 'HH:mm:ss')}]</div>
              <div>
                <span className={`mr-2 font-bold ${log.level === 'error' ? 'text-[#f6465d]' : log.level === 'warn' ? 'text-[#f0b90b]' : 'text-[#f0b90b]'}`}>
                  {'> '} {log.level.toUpperCase()}
                </span>
                <span className="text-[#eaecef]">{log.message}</span>
                {log.data && (
                  <pre className="mt-1 bg-[#181a20] border border-[#2b3139] p-2 rounded text-[10px] text-[#848e9c] overflow-x-auto max-w-[800px]">
                    {JSON.stringify(log.data, null, 2)}
                  </pre>
                )}
              </div>
            </div>
          ))}
          {(!logsData?.logs || logsData.logs.length === 0) && (
            <div className="text-[#848e9c] italic">Waiting for logs...</div>
          )}
          {status?.phase === 'running' && (
            <div className="animate-pulse text-[#0ecb81]">_</div>
          )}
        </div>
      </div>
    </div>
  );
}
