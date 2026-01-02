export default function SummaryCard({ total }: { total: number }) {
  return (
    <div className="bg-[#1C1D21] rounded-lg border border-[#2A2B2E] p-4 flex flex-col">
      <h2 className="text-lg font-semibold mb-1">Total Portfolio</h2>
      <p className="text-3xl font-bold">${total.toLocaleString()}</p>
      <span className="text-sm text-green-400 mt-1">+3.4% Today</span>
    </div>
  );
}
