"use client";
import { useQuery } from "@tanstack/react-query";
import { fetchTokens } from "@/lib/fetcher";
import { ScrollArea } from "@/components/ui/scroll-area";
import TokenRow from "./TokenRow";
import TokenSkeleton from "./TokenSkeleton";
import { Token } from "@/types/token";
import { useDexWebSocket } from "@/hooks/useDexWebSocket";
import { useSort } from "@/hooks/useSort";

export default function TokenTable() {
  const { data, isLoading } = useQuery<Token[]>({
    queryKey: ["tokens"],
    queryFn: fetchTokens,
  });

  useDexWebSocket(data?.map((t) => t.id) ?? []);

  const sort = useSort(data ?? []);
  const sorted = sort.sorted;
  const toggleSort = sort.toggleSort;

  if (isLoading) return <TokenSkeleton rows={8} />;

  return (
    <div className="bg-[#0C0D0F] rounded-xl border border-[#16181A] shadow-[0_0_20px_rgba(0,0,0,0.25)] w-full overflow-hidden">
      <ScrollArea className="h-[650px]">
        <table className="min-w-full text-gray-200 text-sm">
          <thead className="sticky top-0 bg-[#0F1012] text-gray-400 border-b border-[#1E2024] z-10">
            <tr className="text-xs uppercase tracking-wide">
              <th className="px-4 py-3 text-left">Pair Info</th>
              <th className="px-4 py-3 text-left">Info</th>
              <th className="px-4 py-3 text-left">Chart</th>

              <th className="px-4 py-3 cursor-pointer hover:text-white transition"
                  onClick={() => toggleSort("marketCap")}>
                Market Cap {sort.sortKey === "marketCap" ? (sort.direction === "asc" ? "▲" : "▼") : ""}
              </th>

              <th className="px-4 py-3 cursor-pointer hover:text-white transition"
                  onClick={() => toggleSort("liquidity")}>
                Liquidity {sort.sortKey === "liquidity" ? (sort.direction === "asc" ? "▲" : "▼") : ""}
              </th>

              <th className="px-4 py-3 cursor-pointer hover:text-white transition"
                  onClick={() => toggleSort("volume")}>
                Volume {sort.sortKey === "volume" ? (sort.direction === "asc" ? "▲" : "▼") : ""}
              </th>

              <th className="px-4 py-3">TXNS</th>

              <th className="px-4 py-3 cursor-pointer hover:text-white transition"
                  onClick={() => toggleSort("change")}>
                Change% {sort.sortKey === "change" ? (sort.direction === "asc" ? "▲" : "▼") : ""}
              </th>

              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {sorted.map((t, index) => (
              <TokenRow key={`${t.id}-${index}`} token={t} />
            ))}
          </tbody>
        </table>
      </ScrollArea>
    </div>
  );
}
