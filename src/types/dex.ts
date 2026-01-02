export interface DexPair {
  baseToken: {
    address: string;
    name: string;
    symbol: string;
  };
  info?: {
    imageUrl?: string;
  };
  holders?: number;
  volume?: {
    h24?: number;
  };
  liquidity?: {
    usd?: number;
  };
  marketCap?: number;
  txns?: {
    h24?: {
      buys?: number;
      sells?: number;
    };
  };
  priceChange?: {
    h24?: number;
  };
  sparkline?: number[];
}
