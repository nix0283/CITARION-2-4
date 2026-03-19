/**
 * Multi-Exchange Price Service with Native WebSocket
 * 
 * Uses native WebSocket connections for real-time prices.
 * More reliable than CCXT WebSocket which has limited support.
 * 
 * Supported Exchanges:
 * - Binance (spot + futures)
 * - Bybit (spot + futures) 
 * - OKX (spot + futures)
 * - Gate.io
 * - MEXC
 * - KuCoin
 * 
 * Port: 3002
 */

import { Server } from "socket.io";

const PORT = 3002;

// ==================== TYPES ====================

interface PriceData {
  exchange: string;
  type: "spot" | "futures";
  symbol: string;
  price: number;
  bid: number;
  ask: number;
  change24h: number;
  high24h: number;
  low24h: number;
  volume24h: number;
  timestamp: Date;
}

interface ExchangeConnection {
  name: string;
  connected: boolean;
  lastUpdate: Date | null;
  errorCount: number;
}

// ==================== STATE ====================

// Store latest prices by exchange
const pricesByExchange: Record<string, Record<string, PriceData>> = {};

// Connection states
const connectionStates: Record<string, ExchangeConnection> = {};

// Active WebSocket connections
const wsConnections: Map<string, WebSocket> = new Map();

// ==================== CORS CONFIGURATION ====================

const getAllowedOrigins = (): string[] => {
  const env = process.env.NODE_ENV || 'development';
  const allowedOriginsEnv = process.env.ALLOWED_ORIGINS;
  
  if (allowedOriginsEnv) {
    return allowedOriginsEnv.split(',').map(origin => origin.trim()).filter(Boolean);
  }
  
  return [
    'http://localhost:3000',
    'http://localhost:3001',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:3001',
  ];
};

const allowedOrigins = getAllowedOrigins();

// ==================== SOCKET.IO SERVER ====================

const io = new Server(PORT, {
  cors: {
    origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
      if (!origin) {
        callback(null, true);
        return;
      }
      
      if (allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.warn(`[CORS] Blocked: ${origin}`);
        callback(new Error('CORS: Origin not allowed'), false);
      }
    },
    methods: ["GET", "POST"],
    credentials: true,
  },
});

console.log(`[Price-Service] Running on port ${PORT}`);

// ==================== BINANCE ====================

function connectBinance(type: "spot" | "futures") {
  const symbols = ["btcusdt", "ethusdt", "bnbusdt", "solusdt", "xrpusdt", "dogeusdt"];
  const wsUrl = type === "futures" 
    ? `wss://fstream.binance.com/ws/${symbols.map(s => `${s}@ticker`).join("/")}`
    : `wss://stream.binance.com:9443/ws/${symbols.map(s => `${s}@ticker`).join("/")}`;
  
  const key = `binance_${type}`;
  connectionStates[key] = { name: `Binance ${type}`, connected: false, lastUpdate: null, errorCount: 0 };

  console.log(`[Binance] Connecting to ${type}...`);
  const ws = new WebSocket(wsUrl);

  ws.onopen = () => {
    console.log(`[Binance] ${type} connected`);
    connectionStates[key].connected = true;
    io.emit("connection_status", { exchange: key, state: "connected" });
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      const symbol = data.s?.toUpperCase();
      if (!symbol) return;

      const priceData: PriceData = {
        exchange: "binance",
        type,
        symbol,
        price: parseFloat(data.c),
        bid: parseFloat(data.b),
        ask: parseFloat(data.a),
        change24h: parseFloat(data.P),
        high24h: parseFloat(data.h),
        low24h: parseFloat(data.l),
        volume24h: parseFloat(data.v) * parseFloat(data.c),
        timestamp: new Date(),
      };

      if (!pricesByExchange[key]) pricesByExchange[key] = {};
      pricesByExchange[key][symbol] = priceData;
      connectionStates[key].lastUpdate = new Date();

      io.emit("price_update", priceData);
    } catch (error) {
      connectionStates[key].errorCount++;
    }
  };

  ws.onerror = (error) => {
    console.error(`[Binance] ${type} error:`, error);
    connectionStates[key].connected = false;
    io.emit("connection_status", { exchange: key, state: "error" });
  };

  ws.onclose = () => {
    console.log(`[Binance] ${type} disconnected, reconnecting...`);
    connectionStates[key].connected = false;
    io.emit("connection_status", { exchange: key, state: "disconnected" });
    setTimeout(() => connectBinance(type), 5000);
  };

  wsConnections.set(key, ws);
}

