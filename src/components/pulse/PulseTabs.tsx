"use client";
import { useState } from "react";
import PulseGrid from "./PulseGrid";

const tabs = ["New Pairs", "Final Stretch", "Migrated"] as const;
type Tab = typeof tabs[number];

export default function PulseTabs() {
  const [active, setActive] = useState<Tab>("New Pairs");
  const [chain, setChain] = useState<"BNB" | "SOL" | "ETH">("BNB");

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Pulse</h2>
        <div className="flex bg-[#1C1D21] gap-1 rounded px-2">
          {["BNB", "SOL", "ETH"].map((c) => (
            <button
              key={c}
              onClick={() => setChain(c as "BNB" | "SOL" | "ETH")}
              className={`px-2 py-1 rounded text-sm ${
                chain === c ? "bg-[#2D72FF] text-white" : "text-gray-400"
              }`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-4 border-b border-[#1C1D21] mb-4">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`pb-2 ${
              active === t ? "text-white border-b-2 border-[#2D72FF]" : "text-gray-400"
            }`}>
            {t}
          </button>
        ))}
      </div>

      <PulseGrid tab={active} chain={chain} />
    </div>
  );
}
