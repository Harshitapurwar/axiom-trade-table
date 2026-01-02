"use client";
import { useState } from "react";
import type { TrackedWallet, WalletHolding } from "./types";
import { nanoid } from "nanoid";

const makeDummyHoldings = (): WalletHolding[] => {
  const symbols = ["SOL","ETH","BNB","USDT","USDC","BONK","WIF"];
  return Array.from({length: 3}).map(() => {
    const amount = +(Math.random() * 10).toFixed(2);
    const usd = +(amount * (50 + Math.random() * 100)).toFixed(2);
    return { symbol: symbols[Math.floor(Math.random()*symbols.length)], amount, usd };
  });
};

export default function WalletInput({ onAdd }: { onAdd: (w: TrackedWallet) => void }) {
  const [address, setAddress] = useState("");
  const [nickname, setNickname] = useState("");
  const [chain, setChain] = useState<"SOL"|"ETH"|"BNB">("SOL");

  const submit = () => {
    if (!address) return;

    const holdings = makeDummyHoldings();
    const totalUsd = holdings.reduce((a,h) => a + h.usd, 0);

    onAdd({
      id: nanoid(),
      address,
      nickname: nickname || address.slice(0, 6),
      chain,
      addedAt: new Date().toISOString(),
      balance: +totalUsd.toFixed(2),
      holdings
    });

    setAddress("");
    setNickname("");
  };

  return (
    <div className="w-full bg-[#1C1D21] p-4 rounded-lg border border-[#2A2B2E]">
      <h2 className="text-xl font-semibold mb-3">Track a Wallet</h2>
      <div className="flex gap-2 flex-wrap">
        <input
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Enter wallet address"
          className="flex-1 px-3 py-2 rounded bg-[#0F0F11] border border-[#2A2B2E] text-sm"
        />
        <input
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="Nickname"
          className="px-3 py-2 rounded bg-[#0F0F11] border border-[#2A2B2E] text-sm"
        />
        <select
          value={chain}
          onChange={(e) => setChain(e.target.value as "SOL"|"ETH"|"BNB")}
          className="px-3 py-2 rounded bg-[#0F0F11] border border-[#2A2B2E] text-sm"
        >
          <option value="SOL">Solana</option>
          <option value="ETH">Ethereum</option>
          <option value="BNB">BNB Chain</option>
        </select>
        <button
          onClick={submit}
          className="px-4 py-2 text-sm font-semibold bg-[#2D72FF] rounded text-white"
        >
          Add
        </button>
      </div>
    </div>
  );
}