// ==================== BYBIT ====================

function connectBybit(type: "spot" | "futures") {
  const symbols = ["BTCUSDT", "ETHUSDT", "BNBUSDT", "SOLUSDT"];
  const wsUrl = type === "futures"
    ? "wss://stream.bybit.com/v5/public/linear"
    : "wss://stream.bybit.com/v5/public/spot";

  const key = `bybit_${type}`;
  connectionStates[key] = { name: `Bybit ${type}`, connected: false, lastUpdate: null, errorCount: 0 };

  console.log(`[Bybit] Connecting to ${type}...`);
  const ws = new WebSocket(wsUrl);

  ws.onopen = () => {
    console.log(`[Bybit] ${type} connected, subscribing...`);
    const subscribeMsg = {
      op: "subscribe",
      args: symbols.map(s => `tickers.${s}`),
    };
    ws.send(JSON.stringify(subscribeMsg));
    connectionStates[key].connected = true;
    io.emit("connection_status", { exchange: key, state: "connected" });
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      if (data.topic?.startsWith("tickers.")) {
        const ticker = data.data;
        const symbol = ticker.symbol;

        const priceData: PriceData = {
          exchange: "bybit",
          type,
          symbol,
          price: parseFloat(ticker.lastPrice),
          bid: parseFloat(ticker.bid1Price),
          ask: parseFloat(ticker.ask1Price),
          change24h: parseFloat(ticker.price24hPcnt) * 100,
          high24h: parseFloat(ticker.highPrice24h),
          low24h: parseFloat(ticker.lowPrice24h),
          volume24h: parseFloat(ticker.volume24h) * parseFloat(ticker.lastPrice),
          timestamp: new Date(),
        };

        if (!pricesByExchange[key]) pricesByExchange[key] = {};
        pricesByExchange[key][symbol] = priceData;
        connectionStates[key].lastUpdate = new Date();

        io.emit("price_update", priceData);
      }
    } catch (error) {
      connectionStates[key].errorCount++;
    }
  };

  ws.onerror = (error) => {
    console.error(`[Bybit] ${type} error:`, error);
    connectionStates[key].connected = false;
    io.emit("connection_status", { exchange: key, state: "error" });
  };

  ws.onclose = () => {
    console.log(`[Bybit] ${type} disconnected, reconnecting...`);
    connectionStates[key].connected = false;
    io.emit("connection_status", { exchange: key, state: "disconnected" });
    setTimeout(() => connectBybit(type), 5000);
  };

  wsConnections.set(key, ws);
}

// ==================== OKX ====================

function connectOKX(type: "spot" | "futures") {
  const symbols = type === "futures"
    ? ["BTC-USDT-SWAP", "ETH-USDT-SWAP", "SOL-USDT-SWAP"]
    : ["BTC-USDT", "ETH-USDT", "SOL-USDT"];

  const key = `okx_${type}`;
  connectionStates[key] = { name: `OKX ${type}`, connected: false, lastUpdate: null, errorCount: 0 };

  console.log(`[OKX] Connecting to ${type}...`);
  const ws = new WebSocket("wss://ws.okx.com:8443/ws/v5/public");

  ws.onopen = () => {
    console.log(`[OKX] ${type} connected, subscribing...`);
    const subscribeMsg = {
      op: "subscribe",
      args: symbols.map(s => ({ channel: "tickers", instId: s })),
    };
    ws.send(JSON.stringify(subscribeMsg));
    connectionStates[key].connected = true;
    io.emit("connection_status", { exchange: key, state: "connected" });
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      if (data.arg?.channel === "tickers" && data.data) {
        const ticker = data.data[0];
        const symbol = ticker.instId.replace("-SWAP", "").replace("-", "");

        const priceData: PriceData = {
          exchange: "okx",
          type,
          symbol,
          price: parseFloat(ticker.last),
          bid: parseFloat(ticker.bidPx),
          ask: parseFloat(ticker.askPx),
          change24h: parseFloat(ticker.change24h) * 100,
          high24h: parseFloat(ticker.high24h),
          low24h: parseFloat(ticker.low24h),
          volume24h: parseFloat(ticker.vol24h) * parseFloat(ticker.last),
          timestamp: new Date(),
        };

        if (!pricesByExchange[key]) pricesByExchange[key] = {};
        pricesByExchange[key][symbol] = priceData;
        connectionStates[key].lastUpdate = new Date();

        io.emit("price_update", priceData);
      }
    } catch (error) {
      connectionStates[key].errorCount++;
    }
  };

  ws.onerror = (error) => {
    console.error(`[OKX] ${type} error:`, error);
    connectionStates[key].connected = false;
    io.emit("connection_status", { exchange: key, state: "error" });
  };

  ws.onclose = () => {
    console.log(`[OKX] ${type} disconnected, reconnecting...`);
    connectionStates[key].connected = false;
    io.emit("connection_status", { exchange: key, state: "disconnected" });
    setTimeout(() => connectOKX(type), 5000);
  };

  wsConnections.set(key, ws);
}

