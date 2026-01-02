import { NextResponse } from "next/server";
import axios from "axios";
import type { PulseToken } from "@/types/pulse";

interface DexPair {
  pairAddress: string;
  baseToken?: { name: string };
  info?: { imageUrl?: string };
  marketCap?: number;
  volume?: { h24?: number };
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const tab = searchParams.get("tab") ?? "New Pairs";
  const chain = searchParams.get("chain") ?? "BNB";

  const chainCode = chain === "BNB" ? "bsc" : chain.toLowerCase();

  const res = await axios.get<{ pairs: DexPair[] }>(
    `https://api.dexscreener.com/latest/dex/search?q=${chainCode}`
  );

  const pairs: DexPair[] = res.data?.pairs ?? [];

  const tokens: PulseToken[] = pairs.slice(0, 12).map((t) => ({
    id: t.pairAddress,
    name: t.baseToken?.name ?? "Unknown",
    logo: t.info?.imageUrl ?? "/placeholder.png",
    timeAgo: "Just Now",
    marketCap: t.marketCap ?? 0,
    volume: t.volume?.h24 ?? 0,
    chain,
  }));

  return NextResponse.json(tokens);
}
