"use client";

import React, { useState, useEffect } from 'react';

const StockDashboard = ({ symbol }) => {
  const [stockData, setStockData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStockData = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`/api/stock?symbol=${symbol}`);
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || 'Failed to fetch data');
        }
        setStockData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (symbol) {
      fetchStockData();
    }
  }, [symbol]);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-md">
        <p className="text-red-600">Error: {error}</p>
      </div>
    );
  }

  if (!stockData || !stockData['Time Series (5min)']) {
    return (
      <div className="p-4 bg-gray-50 border border-gray-200 rounded-md">
        <p className="text-gray-600">No data available</p>
      </div>
    );
  }

  const timeSeries = stockData['Time Series (5min)'];
  const timestamps = Object.keys(timeSeries);
  if (timestamps.length === 0) {
    return (
      <div className="p-4 bg-gray-50 border border-gray-200 rounded-md">
        <p className="text-gray-600">No data available</p>
      </div>
    );
  }

  const latestTimestamp = timestamps[0];
  const latestData = timeSeries[latestTimestamp];

  const closePrice = parseFloat(latestData['4. close']);
  const openPrice = parseFloat(latestData['1. open']);
  const change = closePrice - openPrice;

  return (
    <div className="p-4 bg-white border border-gray-200 rounded-md shadow-sm">
      <h6 className="text-lg font-semibold text-gray-900 mb-2">{symbol}</h6>
      <p className="text-gray-700">Price: ₹{closePrice.toFixed(2)}</p>
      <p className={`text-sm ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
        Change: {change >= 0 ? '+' : ''}{change.toFixed(2)}
      </p>
    </div>
  );
};

export default StockDashboard;