// ==================== GATE.IO ====================

function connectGate() {
  const symbols = ["BTC_USDT", "ETH_USDT", "SOL_USDT"];
  const key = "gate_spot";
  connectionStates[key] = { name: "Gate.io", connected: false, lastUpdate: null, errorCount: 0 };

  console.log(`[Gate.io] Connecting...`);
  const ws = new WebSocket("wss://api.gateio.ws/ws/v4/");

  ws.onopen = () => {
    console.log(`[Gate.io] Connected, subscribing...`);
    symbols.forEach(symbol => {
      ws.send(JSON.stringify({
        time: Math.floor(Date.now() / 1000),
        channel: "spot.tickers",
        event: "subscribe",
        payload: [symbol]
      }));
    });
    connectionStates[key].connected = true;
    io.emit("connection_status", { exchange: key, state: "connected" });
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      if (data.event === "update" && data.channel === "spot.tickers") {
        const ticker = data.result;
        const symbol = ticker.currency_pair.replace("_", "");

        const priceData: PriceData = {
          exchange: "gate",
          type: "spot",
          symbol,
          price: parseFloat(ticker.last),
          bid: parseFloat(ticker.highest_bid),
          ask: parseFloat(ticker.lowest_ask),
          change24h: parseFloat(ticker.change_percentage),
          high24h: parseFloat(ticker.high_24h),
          low24h: parseFloat(ticker.low_24h),
          volume24h: parseFloat(ticker.base_volume) * parseFloat(ticker.last),
          timestamp: new Date(),
        };

        if (!pricesByExchange[key]) pricesByExchange[key] = {};
        pricesByExchange[key][symbol] = priceData;
        connectionStates[key].lastUpdate = new Date();

        io.emit("price_update", priceData);
      }
    } catch (error) {
      connectionStates[key].errorCount++;
    }
  };

  ws.onerror = (error) => {
    console.error(`[Gate.io] Error:`, error);
    connectionStates[key].connected = false;
    io.emit("connection_status", { exchange: key, state: "error" });
  };

  ws.onclose = () => {
    console.log(`[Gate.io] Disconnected, reconnecting...`);
    connectionStates[key].connected = false;
    io.emit("connection_status", { exchange: key, state: "disconnected" });
    setTimeout(() => connectGate(), 5000);
  };

  wsConnections.set(key, ws);
}

// ==================== MEXC ====================

function connectMexc() {
  const symbols = ["BTCUSDT", "ETHUSDT", "SOLUSDT"];
  const key = "mexc_spot";
  connectionStates[key] = { name: "MEXC", connected: false, lastUpdate: null, errorCount: 0 };

  console.log(`[MEXC] Connecting...`);
  const ws = new WebSocket("wss://wbs.mexc.com/ws");

  ws.onopen = () => {
    console.log(`[MEXC] Connected, subscribing...`);
    symbols.forEach(symbol => {
      ws.send(JSON.stringify({
        method: "SUBSCRIPTION",
        params: [`spot@ticker.${symbol}`],
        id: Date.now()
      }));
    });
    connectionStates[key].connected = true;
    io.emit("connection_status", { exchange: key, state: "connected" });
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      if (data.d) {
        const ticker = data.d;
        const symbol = ticker.s.replace("USDT", "");

        const priceData: PriceData = {
          exchange: "mexc",
          type: "spot",
          symbol: ticker.s,
          price: parseFloat(ticker.c),
          bid: parseFloat(ticker.b),
          ask: parseFloat(ticker.a),
          change24h: parseFloat(ticker.r) * 100,
          high24h: parseFloat(ticker.h),
          low24h: parseFloat(ticker.l),
          volume24h: parseFloat(ticker.v) * parseFloat(ticker.c),
          timestamp: new Date(),
        };

        if (!pricesByExchange[key]) pricesByExchange[key] = {};
        pricesByExchange[key][ticker.s] = priceData;
        connectionStates[key].lastUpdate = new Date();

        io.emit("price_update", priceData);
      }
    } catch (error) {
      connectionStates[key].errorCount++;
    }
  };

  ws.onerror = (error) => {
    console.error(`[MEXC] Error:`, error);
    connectionStates[key].connected = false;
    io.emit("connection_status", { exchange: key, state: "error" });
  };

  ws.onclose = () => {
    console.log(`[MEXC] Disconnected, reconnecting...`);
    connectionStates[key].connected = false;
    io.emit("connection_status", { exchange: key, state: "disconnected" });
    setTimeout(() => connectMexc(), 5000);
  };

  wsConnections.set(key, ws);
}

