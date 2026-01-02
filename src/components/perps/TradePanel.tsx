"use client";
import { useState } from "react";

export default function TradePanel() {
  const [side, setSide] = useState<"LONG" | "SHORT">("LONG");
  const [size, setSize] = useState(0);
  const [lev, setLev] = useState(5);

  return (
    <div className="bg-[#1C1D21] rounded-lg border border-[#2A2B2E] p-4">
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setSide("LONG")}
          className={`flex-1 py-1 rounded ${side === "LONG" ? "bg-green-600" : "bg-[#2A2B2E]"}`}
        >Long</button>
        <button
          onClick={() => setSide("SHORT")}
          className={`flex-1 py-1 rounded ${side === "SHORT" ? "bg-red-600" : "bg-[#2A2B2E]"}`}
        >Short</button>
      </div>

      <label className="text-sm text-gray-300">Size ($)</label>
      <input
        className="w-full bg-[#0F0F11] border border-[#2A2B2E] py-1 px-2 rounded mt-1 mb-3"
        type="number"
        value={size}
        onChange={(e) => setSize(Number(e.target.value))}
      />

      <label className="text-sm text-gray-300">Leverage</label>
      <input
        className="w-full"
        type="range"
        min={1}
        max={50}
        value={lev}
        onChange={(e) => setLev(Number(e.target.value))}
      />
      <p className="text-xs text-gray-400 mt-1">{lev}× Leverage</p>

      <button className="w-full py-2 bg-[#2D72FF] rounded mt-4">
        Open {side}
      </button>
    </div>
  );
}
