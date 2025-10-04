import yahooFinance from 'yahoo-finance2';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol');

  if (!symbol) {
    return Response.json({ error: "Symbol is required" }, { status: 400 });
  }

  try {
    // For Indian stocks, append .NS
    const yahooSymbol = symbol.includes('.') ? symbol : `${symbol}.NS`;

    // Get current date and date 5 days ago for more data
    const end = new Date();
    const start = new Date();
    start.setDate(start.getDate() - 5);

    const queryOptions = { period1: start, period2: end, interval: '5m' };
    const result = await yahooFinance.chart(yahooSymbol, queryOptions);

    // Transform to Alpha Vantage format
    const timeSeries = {};
    result.quotes.forEach(quote => {
      const timestamp = new Date(quote.date).toISOString();
      timeSeries[timestamp] = {
        "1. open": quote.open,
        "2. high": quote.high,
        "3. low": quote.low,
        "4. close": quote.close,
        "5. volume": quote.volume
      };
    });

    const data = {
      "Time Series (5min)": timeSeries
    };

    return Response.json(data);
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Failed to fetch stock data" }, { status: 500 });
  }
}
