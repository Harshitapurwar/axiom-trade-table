"use client";
import { useState } from "react";
import SummaryCard from "./SummaryCard";
import ActivityFeed from "./ActivityFeed";
import HoldingsTable from "./HoldingsTable";
import PnlChart from "./PnlChart";
import { mockHoldings, mockActivity } from "./dummy";

type PortfolioTab = "spot" | "wallets" | "perps";
const tabs: PortfolioTab[] = ["spot", "wallets", "perps"];

export default function PortfolioPageContent() {
  const [tab, setTab] = useState<PortfolioTab>("spot");
  const total = mockHoldings.reduce((a, h) => a + h.usd, 0);

  return (
    <div className="px-8 pb-10">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-6 text-lg">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`pb-2 capitalize ${
                tab === t
                  ? "border-b-2 border-blue-500 font-semibold"
                  : "text-gray-400"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="bg-[#1C1D21] rounded-md border border-[#2A2B2E] px-3 py-1 text-sm flex items-center w-64">
          🔍 <input className="bg-transparent pl-2 outline-none w-full" placeholder="Search wallets" />
        </div>
      </div>

      {/* TOP SECTION */}
      <div className="grid grid-cols-12 gap-4 h-[260px] mb-6">
        <div className="col-span-4 bg-[#141517] rounded-xl border border-[#202123] p-4">
          <p className="text-sm">Total Balance</p>
          <h2 className="text-3xl font-bold">${total.toLocaleString()}</h2>
          <p className="text-green-400 text-sm mt-1">+0.8%</p>
          <div className="mt-6 text-xs text-gray-400 space-y-2">
            <p>Unrealized PnL: $0</p>
            <p>Available Balance: $50.00</p>
          </div>
        </div>

        <div className="col-span-5 bg-[#141517] rounded-xl border border-[#202123] p-4">
          <p className="text-sm mb-1">Realized PNL</p>
          <div className="w-full h-[180px]">
            <PnlChart />
          </div>
        </div>

        <div className="col-span-3 bg-[#141517] rounded-xl border border-[#202123] p-4">
          <p className="font-semibold mb-3">Performance</p>
          <ul className="text-xs text-gray-300 space-y-2">
            <li>Total TXNS — 0</li>
            <li className="text-green-400 flex justify-between"><span>&gt; 500%</span> <span>0</span></li>
            <li className="text-green-300 flex justify-between"><span>200% — 500%</span> <span>0</span></li>
            <li className="text-white flex justify-between"><span>0 — 200%</span> <span>0</span></li>
            <li className="text-red-300 flex justify-between"><span>0% — −50%</span> <span>0</span></li>
            <li className="text-red-400 flex justify-between"><span>&lt; −50%</span> <span>0</span></li>
          </ul>
        </div>
      </div>

      {/* BODY */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-8">
          <HoldingsTable data={mockHoldings} />
        </div>

        <div className="col-span-4">
          <ActivityFeed list={mockActivity} />
        </div>
      </div>
    </div>
  );
}
