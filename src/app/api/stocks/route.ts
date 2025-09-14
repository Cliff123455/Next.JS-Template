import { NextRequest, NextResponse } from 'next/server';
import { alpacaService } from '@/libs/alpaca';
import { TechnicalIndicators } from '@/libs/indicators';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const symbols = searchParams.get('symbols')?.split(',') || ['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'AMZN'];
    const timeframe = searchParams.get('timeframe') || '1Day';
    const limit = parseInt(searchParams.get('limit') || '100');

    // Get stock data from Alpaca
    const barsData = await alpacaService.getBars(symbols, timeframe, limit);
    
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
        const stockData = {
          symbol,
          name: symbol, // You might want to add a company name lookup
          price: latestBar.c,
          change: latestBar.c - latestBar.o,
          changePercent: ((latestBar.c - latestBar.o) / latestBar.o) * 100,
          volume: latestBar.v,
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
        
        processedData.push(stockData);
      }
    }

    return NextResponse.json({
      success: true,
      data: processedData,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error fetching stock data:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch stock data',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { symbol, qty, side, type, limit_price, stop_price } = body;

    // Validate required fields
    if (!symbol || !qty || !side || !type) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Place order through Alpaca
    const orderData = {
      symbol,
      qty: parseInt(qty),
      side,
      type,
      time_in_force: 'day' as const,
      ...(limit_price && { limit_price: parseFloat(limit_price) }),
      ...(stop_price && { stop_price: parseFloat(stop_price) })
    };

    const order = await alpacaService.placeOrder(orderData);

    return NextResponse.json({
      success: true,
      data: order,
      message: 'Order placed successfully'
    });

  } catch (error) {
    console.error('Error placing order:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to place order',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}