// ==================== BITGET ====================

function connectBitget(type: "spot" | "futures") {
  const symbols = type === "futures"
    ? ["BTCUSDT", "ETHUSDT", "SOLUSDT"]
    : ["BTCUSDT", "ETHUSDT", "SOLUSDT"];

  const key = `bitget_${type}`;
  connectionStates[key] = { name: `Bitget ${type}`, connected: false, lastUpdate: null, errorCount: 0 };

  console.log(`[Bitget] Connecting to ${type}...`);
  const ws = new WebSocket("wss://ws.bitget.com/v2/ws/public");

  ws.onopen = () => {
    console.log(`[Bitget] ${type} connected, subscribing...`);
    symbols.forEach(symbol => {
      ws.send(JSON.stringify({
        op: "subscribe",
        args: [{ instType: type === "futures" ? "USDT-FUTURES" : "SPOT", channel: "ticker", instId: symbol }]
      }));
    });
    connectionStates[key].connected = true;
    io.emit("connection_status", { exchange: key, state: "connected" });
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      if (data.arg?.channel === "ticker" && data.data) {
        const ticker = data.data[0];
        const symbol = ticker.instId;

        const priceData: PriceData = {
          exchange: "bitget",
          type,
          symbol,
          price: parseFloat(ticker.last),
          bid: parseFloat(ticker.bidPr),
          ask: parseFloat(ticker.askPr),
          change24h: parseFloat(ticker.change24h) * 100,
          high24h: parseFloat(ticker.high24h),
          low24h: parseFloat(ticker.low24h),
          volume24h: parseFloat(ticker.baseVolume) * parseFloat(ticker.last),
          timestamp: new Date(),
        };

        if (!pricesByExchange[key]) pricesByExchange[key] = {};
        pricesByExchange[key][symbol] = priceData;
        connectionStates[key].lastUpdate = new Date();

        io.emit("price_update", priceData);
      }
    } catch (error) {
      connectionStates[key].errorCount++;
    }
  };

  ws.onerror = (error) => {
    console.error(`[Bitget] ${type} error:`, error);
    connectionStates[key].connected = false;
    io.emit("connection_status", { exchange: key, state: "error" });
  };

  ws.onclose = () => {
    console.log(`[Bitget] ${type} disconnected, reconnecting...`);
    connectionStates[key].connected = false;
    io.emit("connection_status", { exchange: key, state: "disconnected" });
    setTimeout(() => connectBitget(type), 5000);
  };

  wsConnections.set(key, ws);
}

// ==================== BINGX ====================

function connectBingX(type: "spot" | "futures") {
  const symbols = ["BTC-USDT", "ETH-USDT", "SOL-USDT"];
  const key = `bingx_${type}`;
  connectionStates[key] = { name: `BingX ${type}`, connected: false, lastUpdate: null, errorCount: 0 };

  console.log(`[BingX] Connecting to ${type}...`);
  const ws = new WebSocket("wss://open-api.bingx.com/ws");

  ws.onopen = () => {
    console.log(`[BingX] ${type} connected, subscribing...`);
    symbols.forEach(symbol => {
      ws.send(JSON.stringify({
        id: Date.now(),
        reqType: "sub",
        dataType: `${symbol}@ticker`
      }));
    });
    connectionStates[key].connected = true;
    io.emit("connection_status", { exchange: key, state: "connected" });
  };

  ws.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      if (data.data) {
        const ticker = data.data;
        const symbol = data.symbol?.replace("-", "") || ticker.s;

        const priceData: PriceData = {
          exchange: "bingx",
          type,
          symbol,
          price: parseFloat(ticker.c || ticker.lastPrice),
          bid: parseFloat(ticker.b || ticker.bidPrice),
          ask: parseFloat(ticker.a || ticker.askPrice),
          change24h: parseFloat(ticker.P || ticker.priceChangePercent),
          high24h: parseFloat(ticker.h || ticker.highPrice),
          low24h: parseFloat(ticker.l || ticker.lowPrice),
          volume24h: parseFloat(ticker.v || ticker.volume) * parseFloat(ticker.c || ticker.lastPrice),
          timestamp: new Date(),
        };

        if (!pricesByExchange[key]) pricesByExchange[key] = {};
        pricesByExchange[key][symbol] = priceData;
        connectionStates[key].lastUpdate = new Date();

        io.emit("price_update", priceData);
      }
    } catch (error) {
      connectionStates[key].errorCount++;
    }
  };

  ws.onerror = (error) => {
    console.error(`[BingX] ${type} error:`, error);
    connectionStates[key].connected = false;
    io.emit("connection_status", { exchange: key, state: "error" });
  };

  ws.onclose = () => {
    console.log(`[BingX] ${type} disconnected, reconnecting...`);
    connectionStates[key].connected = false;
    io.emit("connection_status", { exchange: key, state: "disconnected" });
    setTimeout(() => connectBingX(type), 5000);
  };

  wsConnections.set(key, ws);
}

