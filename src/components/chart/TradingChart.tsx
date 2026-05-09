import React, { useEffect, useRef } from 'react';
import { createChart, IChartApi, ISeriesApi, Time } from 'lightweight-charts';
import { Candle, MarkerElement } from '@/src/lib/types';

interface TradingChartProps {
  candles: Candle[];
  markers: MarkerElement[];
}

export function TradingChart({ candles, markers }: TradingChartProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<'Candlestick'> | null>(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { color: 'transparent' },
        textColor: '#848e9c',
      },
      grid: {
        vertLines: { color: 'transparent' },
        horzLines: { color: 'transparent' },
      },
      timeScale: {
        timeVisible: true,
        secondsVisible: false,
        borderColor: '#2b3139',
      },
      rightPriceScale: {
        borderColor: '#2b3139',
      },
      crosshair: {
        mode: 1, // Magnet
        vertLine: { color: '#474d57', style: 3 },
        horzLine: { color: '#474d57', style: 3 },
      },
    });
    chartRef.current = chart;

    const candlestickSeries = chart.addCandlestickSeries({
      upColor: '#0ecb81',
      downColor: '#f6465d',
      borderVisible: false,
      wickUpColor: '#0ecb81',
      wickDownColor: '#f6465d',
    });
    seriesRef.current = candlestickSeries;

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({ width: chartContainerRef.current.clientWidth, height: chartContainerRef.current.clientHeight });
      }
    };

    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, []);

  useEffect(() => {
    if (!seriesRef.current || !candles.length) return;

    // Convert API time to format lightweight charts expects
    const formattedData = candles.map(c => {
      const timestamp = new Date(c.time).getTime() / 1000;
      return {
        time: timestamp as Time,
        open: c.open,
        high: c.high,
        low: c.low,
        close: c.close,
      };
    }).sort((a, b) => (a.time as number) - (b.time as number));

    seriesRef.current.setData(formattedData);

    // Map markers
    const chartMarkers: any[] = markers.map(m => {
      const timestamp = new Date(m.time).getTime() / 1000;
      let color = '#2196F3';
      let position = 'aboveBar';
      let shape = 'circle';

      if (m.type.includes('BULL') || m.type.includes('buy')) {
        color = '#26A69A';
        position = 'belowBar';
        shape = 'arrowUp';
      } else if (m.type.includes('BEAR') || m.type.includes('sell')) {
        color = '#EF5350';
        position = 'aboveBar';
        shape = 'arrowDown';
      }

      // Hack for zones: since lightweight charts doesn't natively draw rectangles on the main pane 
      // without heavy plugins, we'll indicate them with specific markers and text.
      if (m.zone_high && m.zone_low) {
         shape = 'square';
         position = m.type.includes('BULL') ? 'belowBar' : 'aboveBar';
      }

      return {
        time: timestamp as Time,
        position,
        color,
        shape,
        text: m.type || m.category,
        id: `${m.category}-${m.index}`,
      };
    }).sort((a, b) => (a.time as number) - (b.time as number));

    seriesRef.current.setMarkers(chartMarkers);

    chartRef.current?.timeScale().fitContent();
  }, [candles, markers]);

  return <div ref={chartContainerRef} className="w-full h-full min-h-[400px]" />;
}
