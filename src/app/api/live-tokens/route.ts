// import { NextResponse } from "next/server";

// export function GET() {
//   return NextResponse.json([
//     {
//       id: "1",
//       logo: "/tokens/cactus.png",
//       name: "Cactusman",
//       symbol: "CACT",
//       age: "14m",
//       holders: 88,
//       volume: 24900,
//       liquidity: 19900,
//       marketCap: 24900,
//       buys: 208,
//       sells: 161,
//       change: -3.62,
//       sparkline: [22, 21, 23, 19, 17, 16, 17, 15, 14],
//       status: "Paid"
//     },
//     {
//       id: "2",
//       logo: "/tokens/btc.png",
//       name: "Velira",
//       symbol: "VEL",
//       age: "18s",
//       holders: 330,
//       volume: 45800,
//       liquidity: 18900,
//       marketCap: 41600,
//       buys: 342,
//       sells: 216,
//       change: 108.1,
//       sparkline: [10, 11, 11, 14, 15, 18, 26, 40, 43],
//       status: "Unpaid"
//     }
//   ]);
// }
import { NextResponse } from "next/server";
import axios from "axios";
import { DexPair } from "@/types/dex";
import { Token } from "@/types/token";

export async function GET() {
  try {
    const res = await axios.get(
      "https://api.dexscreener.com/latest/dex/search?q=pump",
      { timeout: 5000 }
    );

    const raw = res.data.pairs as DexPair[] | undefined;
    if (!raw || raw.length === 0) {
      return NextResponse.json([]);
    }

    const tokens: Token[] = raw.slice(0, 30).map((t) => ({
      id: t.baseToken.address,
      logo: t.info?.imageUrl ?? "/placeholder.png",
      name: t.baseToken.name,
      symbol: t.baseToken.symbol,
      age: "—",
      holders: t.holders ?? 0,
      volume: t.volume?.h24 ?? 0,
      liquidity: t.liquidity?.usd ?? 0,
      marketCap: t.marketCap ?? 0,
      buys: t.txns?.h24?.buys ?? 0,
      sells: t.txns?.h24?.sells ?? 0,
      change: t.priceChange?.h24 ?? 0,
      sparkline: t.sparkline ?? [5, 7, 9, 4, 2],
      status: "Paid",
    }));

    return NextResponse.json(tokens);
  } catch (err) {
    console.error("Dex fetch failed:", (err as Error).message);
    return NextResponse.json([], { status: 200 });
  }
}
