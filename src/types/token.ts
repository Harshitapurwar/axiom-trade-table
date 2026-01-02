export interface Token {
  id: string;
  logo: string;
  name: string;
  symbol: string;
  age: string;
  holders: number;
  volume: number;
  liquidity: number;
  marketCap: number;
  buys: number;
  sells: number;
  change: number;
  sparkline: number[];
  status: "Paid" | "Unpaid";
}
