import { NextRequest, NextResponse } from 'next/server';
import { alpacaService } from '@/libs/alpaca';
import { TechnicalIndicators } from '@/libs/indicators';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const symbols = searchParams.get('symbols')?.split(',') || ['BTC/USD', 'ETH/USD', 'ADA/USD', 'SOL/USD', 'DOT/USD'];
    const timeframe = searchParams.get('timeframe') || '1Day';
    const limit = parseInt(searchParams.get('limit') || '100');

    // Get crypto data from Alpaca
    const barsData = await alpacaService.getCryptoBars(symbols, timeframe, limit);
    
    // Process the data and add technical indicators
    const processedData = [];
    
    for (const symbol of symbols) {
      if (barsData[symbol] && barsData[symbol].bars) {
        const bars = barsData[symbol].bars;
        const prices = bars.map((bar: any) => bar.c);
        const highs = bars.map((bar: any) => bar.h);
        const lows = bars.map((bar: any) => bar.l);
        const volumes = bars.map((bar: any) => bar.v);
        
        // Generate trading signal
        const signal = TechnicalIndicators.generateSignals(symbol, prices, highs, lows, volumes);
        
        // Format the data
        const latestBar = bars[bars.length - 1];
        const cryptoData = {
          symbol,
          name: symbol.replace('/USD', ''),
          price: latestBar.c,
          change24h: latestBar.c - latestBar.o,
          changePercent24h: ((latestBar.c - latestBar.o) / latestBar.o) * 100,
          volume24h: latestBar.v,
          marketCap: 0, // Alpaca doesn't provide market cap
          timestamp: latestBar.t,
          signal,
          historicalData: bars.map((bar: any) => ({
            timestamp: bar.t,
            open: bar.o,
            high: bar.h,
            low: bar.l,
            close: bar.c,
            volume: bar.v
          }))
        };
        
        processedData.push(cryptoData);
      }
    }

    return NextResponse.json({
      success: true,
      data: processedData,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error fetching crypto data:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch crypto data',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}