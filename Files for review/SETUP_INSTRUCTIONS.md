# Stock Picker Pro - Setup Instructions

## 🚀 Quick Start Guide

### Step 1: Environment Setup
1. Copy the environment template:
   ```bash
   copy "Files for review\env-local-template.txt" ".env.local"
   ```

2. Edit `.env.local` and add your Alpaca API keys:
   ```env
   ALPACA_API_KEY="your-actual-api-key-here"
   ALPACA_SECRET_KEY="your-actual-secret-key-here"
   ```

### Step 2: Get Alpaca API Keys
1. Go to [Alpaca Markets](https://alpaca.markets/)
2. Sign in to your account
3. Navigate to "Paper Trading" section
4. Generate API Key ID and Secret Key
5. Copy both keys to your `.env.local` file

### Step 3: Start the Application
```bash
npm run dev
```

### Step 4: Access the Dashboard
- Open your browser to: `http://localhost:3000`
- You'll be redirected to the professional trading dashboard

## 🎯 Features Available

### Professional Trading Indicators
- **RSI (30-70)**: Oversold/Overbought signals
- **MACD (12,26,9)**: Trend momentum analysis
- **Bollinger Bands**: Volatility and price extremes
- **VWAP**: Volume-weighted average price
- **Moving Averages**: SMA 20, 50, 200

### Dashboard Sections
1. **Portfolio Summary**: Account overview and positions
2. **Market Overview**: Market sentiment and top movers
3. **Trading Signals**: Buy/Sell/Short recommendations
4. **Stock Analysis**: Individual stock cards with technical analysis
5. **Crypto Analysis**: Cryptocurrency analysis and signals

### Trading Workflow
1. **Paper Trading**: Test signals with Alpaca paper trading
2. **Analysis**: Review all technical indicators
3. **E*TRADE Execution**: Execute real trades when signals align
4. **Crypto Trading**: Use Alpaca for crypto trades

## 🔧 Troubleshooting

### Common Issues:
- **401 Unauthorized**: Check your Alpaca API keys
- **No Data**: Ensure markets are open (some endpoints require market hours)
- **Rate Limits**: Alpaca allows 200 requests per minute

### Support:
- Alpaca Documentation: https://alpaca.markets/docs/
- Check browser console for detailed error messages

## 📊 Trading Strategy

The app uses professional-grade indicators:
- **Strong Buy**: RSI < 30 + Price below Bollinger lower + MACD bullish + Price above VWAP
- **Strong Sell**: RSI > 70 + Price above Bollinger upper + MACD bearish + Price below VWAP
- **Short Signal**: Price below key moving averages + Price below VWAP + RSI > 50

Confidence scoring:
- 70%+ = Strong signal
- 50%+ = Moderate signal
- <50% = Weak signal

## 🎉 You're Ready to Trade!

Your professional stock picker app is now ready with all the indicators you requested. Use it to analyze stocks and crypto, then execute trades on E*TRADE when the signals align!
