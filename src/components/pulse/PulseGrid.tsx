"use client";
import useSWR from "swr";
import axios from "axios";
import PulseCard from "./PulseCard";
import ShimmerCard from "./shimmer";
import type { PulseToken } from "@/types/pulse";

const fetcher = async (url: string): Promise<PulseToken[]> => {
  const res = await axios.get(url);
  return res.data as PulseToken[];
};

export default function PulseGrid({ tab, chain }: { tab: string; chain: string }) {
  const { data, isLoading } = useSWR(`/api/pulse?tab=${tab}&chain=${chain}`, fetcher);

  if (!data || isLoading)
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {[...Array(8)].map((_, i) => <ShimmerCard key={i} />)}
      </div>
    );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {data.map((token: PulseToken) => (
        <PulseCard key={token.id} token={token} />
      ))}
    </div>
  );
}
