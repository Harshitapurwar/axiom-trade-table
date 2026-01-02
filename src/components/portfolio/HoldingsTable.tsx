import type { Holding } from "./dummy";

export default function HoldingsTable({ data }: { data: Holding[] }) {
  return (
    <div className="bg-[#1C1D21] rounded-lg border border-[#2A2B2E] p-4">
      <h2 className="text-lg font-semibold mb-3">Holdings</h2>
      <table className="w-full text-sm">
        <thead className="text-gray-400 border-b border-[#2A2B2E]">
          <tr>
            <th className="text-left py-2">Token</th>
            <th className="text-right">Amount</th>
            <th className="text-right">Value</th>
            <th className="text-right">24h %</th>
          </tr>
        </thead>
        <tbody>
          {data.map((h) => (
            <tr key={h.symbol} className="border-b border-[#2A2B2E] text-white">
              <td className="py-2">{h.symbol}</td>
              <td className="text-right">{h.amount}</td>
              <td className="text-right">${h.usd.toLocaleString()}</td>
              <td
                className={`text-right ${
                  h.change24h >= 0 ? "text-green-400" : "text-red-400"
                }`}
              >
                {h.change24h}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
