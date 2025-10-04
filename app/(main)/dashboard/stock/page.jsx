"use client";

import React from "react";
import StockDashboard from "../../../../components/Stock_data/StockDashboard";

// Nifty 50 stock symbols
const nifty50Stocks = [
  "RELIANCE", "TCS", "HDFCBANK", "INFY", "ICICIBANK", "HINDUNILVR", "SBIN",
  "BHARTIARTL", "ITC", "KOTAKBANK", "LT", "AXISBANK", "BAJFINANCE", "ASIANPAINT",
  "MARUTI", "SUNPHARMA", "WIPRO", "ULTRACEMCO", "HCLTECH", "NESTLEIND", "ONGC",
  "ADANIGREEN", "ADANIPORTS", "COALINDIA", "TECHM", "POWERGRID", "JSWSTEEL",
  "TATASTEEL", "HDFCLIFE", "BAJAJFINSV", "DIVISLAB", "DRREDDY", "TATAMOTORS",
  "GRASIM", "BRITANNIA", "CIPLA", "NTPC", "M&M", "HERO", "EICHERMOT", "UPL",
  "BPCL", "SHREECEM", "HINDALCO", "TATACONSUM", "APOLLOHOSP", "BAJAJ-AUTO",
  "SBILIFE", "ADANIENT", "INDUSINDBK"
];

export default function StockPage() {
  // Pick top 5 (you can later sort/filter based on price, volume, etc.)
  const top5Stocks = nifty50Stocks.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8">
        <h1 className="text-3xl font-bold mb-6">Nifty 50 - Top 5 Stocks</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {top5Stocks.map((symbol) => (
            <StockDashboard key={symbol} symbol={symbol} />
          ))}
        </div>
      </div>
    </div>
  );
}
