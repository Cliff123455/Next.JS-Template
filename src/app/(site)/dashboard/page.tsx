'use client';

import React, { useState, useEffect } from 'react';

export default function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading Stock Picker Pro...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Stock Picker Pro</h1>
              <p className="text-gray-600 mt-1">Professional Trading Dashboard</p>
            </div>
            <div className="text-sm text-gray-500">
              Ready for Alpaca API setup
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Setup Instructions */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">🚀 Welcome to Stock Picker Pro!</h2>
          <p className="text-gray-600 mb-4">
            Your professional trading dashboard is ready! To start using it, you need to set up your Alpaca API keys.
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">Next Steps:</h3>
            <ol className="list-decimal list-inside text-blue-800 space-y-2">
              <li>Copy the environment template: <code className="bg-blue-100 px-2 py-1 rounded">copy "Files for review\env-local-template.txt" ".env.local"</code></li>
              <li>Edit <code className="bg-blue-100 px-2 py-1 rounded">.env.local</code> and add your Alpaca API keys</li>
              <li>Get your API keys from <a href="https://alpaca.markets" target="_blank" className="text-blue-600 underline">Alpaca Markets</a></li>
              <li>Refresh this page to see your trading dashboard</li>
            </ol>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-green-50 rounded-lg p-4">
              <div className="text-green-600 text-2xl mb-2">📊</div>
              <h3 className="font-semibold text-green-900">RSI Analysis</h3>
              <p className="text-sm text-green-700">30-70 range signals</p>
            </div>
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="text-blue-600 text-2xl mb-2">📈</div>
              <h3 className="font-semibold text-blue-900">MACD Signals</h3>
              <p className="text-sm text-blue-700">12,26,9 settings</p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <div className="text-purple-600 text-2xl mb-2">🎯</div>
              <h3 className="font-semibold text-purple-900">Bollinger Bands</h3>
              <p className="text-sm text-purple-700">Volatility analysis</p>
            </div>
            <div className="bg-orange-50 rounded-lg p-4">
              <div className="text-orange-600 text-2xl mb-2">⚡</div>
              <h3 className="font-semibold text-orange-900">VWAP</h3>
              <p className="text-sm text-orange-700">Volume weighted price</p>
            </div>
          </div>
        </div>

        {/* Placeholder for when API is connected */}
        <div className="bg-gray-100 rounded-lg p-8 text-center">
          <div className="text-gray-400 text-6xl mb-4">🔑</div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">API Keys Required</h3>
          <p className="text-gray-600">
            Once you add your Alpaca API keys, you'll see:
          </p>
          <ul className="text-gray-600 mt-4 space-y-1">
            <li>• Real-time stock and crypto data</li>
            <li>• Professional trading signals</li>
            <li>• Portfolio management</li>
            <li>• Market analysis dashboard</li>
          </ul>
        </div>
      </div>
    </div>
  );
}