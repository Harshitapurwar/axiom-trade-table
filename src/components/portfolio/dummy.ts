export interface Holding {
  symbol: string;
  amount: number;
  usd: number;
  change24h: number;
}

export interface Activity {
  id: string;
  type: "BUY" | "SELL";
  token: string;
  amount: number;
  usd: number;
  timestamp: string;
}

export const mockHoldings: Holding[] = [
  { symbol: "SOL", amount: 2.4, usd: 250, change24h: +4.2 },
  { symbol: "ETH", amount: 0.15, usd: 300, change24h: -1.8 },
  { symbol: "USDC", amount: 100, usd: 100, change24h: 0 },
  { symbol: "BONK", amount: 20000, usd: 40, change24h: +22 }
];

export const mockActivity: Activity[] = [
  { id: "1", type: "BUY", token: "SOL", amount: 1.2, usd: 120, timestamp: "2025-01-01T10:15:00" },
  { id: "2", type: "SELL", token: "ETH", amount: 0.05, usd: 100, timestamp: "2025-01-02T09:00:00" },
  { id: "3", type: "BUY", token: "BONK", amount: 10000, usd: 20, timestamp: "2025-01-03T12:00:00" }
];
