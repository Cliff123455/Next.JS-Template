# Alpaca API Setup Guide

## Step 1: Create Alpaca Account

1. Go to [Alpaca Markets](https://alpaca.markets/)
2. Click "Sign Up" to create a new account
3. Complete the registration process
4. Verify your email address

## Step 2: Access Paper Trading

1. Log into your Alpaca account
2. Navigate to the "Paper Trading" section
3. This allows you to test the API without real money

## Step 3: Generate API Keys

1. In your Alpaca dashboard, go to "API Keys" section
2. Click "Generate New Key"
3. Copy both:
   - **API Key ID** (starts with PK...)
   - **Secret Key** (starts with your API key ID)

## Step 4: Configure Environment Variables

1. Copy the `env-template.txt` file to `.env.local` in your project root
2. Replace the placeholder values:

```env
# Alpaca Trading API
ALPACA_API_KEY="your-actual-api-key-here"
ALPACA_SECRET_KEY="your-actual-secret-key-here"
ALPACA_BASE_URL="https://paper-api.alpaca.markets"
```

## Step 5: Test the Connection

1. Start your Next.js development server: `npm run dev`
2. Navigate to `http://localhost:3000/dashboard`
3. The app should load your portfolio data from Alpaca

## Important Notes

- **Paper Trading**: The default setup uses paper trading (fake money)
- **Rate Limits**: Alpaca has API rate limits (200 requests per minute)
- **Market Hours**: Some endpoints only work during market hours
- **Security**: Never commit your API keys to version control

## Troubleshooting

### Common Issues:

1. **401 Unauthorized**: Check your API keys are correct
2. **403 Forbidden**: Ensure you're using the correct base URL
3. **429 Too Many Requests**: You've hit the rate limit, wait a minute
4. **No Data**: Check if markets are open (some endpoints require market hours)

### Support:

- Alpaca Documentation: https://alpaca.markets/docs/
- Alpaca Support: https://alpaca.markets/support/

## Next Steps

Once your Alpaca integration is working:

1. Test the stock analysis features
2. Try placing paper trades
3. Explore the technical indicators
4. Set up real trading (when ready)

Remember: Always test with paper trading first!
