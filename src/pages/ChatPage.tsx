import React, { useState, useRef, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/src/lib/api';
import { useAppStore } from '@/src/store/useAppStore';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { format } from 'date-fns';

export function ChatPage() {
  const { symbol, chatSessionId, setChatSessionId } = useAppStore();
  const [message, setMessage] = useState('');
  const queryClient = useQueryClient();
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: logsData } = useQuery({
    queryKey: ['chatLogs', chatSessionId],
    queryFn: () => api.getChatLogs(chatSessionId!),
    enabled: !!chatSessionId,
    refetchInterval: 2000,
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logsData?.logs?.length]);

  const startMutation = useMutation({
    mutationFn: () => api.startChat({ symbol, message: "Initialize chat context." }),
    onSuccess: (res) => {
      setChatSessionId(res.session_id);
    }
  });

  const sendMutation = useMutation({
    mutationFn: () => api.sendChatMessage(chatSessionId!, { message }),
    onSuccess: () => {
      setMessage('');
      queryClient.invalidateQueries({ queryKey: ['chatLogs'] });
    }
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    sendMutation.mutate();
  };

  if (!chatSessionId) {
    return (
      <div className="flex h-full items-center justify-center bg-[#0b0e11] text-[#eaecef]">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-[#181a20] text-[#f0b90b] rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3 border border-[#2b3139]">
             <MessageSquareIcon />
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Start new Chat Session</h2>
          <p className="text-[#848e9c] max-w-sm mx-auto">Open a dedicated chat session synchronized with the current chart context.</p>
          <Button onClick={() => startMutation.mutate()} disabled={startMutation.isPending} size="lg" className="mt-4">
            {startMutation.isPending ? 'Starting...' : 'Connect to Chat Agent'}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col p-4 max-w-4xl mx-auto w-full bg-[#0b0e11] text-[#eaecef]">
      <div className="flex justify-between items-center p-4 bg-[#181a20] border border-[#2b3139] rounded-t-xl shadow-sm z-10 shrink-0">
        <div>
          <h2 className="font-semibold">Chart Assistant</h2>
          <p className="text-xs text-[#848e9c]">Symbol: {symbol} | Session: {chatSessionId.substring(0, 8)}...</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setChatSessionId(null)}>End Chat</Button>
      </div>

      <div className="flex-1 bg-[#0b0e11] border-x border-[#2b3139] overflow-y-auto p-4 space-y-4" ref={scrollRef}>
        {(!logsData?.logs || logsData.logs.length === 0) && (
            <div className="flex items-center justify-center h-full text-[#848e9c]">No messages yet.</div>
        )}
        {logsData?.logs?.map((log, i) => {
          // Simplistic parsing: if it starts with "User:", it's user, else assistant.
          const isUser = log.message.startsWith('User:') || log.data?.role === 'user';
          const displayMsg = log.message.replace(/^User:\s*/, '').replace(/^Assistant:\s*/, '');
          
          return (
            <div key={i} className={`flex flex-col gap-1 w-full max-w-2xl ${isUser ? 'ml-auto items-end' : 'mr-auto items-start'}`}>
              <span className="text-[10px] text-[#848e9c] px-2">{format(new Date(log.timestamp), 'HH:mm')}</span>
              <div className={`p-3 rounded-2xl text-[13px] shadow-sm leading-relaxed ${isUser ? 'bg-[#2b3139] text-[#eaecef] rounded-br-sm' : 'bg-[#181a20] border border-[#2b3139] text-[#eaecef] rounded-bl-sm'}`}>
                {displayMsg}
              </div>
            </div>
          );
        })}
      </div>

      <form onSubmit={handleSend} className="bg-[#181a20] border border-[#2b3139] rounded-b-xl p-3 flex gap-2 shadow-sm shrink-0">
        <Input 
          disabled={sendMutation.isPending}
          value={message} 
          onChange={e => setMessage(e.target.value)} 
          placeholder="Ask about the chart or elements..." 
          className="flex-1" 
        />
        <Button type="submit" disabled={!message.trim() || sendMutation.isPending}>
          Send
        </Button>
      </form>
    </div>
  );
}

function MessageSquareIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  );
}
