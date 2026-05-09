export interface Candle {
  time: string | number;
  open: number;
  high: number;
  low: number;
  close: number;
  tick_volume?: number;
}

export interface MarkerElement {
  category: string;
  type: string;
  time: string;
  index: number;
  price: number;
  zone_high?: number;
  zone_low?: number;
  strength?: string;
  status?: string;
  candles_involved?: number;
}

export interface APIResponseBase {
  success: boolean;
}

export interface ChartCandlesResponse extends APIResponseBase {
  symbol: string;
  timeframe: string;
  bars: number;
  candles: Candle[];
}

export interface ChartElementsResponse extends APIResponseBase {
  symbol: string;
  timeframe: string;
  counts: Record<string, number>;
  elements: Record<string, any[]>;
  markers: MarkerElement[];
  latest_time: string;
  current_price: number;
}

export interface ChartSnapshotResponse extends ChartCandlesResponse, ChartElementsResponse {}

export interface AnalysisStatusResponse extends APIResponseBase {
  session_id: string;
  mode: string;
  thread_id: string;
  phase: 'running' | 'interrupt' | 'done' | 'error';
  pending_interrupt: any[];
  final_message?: string;
}

export interface ChatStatusResponse extends APIResponseBase {
  session_id: string;
  mode: string;
  thread_id: string;
}

export interface LogEntry {
  timestamp: string;
  level: string;
  message: string;
  data?: any;
}
