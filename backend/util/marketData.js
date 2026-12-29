const YahooFinance = require("yahoo-finance2").default;

const yf = new YahooFinance({ suppressNotices: ["yahooSurvey"] });

// Short-lived cache protects Yahoo Finance from excessive polling and provides fallback quotes.
const CACHE_TTL_MS = 45 * 1000;
const quoteCache = new Map();

// Maps ApexTrade display/short symbols to Yahoo Finance ticker symbols.
const SYMBOL_MAP = {
  "NIFTY 50": "^NSEI",
  SENSEX: "^BSESN",
  HUL: "HINDUNILVR.NS",
};

const INDEX_SYMBOLS = ["NIFTY 50", "SENSEX"];

function toYahooSymbol(symbol) {
  const key = symbol.trim().toUpperCase();
  if (SYMBOL_MAP[key]) return SYMBOL_MAP[key];
  if (key.includes(".") || key.startsWith("^")) return key;
  return `${key}.NS`;
}

function formatQuote(symbol, quote) {
  const price = Number(quote.regularMarketPrice);
  const changePercent = Number(quote.regularMarketChangePercent ?? 0);
  if (!Number.isFinite(price)) return null;

  return {
    symbol,
    price: Number(price.toFixed(2)),
    changePercent: Number(changePercent.toFixed(2)),
    percent: `${changePercent >= 0 ? "+" : ""}${changePercent.toFixed(2)}%`,
    isDown: changePercent < 0,
    updatedAt: Date.now(),
  };
}

async function fetchSingleQuote(symbol) {
  const key = symbol.trim().toUpperCase();
  const cached = quoteCache.get(key);
  if (cached && Date.now() - cached.updatedAt < CACHE_TTL_MS) {
    return cached;
  }

  try {
    const yahooSymbol = toYahooSymbol(key);
    const raw = await yf.quote(yahooSymbol);
    const formatted = raw ? formatQuote(key, raw) : null;
    if (formatted) {
      quoteCache.set(key, formatted);
      return formatted;
    }
  } catch (error) {
    // Keep stale cache on transient errors or unsupported symbols (e.g. SGBs).
  }

  return cached || null;
}

async function getQuotes(symbols) {
  const unique = [
    ...new Set(
      symbols
        .map((s) => (typeof s === "string" ? s.trim().toUpperCase() : ""))
        .filter(Boolean)
    ),
  ].slice(0, 30);

  const results = await Promise.all(unique.map(fetchSingleQuote));
  const quotes = {};
  unique.forEach((symbol, index) => {
    if (results[index]) quotes[symbol] = results[index];
  });
  return quotes;
}

async function getIndices() {
  const quotes = await getQuotes(INDEX_SYMBOLS);
  return INDEX_SYMBOLS.map((name) => quotes[name]).filter(Boolean);
}

module.exports = { getQuotes, getIndices };
