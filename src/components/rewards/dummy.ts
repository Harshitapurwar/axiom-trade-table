export interface Tier {
  name: string;
  multiplier: number;
  minTrade: number;
}

export const tiers: Tier[] = [
  { name: "Wood",    multiplier: 1,   minTrade: 0 },
  { name: "Bronze",  multiplier: 2,   minTrade: 50 },
  { name: "Silver",  multiplier: 4,   minTrade: 200 },
  { name: "Gold",    multiplier: 8,   minTrade: 1000 },
  { name: "Diamond", multiplier: 12,  minTrade: 5000 },
];

export const user = {
  name: "User",
  referralCode: "AXM-1234",
  earned: 0,
  nextTier: "Bronze",
  progress: 30, // 30%
};
