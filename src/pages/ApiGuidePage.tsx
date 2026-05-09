import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';

export function ApiGuidePage() {
  const codeString = `// Example Chart Snapshot Call
fetch('http://localhost:8000/api/v1/chart/snapshot?symbol=XAUUSDm&timeframe=15M&bars=500')
  .then(res => res.json())
  .then(data => console.log(data));`;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[#eaecef] mb-2">API Reference</h1>
        <p className="text-[#848e9c]">Documentation for the trading backend services.</p>
      </div>

      <Card>
        <CardHeader>
           <CardTitle className="flex items-center gap-2">
             <Badge className="bg-[#2b3139] text-[#0ecb81]">GET</Badge>
             <span className="font-mono text-sm text-[#f0b90b]">/api/v1/chart/snapshot</span>
           </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
           <p className="text-[#eaecef]">Fetches candlestick data and detected chart elements in a single request.</p>
           <div>
             <h4 className="font-semibold mb-1 text-[#848e9c]">Query Parameters</h4>
             <ul className="list-disc pl-5 text-[#848e9c] space-y-1">
               <li><code className="bg-[#181a20] px-1.5 py-0.5 rounded text-[#eaecef]">symbol</code> (string, default: XAUUSDm)</li>
               <li><code className="bg-[#181a20] px-1.5 py-0.5 rounded text-[#eaecef]">timeframe</code> (string, e.g. 1M, 5M, 15M, 1H)</li>
               <li><code className="bg-[#181a20] px-1.5 py-0.5 rounded text-[#eaecef]">bars</code> (int, e.g. 500)</li>
               <li><code className="bg-[#181a20] px-1.5 py-0.5 rounded text-[#eaecef]">categories</code> (string, comma-separated e.g. 'swings,fvg')</li>
             </ul>
           </div>
           <div>
             <h4 className="font-semibold mb-1 text-[#848e9c]">Example Request</h4>
             <pre className="p-3 bg-[#181a20] border border-[#2b3139] text-[#0ecb81] rounded-md font-mono text-xs overflow-x-auto">
               {codeString}
             </pre>
           </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
           <CardTitle className="flex items-center gap-2">
             <Badge className="bg-[#2b3139] text-[#f0b90b]">POST</Badge>
             <span className="font-mono text-sm text-[#f0b90b]">/api/v1/analysis/start</span>
           </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
           <p className="text-[#eaecef]">Initializes an analysis session. Returns a session ID to poll for logs and interrupt states.</p>
           <div>
             <h4 className="font-semibold mb-1 text-[#848e9c]">JSON Body</h4>
             <pre className="p-3 bg-[#181a20] border border-[#2b3139] text-[#0ecb81] rounded-md font-mono text-xs">
{`{
  "symbol": "XAUUSDm",
  "message": "Focus on 15M FVG setups."
}`}
             </pre>
           </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
           <CardTitle className="flex items-center gap-2">
             <Badge className="bg-[#2b3139] text-[#f0b90b]">POST</Badge>
             <span className="font-mono text-sm text-[#f0b90b]">/api/v1/analysis/&#123;session_id&#125;/resume</span>
           </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm">
           <p className="text-[#eaecef]">Resumes an analysis session that is pending an interrupt choice.</p>
           <div>
             <h4 className="font-semibold mb-1 text-[#848e9c]">JSON Body (Approve Example)</h4>
             <pre className="p-3 bg-[#181a20] border border-[#2b3139] text-[#0ecb81] rounded-md font-mono text-xs">
{`{
  "decisions": [
    { "type": "approve" }
  ]
}`}
             </pre>
           </div>
        </CardContent>
      </Card>

    </div>
  );
}
