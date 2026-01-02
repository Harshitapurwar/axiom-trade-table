export interface WalletHolding {
  symbol: string;
  amount: number;
  usd: number;
}

export interface TrackedWallet {
  id: string;
  address: string;
  nickname: string;
  chain: "SOL" | "ETH" | "BNB";
  addedAt: string;
  balance: number;       // NEW
  holdings: WalletHolding[]; // NEW
}
