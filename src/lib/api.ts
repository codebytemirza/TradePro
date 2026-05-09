import axios from 'axios';
import {
  AnalysisStatusResponse,
  ChartCandlesResponse,
  ChartElementsResponse,
  ChartSnapshotResponse,
  ChatStatusResponse,
  LogEntry
} from './types';

const apiClient = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  checkHealth: async () => {
    const { data } = await apiClient.get('/health');
    return data;
  },

  getChartCandles: async (params: { symbol?: string; timeframe?: string; bars?: number }) => {
    const { data } = await apiClient.get<ChartCandlesResponse>('/api/v1/chart/candles', { params });
    return data;
  },

  getChartElements: async (params: { symbol?: string; timeframe?: string; bars?: number; categories?: string; element_types?: string }) => {
    const { data } = await apiClient.get<ChartElementsResponse>('/api/v1/chart/elements', { params });
    return data;
  },

  getChartSnapshot: async (params: { symbol?: string; timeframe?: string; bars?: number; categories?: string; element_types?: string }) => {
    const { data } = await apiClient.get<ChartSnapshotResponse>('/api/v1/chart/snapshot', { params });
    return data;
  },

  startAnalysis: async (payload: { symbol: string; message?: string }) => {
    const { data } = await apiClient.post<AnalysisStatusResponse>('/api/v1/analysis/start', payload);
    return data;
  },

  resumeAnalysis: async (sessionId: string, payload: { decisions: any[] }) => {
    const { data } = await apiClient.post(`/api/v1/analysis/${sessionId}/resume`, payload);
    return data;
  },

  getAnalysisStatus: async (sessionId: string) => {
    const { data } = await apiClient.get<AnalysisStatusResponse>(`/api/v1/analysis/${sessionId}`);
    return data;
  },

  getAnalysisLogs: async (sessionId: string, limit: number = 300) => {
    const { data } = await apiClient.get<{ success: boolean; logs: LogEntry[] }>(`/api/v1/analysis/${sessionId}/logs`, { params: { limit } });
    return data;
  },

  startChat: async (payload: { symbol: string; message?: string }) => {
    const { data } = await apiClient.post<ChatStatusResponse>('/api/v1/chat/start', payload);
    return data;
  },

  sendChatMessage: async (sessionId: string, payload: { message: string }) => {
    const { data } = await apiClient.post(`/api/v1/chat/${sessionId}/message`, payload);
    return data;
  },

  getChatStatus: async (sessionId: string) => {
    const { data } = await apiClient.get<ChatStatusResponse>(`/api/v1/chat/${sessionId}`);
    return data;
  },

  getChatLogs: async (sessionId: string, limit: number = 300) => {
    const { data } = await apiClient.get<{ success: boolean; logs: LogEntry[] }>(`/api/v1/chat/${sessionId}/logs`, { params: { limit } });
    return data;
  },

  getPositions: async (symbol?: string) => {
    const { data } = await apiClient.get('/api/v1/positions', { params: { symbol } });
    return data;
  }
};
