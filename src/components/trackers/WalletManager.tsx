"use client";
import { useState, useEffect } from "react";
import WalletInput from "./WalletInput";
import WalletCard from "./WalletCard";
import type { TrackedWallet } from "./types";

export default function WalletManager() {
  // 🔥 Load saved wallets BEFORE component renders
  const [wallets, setWallets] = useState<TrackedWallet[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("tracked-wallets");
      return saved ? (JSON.parse(saved) as TrackedWallet[]) : [];
    }
    return [];
  });

  // Persist changes to storage
  useEffect(() => {
    localStorage.setItem("tracked-wallets", JSON.stringify(wallets));
  }, [wallets]);

  const addWallet = (wallet: TrackedWallet) => {
    setWallets(prev => [...prev, wallet]);
  };

  const removeWallet = (id: string) => {
    setWallets(prev => prev.filter(w => w.id !== id));
  };

  return (
    <div>
      <WalletInput onAdd={addWallet} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {wallets.map((wallet) => (
          <WalletCard key={wallet.id} wallet={wallet} onRemove={removeWallet} />
        ))}
      </div>
    </div>
  );
}
