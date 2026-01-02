"use client";

import { tiers } from "./dummy";

export default function Leaderboard() {
  return (
    <div className="bg-[#141517] rounded-xl border border-[#232427] p-6">
      <h2 className="font-semibold text-lg mb-3">Leaderboard</h2>

      <table className="w-full text-sm">
        <thead className="text-gray-400 border-b border-[#27282A]">
          <tr>
            <th className="text-left py-2">Tier</th>
            <th className="text-right">Multiplier</th>
            <th className="text-right">Min. Volume</th>
          </tr>
        </thead>

        <tbody>
          {tiers.map((tier) => (
            <tr
              key={tier.name}
              className="border-b border-[#27282A] text-white hover:bg-[#1A1B1D] transition"
            >
              <td className="py-2">{tier.name}</td>
              <td className="text-right">{tier.multiplier}x</td>
              <td className="text-right">${tier.minTrade.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