// ==================== START ALL CONNECTIONS ====================

function connectAllExchanges() {
  // TIER 1 - Custom implementations
  connectBinance("spot");
  connectBinance("futures");
  connectBybit("spot");
  connectBybit("futures");
  connectOKX("spot");
  connectOKX("futures");
  connectBitget("spot");
  connectBitget("futures");
  connectBingX("spot");
  connectBingX("futures");

  // TIER 2 - Using CCXT-style connections
  connectGate();
  connectMexc();
  // KuCoin requires dynamic token - skip for now

  console.log("[Price-Service] All exchange connections initiated");
}

// ==================== CLIENT HANDLERS ====================

io.on("connection", (socket) => {
  console.log(`[Price-Service] Client connected: ${socket.id}`);

  // Send all current prices
  socket.emit("initial_prices", pricesByExchange);

  // Send connection states
  socket.emit("connection_states", connectionStates);

  // Handle exchange subscription
  socket.on("subscribe_exchange", (data: { exchange: string; type: string }) => {
    const key = `${data.exchange}_${data.type}`;
    if (pricesByExchange[key]) {
      socket.emit("exchange_prices", {
        exchange: data.exchange,
        type: data.type,
        prices: pricesByExchange[key],
      });
    }
  });

  socket.on("disconnect", () => {
    console.log(`[Price-Service] Client disconnected: ${socket.id}`);
  });
});

// ==================== SIMULATION FALLBACK ====================

function simulatePrices() {
  const basePrices: Record<string, number> = {
    BTCUSDT: 97432.5,
    ETHUSDT: 3421.8,
    BNBUSDT: 698.45,
    SOLUSDT: 192.3,
    XRPUSDT: 2.23,
    DOGEUSDT: 0.3542,
  };

  Object.entries(basePrices).forEach(([symbol, basePrice]) => {
    const changePercent = (Math.random() - 0.5) * 0.1;
    const price = basePrice * (1 + changePercent / 100);

    const priceData: PriceData = {
      exchange: "simulation",
      type: "spot",
      symbol,
      price,
      bid: price * 0.9999,
      ask: price * 1.0001,
      change24h: (Math.random() - 0.5) * 10,
      high24h: price * 1.02,
      low24h: price * 0.98,
      volume24h: Math.random() * 1000000000,
      timestamp: new Date(),
    };

    const key = "simulation_spot";
    if (!pricesByExchange[key]) pricesByExchange[key] = {};
    pricesByExchange[key][symbol] = priceData;

    io.emit("price_update", priceData);
  });
}

// Start simulation if no real data after 15 seconds
setTimeout(() => {
  const hasData = Object.values(connectionStates).some(s => s.connected);
  if (!hasData) {
    console.log("[Price-Service] No WebSocket data, starting simulation...");
    simulatePrices();
    setInterval(simulatePrices, 3000);
  }
}, 15000);

// ==================== STARTUP ====================

console.log("[Price-Service] Initializing...");
connectAllExchanges();

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('[Price-Service] Shutting down...');
  wsConnections.forEach(ws => ws.close());
  io.close();
  process.exit(0);
});

process.on('SIGTERM', () => {
  console.log('[Price-Service] Shutting down...');
  wsConnections.forEach(ws => ws.close());
  io.close();
  process.exit(0);
});
