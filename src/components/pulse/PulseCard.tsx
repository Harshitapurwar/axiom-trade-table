import Image from "next/image";
import type { PulseToken } from "@/types/pulse";

export default function PulseCard({ token }: { token: PulseToken }) {
  return (
    <div className="p-3 bg-[#1C1D21] rounded-lg hover:border-[#2D72FF] border border-transparent transition">
      <div className="flex gap-3 mb-3">
        <Image src={token.logo} width={36} height={36} alt={token.name} className="rounded" />
        <div>
          <p className="font-semibold">{token.name}</p>
          <p className="text-gray-400 text-xs">{token.timeAgo}</p>
        </div>
      </div>

      <div className="flex justify-between text-sm mb-1">
        <span>MC</span>
        <span>${token.marketCap.toLocaleString()}</span>
      </div>

      <div className="flex justify-between text-sm">
        <span>Vol</span>
        <span>${token.volume.toLocaleString()}</span>
      </div>

      <button className="w-full mt-3 bg-[#2D72FF] text-white rounded py-1 text-sm">
        Buy 0 {token.chain}
      </button>
    </div>
  );
}
