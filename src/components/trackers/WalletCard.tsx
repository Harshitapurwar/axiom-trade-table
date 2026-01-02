"use client";
import type { TrackedWallet } from "./types";
import { Trash2, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export default function WalletCard({
  wallet,
  onRemove
}: {
  wallet: TrackedWallet;
  onRemove: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4 bg-[#1C1D21] rounded-lg border border-[#2A2B2E]">
      <div className="flex justify-between items-center">
        <span className="font-semibold">{wallet.nickname}</span>
        <button onClick={() => onRemove(wallet.id)}>
          <Trash2 size={18} className="text-red-400 hover:text-red-500" />
        </button>
      </div>

      <p className="text-gray-400 text-xs mt-1 break-all">{wallet.address}</p>

      <div className="flex justify-between text-sm mt-3">
        <span className="text-gray-400">Balance</span>
        <span className="font-semibold">${wallet.balance.toLocaleString()}</span>
      </div>

      <button
        onClick={() => setOpen(prev => !prev)}
        className="flex w-full items-center justify-between text-sm mt-3 bg-[#0F0F11] px-3 py-1 rounded"
      >
        Holdings
        {open ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
      </button>

      {open && (
        <div className="mt-2 border-t border-[#2A2B2E] pt-2 space-y-1">
          {wallet.holdings.map(h => (
            <div key={`${wallet.id}-${h.symbol}`} className="flex justify-between text-xs text-gray-300">
              <span>{h.symbol} ({h.amount})</span>
              <span>${h.usd.toFixed(2)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
